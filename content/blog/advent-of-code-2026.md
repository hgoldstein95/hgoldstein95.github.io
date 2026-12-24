+++
title = "Advent of Code 2026"
date = 2026-12-23

[extra]
featured = true
og_image = "img/advent-of-code-2026/og-card.jpg"
og_image_alt = "Two robots in a maze, with dotted lines showing each one's path to its shelter."
+++

This year for Advent of Code I wanted to try building solutions that come with formal proofs of
correctness.[^1] I implemented all of my code in Lean — the interactive theorem prover that has made
waves as the language that many recent
[AI](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)
[math](https://openai.com/index/navier-stokes-solution/)
[proofs](https://math.mit.edu/~drew/beal/) have been written in — but Lean is for more than math!
Lean is a fully fledged programming language that can easily express the kinds of algorithms needed
to solve Advent of Code, and it also lets you prove that the programs have desirable mathematical
properties.

I used LLMs (Claude Opus 5.5 and 5.6 in Claude Code) extensively to build my solutions this year.
Some will say this misses the point of Advent of Code, but I think it's a bit more complicated than
that. I certainly didn't become better at solving programming puzzles this year, but I do think I
developed better intuition about what it might mean to build formally verified software in the
coming years.

If you want to jump straight to my code or visualizations, here are some links.

<div class="post-links">
  <a href="https://github.com/hgoldstein95/aoc2026">Code on GitHub</a>
  <a href="https://harrisongoldste.in/aoc2026/">Visualizations</a>
</div>

In the rest of this post, I'll discuss my process and some high-level observations.

**Warning:**
_Spoilers follow! If you don't want solutions spoiled for you, go do the puzzles yourself first._

## My Process

I followed this process for each day (or part of a day) of the calendar.

**Read the problem.**
I read through the delightfully goofy problem text to get a sense for what I wanted the solution to look
like. I was looking for two main things: how should the problem be solved, and how should the
solution be validated.

**Propose a plan.**
I explained my plan to Claude, talking through the algorithms I expected to implement and the
theorems I wanted to see. My explanation here was usually pretty high-level — I didn't describe
low-level details, I just gave high-level directions like "use Dijkstra's" or "I want a linear
arithmetic solver here."

**Iterate.**
I asked Claude to make a plan including types and data representations, algorithms (at a high
level), and theorems that should be proven. I often had qualms about the theorems or algorithms,
leading to a couple of rounds of iteration. For example, on day 6 Claude's phrasing of the
correctness theorem was convoluted and hard to read, so I asked for it to be rephrased and
simplified. And on day 10 Claude suggested using a quick-and-dirty heuristic to guide our
breadth-first search rather than a more principled algorithm — I suggested A*.

**Build out the solution.**
Once I'd settled on an approach, Claude implemented it. Every answer (23 in total across 12 days)
was correct on the first try, and no proposed theorems ended up being false.

**Optionally, build a visualization.**
For problems that I thought were particularly fun or interesting, I asked Claude to build a
visualization of the solution in action. These visualizations were easier to write and distribute in
HTML and JavaScript, so I had Claude check the visualizations against the verified implementations
using property-based testing.

<div class="gallery">
<a href="/img/advent-of-code-2026/day06-lights.png"><img src="/img/advent-of-code-2026/day06-lights-thumb.png" alt="Day 6: a tangled net of colored lights, half sorted into a neat grid, with the rest still hanging loose below." /></a>
<a href="/img/advent-of-code-2026/day09-circuit.png"><img src="/img/advent-of-code-2026/day09-circuit-thumb.png" alt="Day 9: a circuit board whose damaged traces are nearly all worked out, leaving a few spots where several shapes are still possible." /></a>
<a href="/img/advent-of-code-2026/day10-robots.png"><img src="/img/advent-of-code-2026/day10-robots-thumb.png" alt="Day 10: three robots in a maze, with dotted lines showing each one's shortest path to its shelter." /></a>
<a href="/img/advent-of-code-2026/day12-rooms.png"><img src="/img/advent-of-code-2026/day12-rooms-thumb.png" alt="Day 12: a maze made of rooms within rooms, with the shortest path across it, 428 trillion steps long, drawn in orange." /></a>
</div>

## Takeaways

This has reinforced my feeling that Lean (and other interactive theorem provers) can and should
become a much more common tool in software engineering. Advent of Code problems are contrived, but
they're grounded in algorithmic problems that do occasionally come up in the software engineering
process. I think any developer who ever finds themselves implementing algorithms more complicated
than a loop over an array should be able to understand and execute on the kind of workflow I used
here. I felt much more confident in these solutions than in any previous Advent of Code (which
almost always included a few failed submissions before I realized a trick in the problem), and I
would love to see that kind of confidence translate into the real world.

A corollary to this observation is that at no point, anywhere in all 23 solutions, did I have to be
able to actually write a proof. That's not to say there isn't specialized knowledge needed to pull
this workflow off: I had to guide Claude a few times to write better theorem statements or make
better high-level design decisions, and I would have struggled to do that without some specialized
background knowledge. But I'm confident that the knowledge I applied here is in reach for average
developers, and we should be doing more to make those skills commonplace.

It's also important to note that this workflow doesn't require rewriting your production application
in Lean. The workflow I used for the visualizations (write the algorithm in Lean, translate to
another language, and use PBT to validate) is sometimes discussed as
[verification-guided development](https://dl.acm.org/doi/10.1145/3663529.3663854), and it's
a great way to have your cake and eat it too when it comes to verification.

As a shameless plug, I will be teaching a
[new course](https://harrisongoldste.in/cse410-spring-2027-website/) this Spring that aims to
teach undergraduate and graduate students exactly the skills they'd need to develop code the way I
did for this Advent of Code. If you think this is cool, watch this space — I will be posting course
materials throughout the semester.

[^1]: Note that this doesn't mean the solutions are guaranteed to be 100% free of bugs — I could
  always have made a mistake in my correctness properties themselves. But it rules out a wide range
  of failure modes.