---
name: micro-vgd
description: Small-scale verification-guided development (VGD). Prove an algorithm correct in Lean, then translate it faithfully into the codebase. Use when the user asks for VGD, μVGD, or for code "with a proof", "verified", "provably correct" or "proof-driven".
---

# Micro-VGD

Verification-guided development (VGD) for a single algorithm. Like test-driven development, but correctness comes from a proof. Agree with the developer on what "correct" means, write the algorithm in Lean, prove that it is correct, then translate that same algorithm into their codebase.

## 1. Find or make the Lean project

Look for a `lakefile.toml` or `lakefile.lean` in the repo. If there is one, use it, follow its conventions, and adapt the paths below. If not, create `proofs/` at the repo root by hand (`lake init` also creates a nested git repo):

`proofs/lakefile.toml`
```toml
name = "proofs"
defaultTargets = ["Proofs"]

[[lean_lib]]
name = "Proofs"
```

Also add `proofs/lean-toolchain` (for example `leanprover/lean4:v4.36.0`; match `lean --version` if Lean is installed), `proofs/.gitignore` containing `/.lake`, and `proofs/Proofs.lean`, which imports each file in `proofs/Proofs/`.

If Lean is missing, ask before installing it. Avoid Mathlib unless the proof really needs it, because it is a very large dependency.

## 2. Agree on the criteria

Make one file per logical code change, `proofs/Proofs/<Name>.lean`. Start with only what the developer needs to agree to:

1. **Spec**: what correct means, in definitions short enough for the developer to read. This can be a property, or a slow version that is obviously right.
2. **Main theorems**: statements that the algorithm meets the spec. Use `sorry` for the proofs and for the body of the algorithm.

```lean
def merge (l : List Interval) : List Interval := sorry

theorem covers (l : List Interval) (x : Int) : Covered (merge l) x ↔ Covered l x := sorry
```

Run `lake build` to check that the statements make sense to Lean. It will warn about each `sorry`, which is fine for now.

Check that the spec is strong enough: could a wrong implementation, such as one that always returns an empty list, also satisfy it? If so, add the missing property. Make sure that no theorem only compares the algorithm with itself. Try the spec on a few small examples too, to see that it says what you meant.

Then stop and ask the developer, before writing the algorithm or any proofs. A proof of the wrong property is worthless, and only the developer can tell. In plain language, without Lean syntax, tell them:

- **To prove**: each property in one sentence, with a small example.
- **Assumed**: what inputs must look like, and any difference from real code, such as unbounded integers.
- **Not covered**: for example speed.
- **Choices I made**: edge cases that could reasonably go the other way, with an example of each.

Ask whether this is what they mean by correct and whether anything is missing. If they change something, update the spec and theorem statements and ask again. Don't go on until they agree.

## 3. Write and prove the algorithm

Replace each `sorry`, and finish the file:

1. **Algorithm**: an implementation as close as possible to the code that will work in the target language.
2. **Proofs**: of the main theorems, exactly as the developer agreed to them.
3. **Checks**: a few `#guard` examples, and an axiom check for each main theorem.

The algorithm should translate line for line. For a language with loops, use `Id.run do` with `let mut` and `for`. To prove something about a loop, generalize over the loop's variables and use induction on the list.

```lean
#guard merge [⟨1, 3⟩, ⟨3, 4⟩] = [⟨1, 4⟩]

/-- info: 'Merge.covers' depends on axioms: [propext, Quot.sound] -/
#guard_msgs in #print axioms covers
```

Run `#print axioms` to get the actual list. Only `propext`, `Classical.choice` and `Quot.sound` are acceptable. Anything else, such as `sorryAx`, means the theorem isn't fully proven.

From here on, always build with `lake build --wfail`. A plain `lake build` succeeds even when a proof is unfinished.

If a proof won't go through, look for a counterexample first, since the algorithm or the spec may be wrong. If the algorithm is wrong, fix it. If the criteria have to change, such as by weakening a theorem, adding an assumption, or leaving something unproven, stop and go back to the developer: show them why, with the counterexample if there is one, and get their agreement to the new criteria before going on.

## 4. Translate it

Translate the algorithm line for line: same steps, same order, same branches and comparisons, matching names. Follow the project's formatting and naming style, but don't restructure or optimize.

If you want a faster or neater algorithm, go back to step 3, change it in Lean and update the proofs. The Lean and the real code may differ only where the target language truly can't express what Lean does, such as unbounded integers, or recursion deeper than the language's stack allows. For recursion, first try writing the Lean version as a loop. Standard library calls such as sort are fine if they do what the Lean function does, including how they treat ties.

Then reread the two side by side, branch by branch, and list every place that isn't one-for-one. Fix each one or report it. Add a comment to the code naming the Lean function and saying to change that and its proofs first.

## 5. Check the translation

The proofs cover the Lean version, so the one thing left to check is that the real code does the same thing. Run both on the same inputs and compare the results. This is a one-time check: keep its files in a temporary directory outside the repo, and don't add anything to the project's test suite unless the developer asks.

Don't test the theorems or the `#guard` examples separately against the real code. Lean has already checked them, so real code that matches Lean passes them too.

1. **Generate inputs.** Write a short script in the project's language that makes about a thousand random inputs from a fixed seed, one JSON value per line. Use small ranges so that ties, overlaps and empty cases come up, and add the `#guard` inputs and the edge cases from step 2. Every input must satisfy the assumptions the developer agreed to.
2. **Run the real code** on them, by importing the actual function rather than a copy.
3. **Run the Lean version** on them. Save this as `Compare.lean` in the temporary directory, adapted to your types:

   ```lean
   import Lean.Data.Json
   import Proofs
   open Lean

   -- Only needed for your own structures
   deriving instance FromJson, ToJson for Merge.Interval

   def main : IO UInt32 := do
     let stdin ← IO.getStdin
     repeat
       let line ← stdin.getLine
       if line.isEmpty then break
       match Json.parse line >>= fromJson? with
       | .ok input => IO.println (toJson (Merge.merge input)).compress
       | .error e => IO.eprintln e; return 1
     return 0
   ```

   Then, from `proofs/`:

   ```sh
   lake build --wfail
   lake env lean --run /path/to/Compare.lean < /path/to/inputs.jsonl
   ```

4. **Compare** the outputs as parsed JSON, not as text, since key order and spacing can differ. Check that there is one result per input on each side.
5. **Check the check.** Break the real code on purpose, such as by flipping a comparison, and confirm that the comparison finds a mismatch. Then undo it.

If the real code and Lean disagree, the translation is wrong: fix it, and don't narrow the inputs to hide the mismatch.

## 6. Report

Tell the developer what is proven, every place where the translation isn't one-for-one, and how many inputs you compared. Don't call the real code itself "proven": say it is a translation of a proven algorithm. Mention that nothing in the test suite will notice if the two drift apart, so a later change to either one means repeating steps 4 and 5.

Suggest a CI job that runs `lake build --wfail` in `proofs/` when the proofs change. No other job needs Lean.

## Lean traps

- `Nat` subtraction stops at zero (`3 - 5 = 0`) and division by zero gives `0`. Use `Int`, or state the precondition.
- `Int` and `Nat` never overflow. Most languages' integers do, and JavaScript numbers lose precision past 2^53.
- Integer division and remainder of negative numbers round differently between languages. Check that the target matches.
- Avoid `Float` in specs. Model money and similar values as integers.
