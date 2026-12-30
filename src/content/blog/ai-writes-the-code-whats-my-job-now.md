For most of the history of software, writing the code was the slow part. Estimates, team sizes and job titles were all shaped by how long it took to turn a decision into something that worked.

That is changing quickly. I now delegate most of my implementation work to AI, and the time between an idea and a working version has shrunk dramatically. The effort hasn't disappeared, though. It has moved to the two ends of the process: deciding what should be built, and judging whether what came back deserves to stay.

## When code is cheap, decisions matter more

A feature that takes two weeks to build has to earn its place. The cost acts as a filter, and weak ideas tend to be dropped because nobody has time for them.

AI removes that filter. Almost anything can be built now, which makes it easy to fill a product with things nobody needed. Each one still has to be tested, maintained and explained to the people using it.

So my work on a feature begins well before the code does. I describe it in a few plain sentences, then research it from every angle: who it helps, what it affects, what it will cost to maintain, and whether something simpler would do. Implementation starts only once the feature has proved it's worth having.

## Gaps in the brief become bugs in the product

AI is at its weakest when it's given a goal without direction.

Ask for a search feature and you will get one. But somebody has to decide what is searchable, who is allowed to see which results, how a spelling mistake is handled, and what appears when nothing matches. If the brief doesn't say, the model decides, and it won't always mention that it did.

That makes these mistakes hard to spot. The code runs, the interface looks finished, and the wrong assumption sits quietly underneath.

A useful brief settles four things in advance:

- **The outcome:** what someone should be able to do once the feature exists.
- **The boundaries:** what is out of scope, and what must not change.
- **The approach:** which existing patterns, components and services to build on.
- **The test:** how we'll know it works, including the awkward cases.

Writing that down takes real effort, because it is most of the engineering.

## Review is where responsibility sits

Even the strongest models need careful review. Catching errors is only part of the reason. Review is also where I confirm that a solution fits the system around it, fails sensibly, doesn't duplicate something that already exists, and will make sense to whoever opens the file next.

Quality drops quickly when a whole feature is delegated in one go and nobody looks until the end. Staying involved throughout, and correcting the direction early, produces far better work than any single request, however good the model.

It also keeps ownership clear. When something breaks in production, "the AI wrote it" is not an answer a team or a customer should accept. The person who approved the work is accountable for it.

## Protecting the skill behind the judgement

Working this way has a cost, and I feel it. Skills fade when they aren't used, and handing over implementation means getting less practice at the very craft that lets me judge it.

That matters because good review depends on experience. Recognising a race condition or a query that will collapse under load is much easier for someone who has had to fix one. Developers who want to keep that instinct will need to maintain it deliberately, by still writing some code themselves, and by never approving a solution they couldn't explain.

## The question of access

I'm optimistic about what these tools make possible, and uneasy about who gets to use them.

The most capable models cost money every month, and the same price means something very different in Kathmandu than it does in San Francisco. For years, a modest laptop and an internet connection went a long way towards learning this profession. If access to strong AI becomes a basic requirement, talented people will be shut out before anyone has seen what they can do.

Our industry spends a great deal of time asking whether AI will replace developers. It should give the same attention to who can afford to become one.

## What the job is now

Understanding the problem. Choosing what deserves to exist. Describing it precisely enough that nothing important is left to chance. Standing behind the result.

Those were always the hardest parts of software development. AI has made them the centre of it.
