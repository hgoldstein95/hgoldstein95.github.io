+++
title = "You Should Get a 3D Printer"
date = 2026-12-10
+++

I've been following 3D printers for a long time. In 2020 I bought a Creality Ender 3 Pro. It served
me well for a few years, and I did make some interesting things, but I never really got the most out
of it. Now, in 2026, I think things are different.

The first big shift that's happened recently is that 3D printers are much less fiddly now. While
there still are some 3D printers whose maintenance is a hobby in and of itself, almost every major
3D printer company will sell you a printer that basically works out of the box. Even better, these
push-button printers aren't very expensive. I picked up an Elegoo Centauri Carbon 2 printer for
around $400 on a Black Friday sale (around the same amount that I spent on my Ender 3). In the new
printer, I got:

* Automatic calibration, including bed leveling, which was the bane of my existence on the Ender 3.
* A built-in enclosure, to mitigate fumes and make prints more consistent.
* Very little assembly required, and a flawless first print.
* …

I think that any reasonably tech-savvy person could use this printer after watching a few YouTube
videos. And to be clear, I'm not sponsored by Elegoo, or even trying to sell you on this particular
printer; these kinds of things are just normal in the 3D printer market now.

The second shift, of course, is AI. When I got my first 3D printer, there were basically two options
for what to print. You could grab a model off of a website like Thingiverse or Thangs and print it
as is. This _might_ be good, but often it wasn't quite what you were looking for. Alternatively, you
could learn CAD and model things yourself. I happen to know CAD, so I did this a bit, but my casual
CAD abilities made the design process slow and ruled out some advanced techniques that I just didn't
know how to execute. Now, again, things are different. Modern LLMs have gotten shockingly good at 3D
modeling, to the point where I think anyone with a clear vision of what they'd like to design could
do it with the help of a frontier model.

In the remainder of this post, I'm going to talk about two things I've designed and printed over the
last few weeks. I'll talk about my workflow, which now includes lots of iteration with Claude, and
give some tips and tricks for avoiding common 3D printing pitfalls. I hope at the end you'll agree
that 3D printing is more exciting and practical now than ever before.

## Coffee Filter Trimmer

I have an espresso machine that I love, but I've been annoyed by one specific part of the process. I
like to use a paper filter at the bottom of my portafilter, but buying appropriately sized paper
filters is expensive (and impossible for some portafilter sizes). Previously, my approach was to
take an AeroPress filter and manually, with a pair of scissors, trim it to size every morning. I
looked for an existing product to do this for me, but nothing I purchased actually worked.

I thought it should be possible to create a gadget trims the filter paper using a small razor blade
(which I happen to have plenty of because I bought a safety razor a while back). I envisioned the
razor blade sitting at the edge of a platform, which could then be rotated to trim off the edge. I
dumped all of my musings about this into Claude and asked it to design a solution.

The first generation was awful. It looked like it might technically work, but it included external
parts that I'd have to buy other than the razor blades, and it looked like a mess. Perhaps worst of
all, the blade was entirely exposed when not in use, which didn't seem particularly safe.

<div class="gallery">
<a href="/img/3d-printer/trimmer-first-design.png"><img src="/img/3d-printer/trimmer-first-design-thumb.jpg" alt="A render of Claude's first trimmer design: a rectangular base with a purple gantry, a hand crank on top, green clamp discs, and loose pins and posts." /></a>
<a href="/img/3d-printer/trimmer-first-design-exploded.png"><img src="/img/3d-printer/trimmer-first-design-exploded-thumb.jpg" alt="An exploded, labeled view of the first design: crank, filament pins, gantry, optional spring, clamp disc and axle, platen, base, and an exposed razor blade." /></a>
</div>

I went back to Claude and iterated for a while, expressed further constraints, and gave ideas for
how to solve some technical problems. After a while, this was what it came up with:

<div class="gallery">
<a href="/img/3d-printer/trimmer-second-design-render.jpg"><img src="/img/3d-printer/trimmer-second-design-render-thumb.jpg" alt="An exploded render of the second design: the dark grey body with the pale green platen inside, the lid lifted above it, and the blade cover slid out to the side." /></a>
<a href="/img/3d-printer/trimmer-second-design.mp4"><video src="/img/3d-printer/trimmer-second-design.mp4" poster="/img/3d-printer/trimmer-second-design-poster.jpg" autoplay loop muted playsinline aria-label="An animated render of the second design: a compact cylinder with a pale green lid on a wooden table. The lid comes off, a filter goes in, a cutaway shows the blade trimming it as the lid turns, and a trimmed filter and its offcut ring come out."></video></a>
</div>

(The video was something I asked it to try making for fun, and it came out pretty good!)

This design looked promising enough, so I ran a print. After about four hours, this was the result.

<img src="/img/3d-printer/trimmer-first-print.jpg" alt="The first printed prototype in black: a tall cylindrical body with an open top, beside its textured lid, which has an arrow and a finger hole." />

Surprisingly, it worked! It did have one major design flaw, which was that the razor blade didn't
stick up far enough, so I had to press down really hard to get it to cut anything. But I did
actually get some trimmed filter papers out of this first prototype.

I wrote down everything that I didn't like about the prototype and gave that back to Claude. Again, I
iterated for a while, and I wound up with a new design that I thought would work better:

<img src="/img/3d-printer/trimmer-second-print.jpg" alt="The second printed prototype in black: a shorter body with a textured platen inside, beside a lid with a scalloped edge and a curved arrow." />

This one did work significantly better, but it still wasn't perfect. Some of the tolerances weren't
quite right, so it was too difficult to actually slot the blade into the mechanism. And I was
starting to wonder if it was worth improving the fit and finish. For this final iteration, I asked
for two main new features: a locking mechanism to hold the lid on and protect the blade when not in
use, and an improved design aesthetic to match my other coffee gear. This is the current iteration:

<div class="gallery">
<a href="/img/3d-printer/trimmer-final-closed.jpg"><img src="/img/3d-printer/trimmer-final-closed-thumb.jpg" alt="The current trimmer, closed: a white body with a black knurled lid locked on top." /></a>
<a href="/img/3d-printer/trimmer-final-open.jpg"><img src="/img/3d-printer/trimmer-final-open-thumb.jpg" alt="The current trimmer, open: the white body with its black platen inside, beside the black lid." /></a>
<a href="/img/3d-printer/trimmer-final-render.jpg"><img src="/img/3d-printer/trimmer-final-render-thumb.jpg" alt="A render of the current design with the lid removed, showing the platen and the ramps of the locking mechanism inside the body." /></a>
<a href="/img/3d-printer/trimmer-final-section.jpg"><img src="/img/3d-printer/trimmer-final-section-thumb.jpg" alt="A cross-section render of the current design, showing how the lid, platen, and body fit together." /></a>
<a href="/img/3d-printer/trimmer-lineup.jpg"><img src="/img/3d-printer/trimmer-lineup-thumb.jpg" alt="All three printed prototypes side by side, from the tall first print on the left to the white current iteration on the right." /></a>
</div>

Overall, I'm really happy with this. I don't think it's finished, but it certainly works well enough
for me and my everyday coffee consumption. I also think it looks great and feels good to use, and
I'm glad that I was able to build safety in from the beginning. If you have some similar annoyance
in your life you'd like to see addressed with a gadget, I encourage you to give this workflow a try.

## Christmas Tree Stand Shims

A couple of weeks ago, I went with my partner to get a Christmas tree for her apartment. When we tried
to set it up, we found that the Christmas tree stand couldn't hold the tree. The stand holds the tree
with four eye bolts, but the bolts were too short to hold such a thin trunk. My partner was ready to
solve this problem with duct tape (and that would've worked!), but I had other ideas.

<img src="/img/3d-printer/tree-stand-diagram.svg" alt="A top-down diagram of the tree stand. On the left, four eye bolts point inward from the stand's wall, but even screwed all the way in, their tips stop short of the thin trunk, leaving a gap. On the right, a printed spacer on the end of each bolt closes the gap and presses against the trunk." />

I ran home and explained the problem to Claude. I said that I wanted spacers that screw onto the ends
of the eye bolts and help them grip the tree. I knew that printing threads was a bit tricky, so I
measured them as carefully as possible and asked Claude to double-check my measurements against
standard thread sizes. After a bit of back-and-forth, we had a test print that I could use to test the
threads on the bolt.

<img src="/img/3d-printer/tree-thread-test.jpg" alt="A render of the thread test: three round M8 test rings, marked with one, two, and three notches, and a hexagonal 5/16-inch ring." />

Once I figured out which threads fit best, I asked Claude to design the full spacer. Its first design
wasn't quite what I had in mind; the sloped edges were too small and it didn't seem sturdy enough, so
I iterated for a bit. In the end, this was the model that I ended up printing:

<img src="/img/3d-printer/tree-spacer.jpg" alt="Two renders of the final spacer: a flared cap with concentric ridges on its wide face, shown whole and cut in half to reveal the internal thread." />

This whole process from start to finish took me about 2½ hours. It includes the time it took Claude
to build the models and the time it took to print both the thread tests and the spacers themselves.
With my old Ender 3 and my own CAD skills, I would've been lucky to get this done before Christmas.

## Coda: Notes on Workflow

Some readers might wonder what concrete technologies I'm using:

* As I mentioned, my 3D printer is an Elegoo Centauri Carbon 2.
* I use OrcaSlicer to slice my models; Claude produces a 3MF file, along with a tweaked OrcaSlicer
profile if needed (for example, to change some print parameters), and then I open that file in Orca,
slice, and print.
* I use Claude through the Claude desktop app, and most of the above work was done with Fable 5.2,
although Opus 5.5 is capable of a fair amount of 3D modeling as well. I believe Claude is using
OpenSCAD under the hood to produce the initial STL files.

Some tips and tricks that I learned over time:

* Always do test prints when you need particular tolerances. Claude is pretty good at producing
  minimal prints that will prove a particular fit.
* Watch some videos or read some blog posts on 3D printing so you have a sense of things that
  commonly go wrong. Claude doesn't always catch everything, so it's good to know what might go wrong
  and ask about it.
* Check after slicing to see if support material has been added in places you don't want it. If it
  has, go back and ask Claude to block supports in that area, or reorient the parts so those supports
  aren't needed.

---

I want to end with a quick disclaimer. While I think it's amazing that 3D modeling with AI makes 3D
printing more accessible to the average user, there are ways to abuse this power. Some folks who have
also discovered that LLMs can 3D model have flooded the 3D model repositories with thousands and
thousands of slop models. These haven't been iterated on with a human: they were prompted and posted,
and they often closely resemble the intellectual property of existing artists and designers. If
you're going to follow my lead in this post, do not be part of this problem. Take care in the things
you design, and only post things that you have put enough of your own time, energy, and ideas into
for it to be unique.
