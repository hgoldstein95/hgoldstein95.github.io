+++
title = "2027 is the Year of Proofs in Codebases"
date = 2026-12-28
+++

Last week, I wrote [a post](@/blog/advent-of-code-2026.md) on how I used proofs in my [Advent of Code solutions](https://github.com/hgoldstein95/aoc2026).
That experience convinced me of something important: **it's about time more real-world code had some proofs.**
And I'm not just saying this because I think all software should be 100% correct: I believe that proofs unlock ways to validate AI-generated code that can be faster, more effective, and less expensive than many of the techniques that are currently being used.

I call my approach _micro verification-guided development_, or μVGD for short.[^1]
At a high level, it's a lot like [test-driven development](https://en.wikipedia.org/wiki/Test-driven_development).
You have some feature to build or change to make, you say what it means for the new code to be correct, and then you build the code accordingly.
In μVGD, you do the same thing, but now the "what it means for the code to be correct" is **machine-checked proofs** rather than unit tests.

## μVGD in Action

If you just want to try this out, you can hand this skill to your AI agent of choice and let it rip.

<div class="post-links">
  <a href="/skills/micro-vgd.md" download>Download the Skill</a>
</div>

But here's how it works at a high level.

1. **Identify some change you want to make in your codebase.**
   This works best for algorithmic changes and changes to business logic, so I recommend starting there.

2. **Invoke the `/micro-vgd` skill.**
   This will do the following:
   - The agent will decide on a set of correctness criteria for your change, just like in TDD. It will present these criteria to you in natural language, but under the hood it is writing them in the [Lean](https://lean-lang.org/) programming language.[^2]
   - Once you have okayed the correctness criteria, the agent will go and build two things: (1) code to implement the change you care about, and (2) a mathematical proof that your correctness criteria hold for that code. This code will also be written in Lean.
   - Next, it will transliterate that validated code into your language of choice and put it in your project, along with a comment that points to the bit of Lean code that it mirrors.
   - Finally, the agent will check its transliteration work by running a one-time battery of tests to validate that the code it wrote in Lean agrees with the code in your language of choice.

3. **Profit.**
   At the end, you'll have the change to your codebase, as well as a small Lean file that captures your correctness criteria and validates the correctness of the change.

## Examples

As I mentioned, I used a workflow like this to do my Advent of Code solutions this year, so let me walk through a couple of examples of algorithms and correctness criteria. (**Important**: If you don't want spoilers, stop reading!)

### Day 8: Computing Passwords

On Day 8 of this year's Advent of Code, the problem gave an algorithm for generating a password.

> Given a `seed` string, a desired password `length`, and a `start` position:
> 1. Start with `s = seed` and `n = 1`.
> 2. Copy `n` letters, starting at the `n`th letter, to the end of the string in reverse order.
> 3. Repeat (2) until the string has enough letters, increasing `n` each iteration.
> 4. Read the string from `start` to `start + length` to get the password.

For example, with `seed = "lean"`, `start = 6`, and `length = 3`, the password is `ael`:

```text
lean → leanl → leanlae → leanlaelna
                              ^^^
```

The catch is that a naive implementation won't cut it: part 2 asks to compute a password with `start` in the _trillions_.
The usable solution (which I won't spoil) requires computing the password much more efficiently.

So how can we apply μVGD here?
Here's the correctness criterion that we can prove:

> For any `seed` of at least 2 letters, `start`, and `length`, `slowPassword(seed, start, length)` computes the same thing as `efficientPassword(seed, start, length)`.

We can assume that `slowPassword` is pretty hard to get wrong, since it's just implementing the above steps, but `efficientPassword` might be pretty complicated.
By setting up our correctness criterion this way, we only have to check the obvious implementation carefully.

The exciting thing here is that our proof doesn't ever require us to _run_ `slowPassword`.
This is critical, because `slowPassword` would never finish running with `start = 1000000000000`, but proofs don't need to run the code under test.
A unit test like:
```python
def test_slowPassword_efficientPassword_1():
  assert slowPassword("foo", 1000000000000, 10) == efficientPassword("foo", 1000000000000, 10)
```
just wouldn't work.
Claude Opus 5.6 had no problem proving the above correctness condition, and the solution ended up being correct and quite fast.

### Day 10: Robots

Day 10 gives rules by which some robots move through a maze, and asks for the smallest number of steps required to get each robot to the end.

The obvious correctness criterion here looks something like:

> If `solveMaze(region) = n` then there exists a sequence of steps of length `n` that solves the maze, and every other sequence of steps that solves the maze has length at least `n`.[^3]

Again, Claude Opus 5.6 can prove this without issue, and we can be confident that our solution really is minimal.
Once again, it would be tricky to validate this kind of specification via testing; this time, the issue is that showing minimality requires having all other alternatives around to compare to, but there may be infinitely many.

## Benefits and Limitations

This approach has quite a few benefits:

- **No test bloat.** If you tried this same workflow with standard TDD, each change would include 5-10 unit tests. Software engineers I've spoken with are extremely concerned about the test bloat that comes with agentic programming, and this eliminates it.
- **More expressiveness.** As we saw in the examples, proofs let us write correctness criteria that we wouldn't have been able to validate via standard testing approaches.
- **Higher velocity.** Once you have validated the correctness criteria, you have much less need to read the code itself. This means you can have more automated development loops with less human intervention, and you can move faster.
- **Higher confidence.** Rather than validating a change against 5-10 cases, this approach makes it possible to validate an algorithm for all possible inputs at once. For those who say "I don't actually need my code to be 100% correct," I would argue that it is actually easier to achieve high confidence with μVGD in some cases than it is to achieve high confidence with unit testing alone.

Of course, there are also some limitations:

- **Your confidence is only as good as your correctness criteria.** You _should not_ just blindly trust your agent's proposed correctness criteria. Even frontier LLMs like to cheat here, by:
  - proposing a weak correctness criterion because it's easier to write proofs about; or
  - proposing a correctness criterion that is a no-op because it simply compares the algorithm against itself.

  Check your correctness criteria carefully.
- **Transliteration mistakes are possible.** There's a small chance that the agent can make a mistake when transliterating that doesn't get caught by testing. This can be mitigated by more thorough testing, but that's probably best left for another blog post.[^4]
- **It's "micro" for a reason.** This skill is not appropriate for whole codebases or large cross-cutting changes. For that I recommend full [VGD](https://dl.acm.org/doi/10.1145/3663529.3663854).
- **Lean as a dependency.** This workflow does require you to run Lean at some point. Of course, your agent can install and run it for you, and only the person making the initial change actually needs Lean, so this isn't a huge deal.

## Go Try It!

Really! Like right now! Or maybe tomorrow.
I think 2027 is the year that mainstream codebases will start to have correctness proofs like these, and I think that's very exciting.

[^1]: This is named after [verification-guided development](https://dl.acm.org/doi/10.1145/3663529.3663854), which I also highly recommend, but it's more of a commitment. μVGD is much lighter-weight.
[^2]: You might have heard of Lean because it's a great system for verifying mathematical theorems, but it works great for code too.
[^3]: This isn't exactly what Claude gave me, since I was more willing to read the Lean code directly, but the statements it gave me are equivalent to this.
[^4]: In the limit, what you really want here is property-based testing, which my research group is actively working on making more effective and easier to use. Hopefully I'll be able to write more about this soon.