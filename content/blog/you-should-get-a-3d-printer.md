+++
title = "You Should Get a 3D Printer"
date = 2026-12-10

[extra]
featured = true
og_image = "img/3d-printer/og-card.jpg"
og_image_alt = "Three generations of a 3D-printed coffee filter trimmer, from a rough first prototype on the left to a polished white final version on the right."
+++

<img src="/img/3d-printer/trimmer-lineup.jpg" alt="Three generations of a 3D-printed coffee filter trimmer, from a rough first prototype on the left to a polished white final version on the right." />

I've been following 3D printers for a long time. In 2020 I bought a Creality Ender 3 Pro. It served
me well for a few years, and I did make some interesting things, but I never really got the most out
of it. Now, in 2026, I think things are different.

**3D printers are consumer products now.** While there still are some 3D printers whose maintenance
is a hobby in and of itself, almost every major 3D printer company can sell you a printer that works
out of the box. Even better, these push-button printers aren't _that_ expensive. I picked up an Elegoo
Centauri Carbon 2 printer for around $400 on a Black Friday sale (around the same amount that I
spent on my Ender 3). In the new printer, I got:

* Automatic calibration, including bed leveling (I _hated_ leveling on my Ender 3).
* A built-in enclosure, to mitigate fumes and make prints more consistent.
* Very little assembly required, and a flawless first print.
* Lots of other niceties (a camera to monitor prints, automatic filament loading, etc.).

I think that any reasonably tech-savvy person could use this printer after watching a few YouTube
videos. And to be clear, I'm not sponsored by Elegoo, or even trying to sell you on this particular
printer; these kinds of things are just normal in the 3D printer market now.

**AI is shockingly good at 3D modeling.** When I got my first 3D printer, there were basically two
options for what to print. You could grab a model off of a website like
[Thangs](https://thangs.com/) or [Thingiverse](https://www.thingiverse.com/) and print it as is.
This _might_ work, but often it wasn't quite what you were looking for. Alternatively, you could
learn CAD and model things yourself. I know some CAD, so I have tried this, but my limited CAD
abilities made the design process slow and ruled out some advanced techniques that I didn't know how
to execute. Modern LLMs change this. They've become extremely capable at 3D modeling, to the point
where I think anyone with a clear vision of what they'd like to design could do it with the help of
a frontier model.[^1]

These ideas together mean that I think we're entering a golden age of 3D printing, and that many
people who wouldn't have gotten much out of a 3D printer before can now start doing some really
exciting things with them.  In the remainder of this post, I'll show off two things I've designed
and printed over the last few weeks. I'll talk about my workflow, which now includes lots of
iteration with Claude, and give some tips and tricks for avoiding common 3D printing pitfalls. I
hope at the end you'll agree that 3D printing is more exciting and practical now than ever before.

## Coffee Filter Trimmer

When I make espresso, I like to use a paper filter at the bottom of my portafilter, but buying
appropriately sized paper filters is expensive (and impossible for some portafilter sizes).
Previously, my approach was to take an AeroPress filter and manually, with a pair of scissors, trim
it to size every morning. I looked for an existing product to do this for me, but nothing I
purchased actually worked.

<img src="/img/3d-printer/trimmer-filters.jpg" alt="An espresso portafilter on a countertop, with two paper filters in front of it: a small one trimmed to fit the portafilter on the left, and a full-size AeroPress filter on the right." />

I thought it should be possible to create a gadget that trims the filter paper using a small razor
blade. I envisioned the razor blade sitting at the edge of a platform, which could then be rotated
to trim off the edge. I wrote up my ideas and asked Claude to design a solution.

The first generation was awful. It looked like it might technically work, but it included external
parts that I'd have to buy other than the razor blades, and it looked like a mess. Perhaps worst of
all, the blade was entirely exposed when not in use, which didn't seem particularly safe.

<div class="gallery">
<a href="/img/3d-printer/trimmer-first-design.png"><img src="/img/3d-printer/trimmer-first-design-thumb.jpg" alt="A render of Claude's first trimmer design: a rectangular base with a purple gantry, a hand crank on top, green clamp discs, and loose pins and posts." /></a>
<a href="/img/3d-printer/trimmer-first-design-exploded.png"><img src="/img/3d-printer/trimmer-first-design-exploded-thumb.jpg" alt="An exploded, labeled view of the first design: crank, filament pins, gantry, optional spring, clamp disc and axle, platen, base, and an exposed razor blade." /></a>
</div>

I went back to Claude and iterated for a while. I expressed further constraints (e.g., that it
should be compact and not use external parts) and gave ideas for how to solve some technical
problems (e.g., to enclose the razor blade with a removable guard). After a while, this was what it
came up with:

<div class="gallery">
<a href="/img/3d-printer/trimmer-second-design-render.jpg"><img src="/img/3d-printer/trimmer-second-design-render-thumb.jpg" alt="An exploded render of the second design: the dark grey body with the pale green platen inside, the lid lifted above it, and the blade cover slid out to the side." /></a>
<a href="/img/3d-printer/trimmer-second-design.mp4"><video src="/img/3d-printer/trimmer-second-design.mp4" poster="/img/3d-printer/trimmer-second-design-poster.jpg" autoplay loop muted playsinline aria-label="An animated render of the second design: a compact cylinder with a pale green lid on a wooden table. The lid comes off, a filter goes in, a cutaway shows the blade trimming it as the lid turns, and a trimmed filter and its offcut ring come out."></video></a>
</div>

(Claude made the video too; that's a whole other blog post.)

This design looked promising enough, so I ran a print. After a few hours, this was the result:

<img src="/img/3d-printer/trimmer-first-print.jpg" alt="The first printed prototype in black: a tall cylindrical body with a post in the center, beside its upturned, stepped lid." />

I was surprised to see that it worked on the first try! The model did have one major design flaw —
the razor blade didn't stick up far enough — so I had to press down hard to get it to cut anything.
But I did actually get some trimmed filter papers out of this first prototype.

I wrote down everything that I didn't like about the prototype and gave that back to Claude. Again,
we went back and forth for a while; I re-measured the blade dimensions to make sure that the cutting
surface was big enough, and I suggested removing some unnecessary bulk to make everything a bit
smaller and faster to print.  I eventually got to a new design that I thought would work better:

<img src="/img/3d-printer/trimmer-second-print.jpg" alt="The second printed prototype in black: a shorter body with a textured platen inside, beside its upturned lid, which has a scalloped edge." />

This second design fixed most of the technical issues, so I started to think about the fit and
finish. I asked for two new features: a locking mechanism to hold the lid on and protect the blade
when not in use, and an improved design aesthetic to match my other coffee gear. This is the current
iteration:

<div class="gallery">
<a href="/img/3d-printer/trimmer-final-closed.jpg"><img src="/img/3d-printer/trimmer-final-closed-thumb.jpg" alt="The current trimmer, closed: a white body with a black knurled lid locked on top." /></a>
<a href="/img/3d-printer/trimmer-final-open.jpg"><img src="/img/3d-printer/trimmer-final-open-thumb.jpg" alt="The current trimmer, open: the white body with its black platen inside, beside the upturned black lid." /></a>
<a href="/img/3d-printer/trimmer-final-render.jpg"><img src="/img/3d-printer/trimmer-final-render-thumb.jpg" alt="A render of the current design with the lid removed, showing the platen and the ramps of the locking mechanism inside the body." /></a>
<a href="/img/3d-printer/trimmer-final-section.jpg"><img src="/img/3d-printer/trimmer-final-section-thumb.jpg" alt="A cross-section render of the current design, showing how the lid, platen, and body fit together." /></a>
<a href="/img/3d-printer/trimmer-lineup.jpg"><img src="/img/3d-printer/trimmer-lineup-thumb.jpg" alt="All three printed prototypes side by side, from the tall first print on the left to the white current iteration on the right." /></a>
</div>

Overall, I'm really happy with this. I don't think it's finished, but it certainly works well enough
for me and my everyday coffee consumption. I also think it looks great and feels good to use, and
I'm glad that I was able to build safety in from the beginning.

## Christmas Tree Stand Shims

A couple of weeks ago, I went with my partner to get a Christmas tree for her apartment. When we tried
to set it up, we found that the Christmas tree stand couldn't hold the tree. The stand holds the tree
with four eye bolts, but the bolts were too short to hold such a thin trunk. My partner was ready to
solve this problem with duct tape (and that would have worked!), but I had other ideas.

<img src="/img/3d-printer/tree-stand-diagram.svg" alt="A top-down diagram of the tree stand. On the left, four eye bolts point inward from the stand's wall, but even screwed all the way in, their tips stop short of the thin trunk, leaving a gap. On the right, a printed spacer on the end of each bolt closes the gap and presses against the trunk." />

I went home and wrote down a description of the problem. I wanted to print spacers that screw onto
the ends of the eye bolts and help them grip the tree. I knew that printing threads was a bit
tricky, so I measured the threads on the bolt as carefully as possible. Then I gave the description
to Claude and asked it to double-check my measurements against standard thread sizes. After a bit of
back-and-forth, I had a test print that I could use to test the threads on the bolt:

<img src="/img/3d-printer/tree-thread-test.jpg" alt="A render of the thread test: three round M8 test rings, marked with one, two, and three notches, and a hexagonal 5/16-inch ring." />

Once I figured out which threads fit best, I asked Claude to design the full spacer. Its first
design wasn't quite what I had in mind; the sloped edges were too small and it didn't seem sturdy
enough, so I told Claude to make the slope angle shallower.  In the end, this was the model that I
ended up printing:

<img src="/img/3d-printer/tree-spacer.jpg" alt="Two renders of the final spacer: a flared cap with concentric ridges on its wide face, shown whole and cut in half to reveal the internal thread." />

This whole process from start to finish took me about 2½ hours. That includes the time it took
Claude to build the models and the time it took to print both the thread tests and the spacers
themselves. With my old Ender 3 and my own CAD skills, I would've been lucky to get this done
before Christmas.

## Coda: Notes on Workflow

For anyone who wants to follow along, here are the concrete technologies I'm using:

* As I mentioned, my 3D printer is an Elegoo Centauri Carbon 2.
* I use OrcaSlicer to slice my models; Claude produces a 3MF file, along with a tweaked OrcaSlicer
  profile if needed (for example, to change some print parameters), and then I open that file in
  Orca, slice, and print.
* I use Claude through the Claude desktop app, and most of the above work was done with Fable 5.2,
  although Opus 5.5 is capable of a fair amount of 3D modeling as well. Claude uses Python scripts
  to generate the STLs under the hood (OpenSCAD would be good too).

Some tips and tricks that I learned over time:

* Always do test prints when you need specific tolerances. Claude is pretty good at producing
  minimal prints that will prove a particular fit.
* Watch some videos or read some blog posts on 3D printing so you have a sense of things that
  commonly go wrong. Claude doesn't always catch everything, so it's good to know what might go
  wrong and ask about it. I think [Maker's Muse](https://www.youtube.com/@MakersMuse) has some of
  the best introductory videos.
* Check after slicing to see if support material has been added in places you don't want it. If it
  has, go back and ask Claude to block supports in that area, or reorient the parts so those supports
  aren't needed.

---

I hope these examples illustrate that we're entering a really exciting time for 3D printing. The
technology for printing has matured at the same time that new technology for modeling is beginning
to take off. If this feels as compelling to you as it did to me, go get yourself a 3D printer and
try to solve some problems for yourself around the house! It's a lot of fun.

[^1]: Quick disclaimer: I don't condone using AI to flood websites with slop models. If you're going
    to follow my lead in this post, **do not** be part of this problem. Take care in the things you
    design, and only post things that you have put your own time, energy, and ideas into.
