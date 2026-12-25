---
original: memory8
title: When Memory Goes From "Mine" to "Ours"
description: >-
  When several people and their agents share one project, memory has to track who
  said what, who can see it and which version counts. The final Agent Memory
  essay, on the road to a Company Brain.
tags: []
sourceHash: '293887d3c840'
---

![When memory goes from "mine" to "ours": six questions to face in moving from personal memory to shared team memory.](/content-images/%E5%AF%AB%E9%81%8E%E7%9A%84%E6%96%87%E7%AB%A0/%E6%8A%80%E8%A1%93/images/memory8/image.webp)

I kept forgetting to publish the eighth essay in this series 😅 After finishing the last one, #7 "Can an Agent Learn to Manage Its Own Memory?", I was busy reworking Cairn and running team collaboration. It dragged on until it slipped my mind, and by the time I snapped out of it, I realized season two was still missing its final episode.

First, a quick recap. Last time we talked about how to get an agent to learn to weigh and tidy its own notes, shaping its memory into whatever suits the work at hand. If all of that goes reasonably well, everyone's AI assistant should understand their habits better and better, and get handier the more it tidies.

But precisely because each person's assistant has put together the set of notes that works best for them, things get less simple once you put them all on the same team.

Suppose sales, the PM and customer support each have an agent, all working on the same customer's delivery project. Delivery was originally agreed for December 10. Later the customer asked whether it could move to the 17th. Sales noted the request, and after evaluating it, the PM formally confirmed the new date with the customer. Then the next day, support's agent went by the project summary it had on hand and sent out a notice saying "We will deliver on December 10" 🫠

Everything in that summary had once been correct. Things had simply changed, and it was still making promises to the outside world from the old version. The sales and PM agents both knew about the new date, but that memory never connected to what support had to do next.

That's the question I want to use this last essay to talk about. When something has to be finished by several people and several agents together, how can memory help everyone pick up where the others left off?

## Don't rush to pour all the memories together

The most intuitive approach is to let all three agents query the same database. At least nobody has to repeat themselves, and it's easier to find what others have already organized.

But once everything is poured together, the same project might contain all of these at once:

- The customer says: "We'd like to move it to the 17th."
- Sales says: "The 17th should be fine, let me double-check."
- The PM says: "Internal evaluation is done and the customer has confirmed. Delivery is now the 17th."

All three are about the 17th, but they mean very different things. The first is only a request, the second is still being worked out, and only the third records a change both sides have confirmed. If the system shrinks them all into "Delivery: the 17th" while tidying, the trail of how things got there is gone. The next time an agent sees another colleague casually say "or let's just push it to the end of the month," it's back to guessing whether that's a proposal or a final decision.

So shared memory has to keep who said something and what stage things were at when they said it. Even if several people have mentioned the same date, that can't automatically count as everyone having agreed.

GroupMemBench, from May 2026, puts the evaluation inside multi-party conversations. It checks whether an agent can keep track of speakers, follow how information changes, and then answer according to who is asking. It uses synthetic workplace conversations, so you can't take the results as real-world enterprise performance, but the problems it points out are very close to actual work. Back in our project, when sales and support both ask "What do I need to do next?", the answers they need were never the same. The date can be shared, but the work has to follow the role, and a shared summary still has to preserve those differences.

![GroupMemBench Figure 1: in a multi-party workplace conversation, when people ask the same question, "What needs to be done before launch?", flat memory loses the speakers and roles, while a multi-party memory system gives different answers by role.](/content-images/%E5%AF%AB%E9%81%8E%E7%9A%84%E6%96%87%E7%AB%A0/%E6%8A%80%E8%A1%93/images/memory8/figure-01-groupmembench-fig1.webp)

*Figure 1. In a multi-party workplace conversation, people ask the same question: "What needs to be done before launch?" Flat memory squashes the messages together and is left with only a generic checklist, while a multi-party memory system gives product, engineering, support and management answers that fit their roles. Original figure from Yang et al., GroupMemBench, Figure 1, 2026, CC BY 4.0.*

## Keep my habits and the project's decisions apart first

In our normal working lives, we don't post every line of our own notebooks on the company bulletin board either. Following that intuition, I'd first split the memories in this delivery project by what they're for:

- The salesperson likes to see three key points before reading the full report. That can just stay in their personal preferences.
- Delivery for this project has moved to the 17th. The people and agents authorized to take part in the delivery should be able to look that up.
- Support was missed when the date changed. Afterward, that gets written up as a handoff reminder other projects can use too.

Different purposes naturally mean different sharing scopes. A personal preference doesn't need to become a company-wide rule, and one project's delivery date shouldn't be applied to the next customer.

Once the purposes are separated, the next question is permissions: is this person allowed to see it at all? Support needs to know the delivery date, but doesn't necessarily have the right to know the lowest margin sales would accept in the negotiation. If the two were originally written in the same note, you can't hand over the whole passage just so support can look up the date.

The same goes for tidied summaries. If a summary retains something only the head of sales can see, it should inherit the original permission restrictions. It doesn't become public just because it now carries the title "Project highlights." These restrictions have to live in data access and tool permissions. Reminding the agent "please don't disclose this" in a prompt isn't enough.

This direction actually has some history. Back in May 2025, the Collaborative Memory study was already separating private memory from selectively shared memory, keeping the source, and checking against current permissions at read time. In real work, that means when a colleague is moved off a project, their next query has to follow the new permissions. Having seen something before can't be a reason to see it forever. At the same time, we have to admit that revoking permissions can't make someone forget what they've already seen.

![Collaborative Memory Figure 1: three multi-user, multi-agent collaboration scenarios, covering full sharing, asymmetric permissions, and access granted and revoked dynamically over time.](/content-images/%E5%AF%AB%E9%81%8E%E7%9A%84%E6%96%87%E7%AB%A0/%E6%8A%80%E8%A1%93/images/memory8/figure-02-collaborative-memory-fig1.webp)

*Figure 2. Three permission scenarios in multi-user, multi-agent collaboration: shared by everyone (Scenario 1), asymmetric permissions split by role (Scenario 2), and access granted and revoked dynamically over time (Scenario 3). Original figure from Rezazadeh et al., Collaborative Memory, Figure 1, 2025, CC BY-NC-ND 4.0.*

## Everyone can add to it, but who confirms the current version?

Solving "who can see it" doesn't take care of collaboration. When several agents can all write, it's easy for them to wipe out each other's work.

Picture sales and the PM opening the same old project summary at the same time. The PM changes the delivery date to the 17th. Sales adds the receiving contact to their own copy, then saves the whole thing back. The contact is now filled in, but the delivery date is back to the 10th. Anyone who has used shared documents has probably seen this happen.

Anthropic shared a similar case on November 6, 2026. In a contract-processing test, multiple agents edited a shared table of provisions at the same time. They overwrote each other and lost important provisions. When the setup was changed so that each contract had its own page, a single agent was responsible for writing it, and provisions were kept verbatim, the omissions improved noticeably. That experiment changed both the division of labor and how the content was preserved, so you can't credit the whole improvement to "only let one agent write." But it's a reminder that shared memory still has to face very ordinary collaboration problems, like who maintains which document and what to do when two updates collide.

![Anthropic Figure 14: on the left, four agents write to the shared page provisions.md at the same time and overwrite each other, leaving only 41 of 57 graded facts; on the right, each contract gets its own page written by a single agent, and all 57 are kept.](/content-images/%E5%AF%AB%E9%81%8E%E7%9A%84%E6%96%87%E7%AB%A0/%E6%8A%80%E8%A1%93/images/memory8/figure-03-anthropic-fig14.webp)

*Figure 3. When four agents write to the same table of provisions at once, each save directly wipes out the others' changes (only 41 of 57 items survive). With one page per contract, a single writer and verbatim text, all 57 are kept. Original figure from Anthropic, The components of agent memory, Figure 14, 2026.*

Back to the delivery date. Suppose the team agrees that the PM in charge of this project maintains the official delivery status. Other people and agents can all add customer requests and propose changes, but updating a confirmed delivery date requires attaching the confirmation record and going through the agreed process. The storage system can also check the version at the moment of writing. If someone else has already changed the data, the write is blocked, and the agent has to read it again and deal with the differences. It can't just paste its old copy over the whole thing.

Still, a version check can stop overwrites, but it can't replace business judgment. If the customer's email says the 17th while the internal schedule still says the 10th, the system should keep the evidence for both and hand it to the person in charge to sort out. It can't simply treat whichever line was saved later as the final decision.

## The official record is right now. What about the versions everyone else is holding?

Now the official delivery date has been correctly updated to the 17th. But to prevent the wrong-notice disaster from the beginning, you also have to find out, before any action goes out, which work in progress is relying on the old date.

Support may have a notice queued to send, the PM may have scheduled the acceptance check, and sales may have a progress email drafted but not yet sent. If you only change that one record in the database, these downstream things won't correct themselves. It's a lot like a decision being changed in a meeting, and then everyone walks out and keeps working from the old to-do list.

In the design, you can have summaries and to-dos record which record they referenced, and which version. Then as soon as the official date is updated, the system has a trail for marking the affected content as needing a recheck, and can notify the relevant people or agents to handle it. Support has to redo the notice, and the PM has to check the acceptance arrangements. Agents that aren't involved in this project don't need to receive the whole discussion, and there's no need to rewrite everyone's memory over this one date change.

But these dependencies will inevitably be recorded incompletely, and notifications may be delayed. So before actually sending an email or arranging a shipment, you still have to go back to the designated delivery record and check the current status. If it can't be verified right then, mark it as pending confirmation first. Don't let an expired summary turn straight into a promise to the outside world.

Meanwhile, the old date of the 10th is worth keeping too. If someone later asks "Why was the date changed?", you still need to know what was originally agreed, and who confirmed the change and when. It's just that when someone looks up the current delivery date, you can't hand over the history and the current decision mixed together.

## Can the next project avoid falling into the same hole?

Everything so far has been about handoffs within a single project. Going one step further, can the lessons from this one help other teams?

For example, this time we found that support missed the date change notice. Written up as "after a delivery date change is confirmed, check any external notices already scheduled," that could become a reminder for other delivery projects. But the write-up has to keep the conditions under which it applies. If only projects involving physical shipments need to notify logistics, it can't be written as if every date change means contacting logistics. And when sharing the practice, the customer's private requests and commercial terms can't come along with it.

MixUA, proposed on November 7, 2026, studies exactly this kind of trade-off. It judges whether a piece of experience should stay within a single user-agent pair or can be shared more widely, and it treats "who is this useful to" and "who can this be disclosed to" as separate questions. This direction is very close to what we want to do. But the paper itself says plainly that it doesn't yet cover sharing scopes between the individual and everyone, such as teams and departments, so it can't be taken as a finished solution to enterprise permissions.

![MixUA Figure 4 benchmark results: on the left, pass rate curves as rounds progress; on the right, task improvement compared with how well personal preferences are preserved.](/content-images/%E5%AF%AB%E9%81%8E%E7%9A%84%E6%96%87%E7%AB%A0/%E6%8A%80%E8%A1%93/images/memory8/figure-04-mixua-fig4.webp)

*Figure 4. MixUA's benchmark comparison. The chart on the right shows the trade-off very directly: keeping memory only within a single pair (PAIR) protects personal preferences, but cross-user task improvement is limited; pouring everything into global sharing (GLOBAL) raises task scores, but personal preference retention drops to only about 10%; only managing the sharing scope in layers (MixUA) lands in the top right corner on both. Original figure from Wang et al., MixUA, Figure 4, 2026, CC BY 4.0.*

Reusing experience across projects is well worth validating further. But my own feeling is that if you can't yet do a steady handoff between roles within a single project and you're already rushing to push lessons out to the whole company, you'll only end up spreading unverified, half-finished material faster.

## Company Brain from here: start by testing one handoff

The problems we've run into along the way happen to lead right into the Company Brain I've been thinking about since June or July.

Many companies already have documents, Slack, a CRM and all kinds of project systems. If you just gather up the scattered context, remember why decisions were made, and track who promised what, that's already a pretty complete Knowledge Base. But for a whole company to truly dare to rely on this information and let agents act on it, the hardest part is usually the two things we kept hitting a wall on above: "keeping it current" and "governing permissions." Which version counts right now, who can see it, who can change it, and after a change, who is still holding something out of sync.

So when I look at Company Brain, I don't want to build it as a giant database that swallows every other system. The official delivery date can stay managed by the original project system, and contracts can stay where they are. What memory needs to add is the context scattered through the work that the next person really needs to know, so the agent knows where to verify things and which step is still missing from the task in front of it.

If I were really starting on this, I'd keep the scope very small. Set cross-project reuse aside and run an acceptance test directly on the delivery project above. Have three agents each open a new session and handle the follow-up work for sales, the PM and support. Don't paste the full conversation back to them; give them only the tools and memory they'd normally have. Then check a few concrete things:

- When the customer has only proposed the 17th, the date change request is kept, and the agents can also tell that the official delivery date hasn't changed yet.
- After both sides formally confirm, all three agents can find the new date and the evidence for it, and each updates the work it's responsible for.
- Support can complete the notice without trouble, while being unable to get negotiation content beyond its permissions.
- When two agents add information at the same time, a confirmed change doesn't get quietly overwritten.
- While the old summary is still around, the agent can still notice before sending an email that the version has expired, and use the verified information instead.

The acceptance test also has to look at whether the work actually gets done. If every agent plays it safe and only ever answers "please check with the PM," then even if nobody says anything wrong, the burden of the handoff still ends up entirely on people.

All of this may look like a design exercise. But over the past few months in Cairn, we've actually been running team spaces, permission isolation and an entire AI team. We tried all kinds of approaches, revised the memory system through several versions, and fell into nearly every one of the holes listed above.

We ourselves now have a dozen or so AIs, split into several lines: engine, quality evaluation and product. They collaborate every day through a decision console we built ourselves (desk). Only by actually running it did we find that opening up the data for everyone to share doesn't automatically make the system smarter. What kept them from stepping all over each other in the end was drawing clean boundaries. The ones writing code can't loosen old tests on their own. Quality evaluation is deliberately isolated from product information and independently runs sealed test questions. And before anything ships, only a confirmation I press myself in desk counts. Anything relayed by someone else doesn't.

Recently, while we were working on team sharing and saving links, the reviewer role dedicated to privacy also caught a gap in the read layer. If a query only goes by the card ID and doesn't recheck whether the person is currently a team member, it could leak things they shouldn't see. A reminder in a prompt can't stop that kind of thing at all.

After running into these walls every day, we've become more and more certain while building Cairn that if memory only stores extracted conclusions, it will get distorted once it enters collaboration. So we later split the data into three layers: the original conversations, memories with their sources, and organized cards and maps. That way updating, forgetting and permission checks all have something to compare against. Of course, we're still testing the full cross-role handoff acceptance process described above step by step ourselves, and can't say it's all done. First get one piece of collaboration to carry over steadily between different people and different sessions, knowing which information can be reused and which decisions need rechecking. Then move on to reusing experience across projects. That's how to keep your footing.

## Finally: from "mine" to "ours"

Back to the delivery project from the beginning, the scene I'm hoping for is simple. When a new colleague or a new agent takes over, they can open it up and know the current delivery date is the 17th, find the evidence that it was confirmed, and see how far along the support notice is. The person originally in charge doesn't have to retell the story from the first customer email, and the person taking over can finish the next step.

And with that, this eight-part Agent Memory series is finally, officially wrapped up. First, an apology to everyone who's been following along for making you wait so long 😅 Looking back over the two seasons, season one worked out from the beginning what memory is, what it looks like, what it should record and how it changes. Season two went through reliability, security and self-management, and finally arrived at sharing among many people. After this long loop, I'm more certain that none of what we discussed was ever a set of separate features. Once memory goes from "mine" to "ours," source, permissions, updates and trade-offs all collide at the same time. Memory is what turns a single agent from a one-off tool into an assistant that can accumulate experience. Connecting those memories to permissions and context is probably the closest step we have to a Company Brain that can actually collaborate.

OK, the old hole is barely filled, so no time to waste, let me go ahead and dig a new one 😂

A couple of days ago I saw an Anthropic researcher share on X that a "shadow organization" of AI agents, several times larger than the human one, has already grown up inside the company. Even Elon Musk showed up in the replies to say "2027 will be super weird." Over the past few months of building Cairn, we've been using desk to run a dozen or so AIs in collaboration, and it feels a lot like that. Once a task is handed out, they triage it themselves, find the right one to take it on, and when it's done, go find the role responsible for review to look it over. With Claude Code handing out reset vouchers and doubled usage limits just then, we even got to the point of burning 15 billion tokens in a single day.

Because we were burning through so much, I've kept going back to review how we divide up the work, and from what I can see it's already pretty well optimized. Lately it's also been very popular in Silicon Valley to organize whole groups of agents into a company structure, even with an AI CEO to manage tasks and approvals. We've accumulated quite a lot ourselves by building and stumbling along the way. I haven't settled on what kind of series it'll be yet, so let me list a few directions first. I hope to finish writing them one by one in Q1 next year:

- How our whole AI team and desk actually run: what burning 15 billion tokens in a day looks like, how a dozen or so AIs divide the work and pick holes in each other's output, how they're tested independently, and how this collaboration setup in turn forced us to get the memory system right.
- What's actually different about Cairn's memory system: why we decided on three layers after several revisions, how we put the focus on "context," and a few engineering pitfalls we hit while handling context.
- How memory and knowledge are actually related, and where "knowledge graph theory" gets stuck: remembering everything isn't the same as having knowledge. As soon as people talk about structure they think of knowledge graphs, yet these often stall when you put them into real work context. This one really deserves its own essay.

If you're also working on multi-agent collaboration or organizational memory, or there's one of these you'd especially like to see first, leave a comment and let me know. Writing these human-made essays is really exhausting haha, but I still hope everyone gets something out of reading the whole series. I'll try not to drag it out too long this time, and will keep serving up these notes as I build 🙌

## References

References checked November 24, 2026; the update on Cairn's implementation is as of December 24, 2026. The delivery date change in this essay is a hypothetical case, and the processes and acceptance methods are design suggestions.

1. Yang, J., et al. (2026). [GroupMemBench: Benchmarking LLM Agent Memory in Multi-Party Conversations](https://arxiv.org/abs/2605.14498). First version published May 14, 2026.
2. Rezazadeh, A., et al. (2025). [Collaborative Memory: Multi-User Memory Sharing in LLM Agents with Dynamic Access Control](https://arxiv.org/abs/2505.18279). Published May 23, 2025.
3. Anthropic (2026). [The components of agent memory](https://www.anthropic.com/research/components-of-agent-memory). Published November 6, 2026; for the shared contract page case, see Figure 14.
4. Wang, Y., et al. (2026). [Who Remembers What? Multi-Granularity Memory Extraction for Multi-User, Multi-Agent Interaction](https://arxiv.org/abs/2611.10439). Published November 7, 2026; introduces MixUA and its limitations.
