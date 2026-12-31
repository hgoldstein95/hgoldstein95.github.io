+++
title = "2027 is the Year of Proofs in Code"
date = 2026-12-28

[extra]
featured = true
og_image = "img/micro-vgd/og-card.jpg"
og_image_alt = "Columns of pale, abstract code with one small block highlighted in blue and marked with a green double check."
+++

Last week, I wrote [a post](@/blog/advent-of-code-2026.md) on how I used proofs in my [Advent of Code solutions](https://github.com/hgoldstein95/aoc2026).
That experience convinced me of something important: **it's about time more real-world code had proofs.**
And I'm not just saying this because I think all software needs to be 100% correct: I believe that proofs unlock ways to validate AI-generated code that can be faster, more effective, and less expensive than many of the techniques that are currently being used.

I've been playing around with an approach I call _micro verification-guided development_, or μVGD for short.[^1]
At a high level, it's a lot like [test-driven development](https://en.wikipedia.org/wiki/Test-driven_development).
You have some feature to build or change to make, you decide what it means for the new code to be correct, and then you build the code accordingly.
In μVGD, you do the same thing, but now the "what it means for the code to be correct" is **machine-checked proofs** rather than unit tests.
Proofs can give much higher confidence than test cases, since they can prove all cases at once; with testing, you can always miss a case and get it wrong.
And proofs also avoid test bloat, since you don't need one test for each interesting case in the code.

## μVGD in Action

If you just want to try this out, hand this skill to your AI agent of choice.

<div class="post-links">
  <a href="/skills/micro-vgd/SKILL.md" download>Download the Skill</a>
</div>

This skill is a first draft, and I can't promise it will work with every model, harness, and codebase, but I think it's heading in the right direction.
Here's how it works at a high level.

1. **Identify some change you want to make in your codebase.**
   The approach works best for algorithmic changes and changes to business logic, so I recommend starting there.

2. **Invoke the `/micro-vgd` skill.**
   It has the following steps:
   - The agent will decide on a set of correctness criteria for your change, just like in TDD. It will present these criteria to you in natural language, but under the hood it is writing them in the [Lean](https://lean-lang.org/) programming language.[^2]
   - Once you have okayed the correctness criteria, the agent will go and build two things: (1) code to implement the change you care about, and (2) a mathematical proof that your correctness criteria hold for that code. This code will also be written in Lean.
   - Next, it will transliterate that validated code into your language of choice and put it in your project, along with a comment that points to the bit of Lean code that it mirrors.
   - Finally, the agent will check its transliteration work by running a one-time battery of tests to validate that the code it wrote in Lean agrees with the code in your language of choice.

3. **Profit.**
   At the end, you'll have the change to your codebase as well as some Lean files that capture your correctness criteria and validate the correctness of the change.

## Examples

As I mentioned, I used a workflow like this to do my Advent of Code solutions this year, so let me walk through a couple of examples of algorithms and correctness criteria. (**Important**: If you don't want spoilers, stop reading!)

### Day 8: Computing Passwords

Day 8 of this year's Advent of Code gives an algorithm for generating a password.

> Given a `seed` string, a desired password `length`, and a `start` position:
> 1. Start with `s = seed` and `n = 1`.
> 2. Copy `n` letters, starting at the `n`th letter, to the end of the string in reverse order.
> 3. Repeat (2) until the string has enough letters, increasing `n` each iteration.
> 4. Read the string from `start` up to (but not including) `start + length` to get the password, counting positions from 1.

For example, with `seed = "lean"`, `start = 6`, and `length = 3`, the password is `ael`:

```text
lean → leanl → leanlae → leanlaelna
                              ^^^
```

The catch is that a naive implementation won't cut it: part 2 asks you to compute a password with `start` in the _trillions_.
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
Claude Opus 5.6 had no problem proving the above correctness criterion, and the solution ended up being correct and quite fast.

### Day 6: Tangled Lights

Day 6 describes a tangled-up square grid of lights, with the input showing which lights are wired together.
Part 1 asks you to untangle them, and then part 2 tells you where three of the lights belong on the grid and asks where another one ends up.

Here's a clever solution someone might have considered: count the steps along the wires from the mystery light to each of the three known ones, and find the spot that's the right distance from all three, like GPS.
This would avoid untangling the whole grid, which sounds like a much better and more efficient approach.
Unit testing also supports this algorithm, with all of the provided test cases passing on this implementation.

Unfortunately, that approach doesn't work — the three distances aren't constraining enough in practice, so you fail to find a unique location for the mystery light.

If we try to prove this correctness criterion:

> Assuming only one spot is possible for `light`, `findLight(wires, known, light) = p` if and only if there is a way to lay out the whole grid that matches the wires, puts the known lights where they belong, and puts `light` at `p`.

we find that no proof can exist, because it's just not true.
If we had relied on unit testing alone, we would have gotten the wrong answer.

A more straightforward solution works just fine and again Claude can prove it.

### Day 10: Robots

Day 10 gives rules by which some robots move through a maze, and asks for the smallest number of steps required to get each robot to the end.

The obvious correctness criterion here looks something like:

> `solveMaze(region) = n` if and only if there exists a sequence of steps of length `n` that solves the maze, and every other sequence of steps that solves the maze has length at least `n`.[^3]

Claude proves this, and we can be confident that our solution really is minimal.
It would also be tricky to validate this kind of specification via testing; this time, the issue is that showing minimality requires having all shorter alternatives around to compare to, but there may be exponentially many.

## Benefits and Limitations

This approach has quite a few benefits:

- **Less test bloat.** If you tried this same workflow with standard TDD, each change would include 5-10 unit tests. Software engineers I've spoken with are extremely concerned about the test bloat that comes with agentic programming, and this eliminates it.
- **More expressiveness.** As we saw in the examples, proofs let us write correctness criteria that we wouldn't have been able to validate via standard testing approaches.
- **Higher velocity.** Once you have validated the correctness criteria, you have much less need to read the code itself. This means you can have more automated development loops with less human intervention, and you can move faster.
- **Higher confidence.** Rather than validating a change against 5-10 cases, this approach makes it possible to validate an algorithm for all possible inputs at once. For those who say "I don't actually need my code to be 100% correct," I would argue that it is actually easier to achieve high confidence with μVGD in some cases than it is to achieve high confidence with unit testing alone.

Of course, there are also some limitations:

- **Your confidence is only as good as your correctness criteria.** You _should not_ just blindly trust your agent's proposed correctness criteria. Even frontier LLMs like to cheat here, by:
  - proposing a weak correctness criterion because it's easier to write proofs about; or
  - proposing a correctness criterion that is a no-op because it simply compares the algorithm against itself.

  Check your correctness criteria carefully.
- **Transliteration mistakes are possible.** There's a small chance that the agent will make a mistake when transliterating that doesn't get caught by testing. This can be mitigated by more thorough testing, but that's probably best left for another blog post.[^4]
- **It's "micro" for a reason.** This skill is not appropriate for whole codebases or large cross-cutting changes. For that I recommend full [VGD](https://dl.acm.org/doi/10.1145/3663529.3663854).
- **Lean as a dependency.** This workflow does require you to run Lean at some point. Of course, your agent can install and run it for you, and only people changing the verified algorithm need Lean, so this isn't a huge deal.

## Go Try It!

Really! Like right now! Or maybe tomorrow.
I think 2027 is the year that mainstream code will start to have correctness proofs like these, and that's very exciting.
If you try the skill, feel free to get in touch about how it went.

Also, as I mentioned at the end of my previous post, I'm working on a [university course](https://harrisongoldste.in/cse410-spring-2027-website/) that will teach students all about μVGD, VGD, and a wide variety of other tools and techniques for building trustworthy code with AI.
Watch this space if you want to know more.

[^1]: This is named after [verification-guided development](https://dl.acm.org/doi/10.1145/3663529.3663854), which I also highly recommend, but it's more of a commitment. μVGD is much lighter-weight.
[^2]: You might have heard of Lean because it's a great system for verifying mathematical theorems, but it works great for code too.
[^3]: This isn't exactly what Claude gave me, since I was more willing to read the Lean code directly, but the statements it gave me are equivalent to this.
[^4]: In the limit, what you really want here is property-based testing, which my research group is actively working on making more effective and easier to use. Hopefully I'll be able to write more about this soon.