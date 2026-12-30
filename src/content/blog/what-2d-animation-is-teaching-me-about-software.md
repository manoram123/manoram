I started learning 2D animation because I love animated films. I expected it to be a break from software. Instead, it keeps leading me back to it.

Animators have spent about a century working out how movement carries meaning: what makes something feel heavy, eager, careful or alive. Software moves too. Menus open, messages arrive, items disappear. Yet in most projects, how they move is settled in the last hour before release, if anyone settles it at all.

Three principles from animation have changed how I look at that work. Each one appears twice below, first on a simple shape and then in an interface.

## Easing gives things weight

Both balls leave together and arrive together. The only difference is how far each one travels between frames.

```demo
spacing
```

The top one covers equal distances and looks mechanical. The bottom one gathers speed and settles, as anything with weight would.

An interface has the same choice to make every time something enters the screen.

```demo
toast
```

These two messages take exactly the same time to arrive. The first slides in at a constant speed and stops dead. The second covers most of the distance early, then slows into place, so it can be read sooner and feels quicker without being any faster.

That is worth knowing in a field that works so hard to save milliseconds. Speed is something we measure, but it's also something people feel.

## Squash and stretch shows that something responded

These two bounce at the same speed. Only one of them seems to be made of anything.

```demo
bounce
```

The ball flattens when it lands because the ground pushed back. The change of shape is evidence of contact.

A button needs to give the same evidence.

```demo
press
```

Both buttons save the work. The first gives no sign that it felt the press, and that small silence is where people start to doubt, then tap again. The second yields under the finger and springs back before the result arrives.

In a cartoon this would be wildly exaggerated. In software a few pixels are enough, but the job is the same: confirm that the action landed.

## Anticipation explains what is about to happen

Before a character jumps, it crouches. The audience knows what is coming, so they never lose track of it.

```demo
anticipation
```

Software often skips this step. Something changes, and people are left to work out what it was.

```demo
remove
```

On the left, an item vanishes and the list snaps shut. Anyone who blinked has to read it again to find out what went missing. On the right, the item pulls back, leaves in a clear direction, and only then does the gap close. The same thing happened to the data. Only one version explained it.

## Animators prototype too

The overlap goes beyond movement. An animated scene usually begins as a storyboard, then becomes a rough timed version called an animatic, and only later gets finished artwork. Problems with the story are found while they're still cheap to fix.

Software teams know that lesson well. It's the reason for sketches, prototypes and small releases, and it's just as tempting to skip.

Even the core technique feels familiar. An animator draws the key poses first, then fills in the frames between them. A developer defines the states of a component, then decides how it moves from one to the next. In both crafts the poses get most of the attention, and the movement between them decides how the result feels.

## Directing instead of drawing

I don't draw, so I use AI image generation for artwork. That turns the work into art direction: choosing a style, describing a pose, keeping a character consistent from one scene to the next, and rejecting images that look impressive but don't serve the story.

It's the same discipline as [building software with AI](/blog/ai-writes-the-code-whats-my-job-now). The tool can produce almost anything, so the quality depends on how clearly you can say what you want, and how honestly you judge what comes back.

## Motion with a purpose

Animation has also given me a useful test for restraint. In a good scene, every movement tells the audience something. In an interface, a movement that explains nothing is only a delay.

So before adding motion, it's worth asking what it says. If it shows where something came from, confirms an action or explains a change, it belongs. If it's there for decoration, it can go. And because some people find motion uncomfortable, it should always be possible to turn it off. Every example on this page can be paused, and they start paused for anyone whose device is set to reduce motion.

I'm still early in learning this craft, and I'll keep writing about it here. I came to it for the films, and I'm staying for what it teaches me about everything else I build.
