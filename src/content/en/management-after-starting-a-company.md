---
original: 陳宗賢
title: Only After Starting a Company Did Management Start to Make Sense
description: >-
  Notes from a management class with Tsung-Hsien Chen: why the boss should be an integrator, why even a one-person
  company needs systems, and how running dozens of AI agents turns engineering problems into management ones.
tags: []
sourceHash: 'a8f0a532ef0c'
---

Last week I took a class with Tsung-Hsien Chen, and while the memory is still fresh I want to write down a few thoughts and share them. It's one of the few management classes I've taken, and I genuinely came away with a lot.

I never used to have much interest in business and management books. I'd flipped through a few, like *Zero to One*, *No Rules Rules*, and books on OKRs and OGSM. I understood every word, but nothing really resonated, and once I finished them I moved on. I first heard of Mr. Chen on a podcast and thought he seemed impressive, but I didn't follow him closely. It wasn't until last week, sitting in his classroom, that I really understood what makes him so good.

This past year I went out on my own to run a company, and I've been using AI agents heavily. Problems I'd never run into, or even thought about, kept popping up one after another. Strangely, that's what got me really interested in business management, and it happens to fill in the piece I was missing most.

![Photo from Tsung-Hsien Chen's management class](/content-images/%E5%AF%AB%E9%81%8E%E7%9A%84%E6%96%87%E7%AB%A0/%E6%B4%BB%E5%8B%95/images/%E9%99%B3%E5%AE%97%E8%B3%A2/image.webp)

## 1. Expertise makes you money, a team makes you big

Mr. Chen said something in class that I really liked: expertise can only make you money, but a team is what lets you grow big. I also wrote down a few other lines:

- Running a company is not the same as managing a company.
- It's not about working hard, it's about having the right method.
- The boss should be an integrator, not a specialist.
- Understanding what customers want matters more than being able to build it yourself.

Coming from a technical background, I've spent most of my time thinking about how to sharpen my skills, how to solve harder problems, and how to do things better. That mindset served me very well in my career. But after I started running a company, I slowly realized that the abilities a company needs are very different from what it takes to be an excellent professional.

This gets even more interesting in the AI era. AI lets people who already have expertise do much more. Work that once took several engineers can now be done by one person with a handful of agents. But when someone's professional abilities are multiplied several times over, do their abilities as a business operator grow too? And could it be that, because they can do more and more on their own, they get even more stuck in the role of the specialist?

When he talked about marketing, Mr. Chen also said he doesn't necessarily need to develop products himself, because understanding what customers need matters more than being able to build the thing. Marketing also shouldn't wait until the product is done to figure out how to sell it. It has to start from market research, segmentation, target customers and positioning, and then move step by step to product planning and development. That's worth repeating to yourself again and again as a founder from a technical background, especially now that AI has made development so cheap. We've built plenty of side projects ourselves, and now everyone in the scene is building all sorts of fun tools, only to find out afterward that everyone is reinventing the same wheel, and nobody stopped to ask what the thing is actually worth or who is going to use it 😅.

## 2. Even a one-person company should start building systems

This was the point in the class that excited me the most. Mr. Chen said a company should start putting formal processes in place once it passes five people, but even with just one person it should start adopting systems. From the very first day a company opens, it is already accumulating all kinds of company assets: customer data, operating history, financial data and knowledge.

He put special emphasis on KM (knowledge management) systems. Whether an employee joined early or late, they should be able to access the knowledge the company has built up over time. I found this fascinating, because we've spent the past six months researching AI Agent Memory, and lately I've been spending more and more time thinking about Company Brain. We've mostly approached it from the AI and technology side: how to get AI to understand a person's work context, a project's history, and the decisions an organization has made. Mr. Chen came at it from decades of experience running businesses, explaining why a company needs its own knowledge management system, and why that should start when the company is just one person. Two very different starting points, and they ended up at the same problem.

But honestly, when companies pushed KM or internal documentation in the past, most of it ended up as a graveyard of files nobody maintained. People are evaluated on output and results, and nobody gets a raise for keeping Confluence or Notion tidy. Writing docs sits outside the daily workflow, so over time the material gets staler and staler, nobody dares delete anything, and in the end asking a coworker is still the fastest way.

Then we got to the AI agent era, and people are just as lazy about maintaining docs, except now the problem is magnified many times over 😂. When people used to discuss whether a company needed formal processes and systems, headcount was usually the yardstick. In the AI era that standard may start to change. A one-person company might already have dozens of agents working together behind it. If those agents each handle different projects and tasks, and some agents even lead other agents through long-running work, does that organization really not need managing?

I once tallied up two weeks of my own AI usage. On average I had close to 9 agents working at the same time, and at the peak it was 33. Agents move so fast that without a good Company Brain or underlying infra to maintain the overall context and task goals, each one just keeps its head down and runs its own way, and things can get out of control to a shocking degree. What each agent is responsible for, how they work together, how to make sure they all have the latest information, how to know whether they've drifted from the original goal, and how to make the knowledge from each piece of work usable for the next task: I'd mostly treated these as engineering problems. After Mr. Chen's class, it suddenly struck me that a big part of them may have been management problems all along.

## 3. Worried about wasted effort? Your goals aren't clear

Mr. Chen spent a lot of class time on goals, annual business plans, budgeting, performance management and delegation. One line really stuck with me: "Worried about people working hard in the wrong direction? That means you haven't made your goals clear." He explained that a company should first plan its long-term vision and strategy, then break that down into an overall annual business goal, department goals, unit goals, and finally each person's work goals.

What's interesting is that goals are set top-down, but budgets are built bottom-up. Each department proposes a work plan and resource needs based on the goals it has to hit, and the company evaluates and allocates as a whole. Then review cycles at the yearly, monthly, weekly and daily levels keep checking the direction and progress of the business.

He also said that building formal processes is positively correlated with delegation. I used to think of processes mostly as rules for regulating how a group of people behaves, to keep an organization from losing control as it grows. After this class I started to see that building processes is also what lets the person running the company let go. Only when goals, responsibilities, resources and performance measures are all clear enough can a leader hand more things to other people instead of being personally involved in everything.

That brought me back to my own experience with AI agents. We can already have one agent lead other agents through long tasks that run for days, and we've built quite a few engineering verification mechanisms. But we still keep hitting a really frustrating situation: every subtask is done, every test even passes, and yet when you look back the whole result has drifted away from the main goal 🫠. Local success doesn't necessarily add up to overall success, and this problem of long tasks drifting off course is still very hard to deal with.

I've been writing a decision board for myself that records each decision and its context, to try to keep the direction from wandering, but some loss of control in the details still slips through. I'll share more about it another time. As execution capacity becomes more and more abundant, setting goals, breaking them down, allocating resources, delegating and measuring overall results become even more important, and these happen to be exactly the problems traditional management has been studying for a very long time.

## 4. In the AI era, maybe we need to learn management even more

What made me happiest about this class was seeing different fields think about similar problems. A lot of the walls I've been hitting lately turn out to have directions to explore in business management, and I'm really glad I met Mr. Chen and everyone at SLP at this moment. In class he also covered organizational development at companies of different sizes, decentralized management, business units, internal entrepreneurship programs, zero-based budgeting, how to build a learning culture in an organization, and more. Each of these topics deserves more time to study.

Of course, managing people and managing AI agents aren't exactly the same thing. People's motivations, career growth, values and how rewards get shared all bring their own complexity, and there's no way to copy traditional management methods straight over to AI. But I'm curious: as AI keeps changing how companies produce, letting one person orchestrate the kind of output that used to take a whole team, which parts of the management knowledge built up over the past few decades can be reinterpreted and put to use again?

I used to think management was something you only needed to learn seriously once your company reached a certain size and headcount. Now I think that in the AI era, even a one-person company may already need a fair amount of organizational design and management skill, because having only a few people doesn't mean the work that needs coordinating is only a few people's worth.

I've spent a lot of time learning how to make myself more capable, and how to use AI to amplify those capabilities. What I want to spend more time on next is learning how to organize those capabilities so they actually become a company that can keep growing. Those management books I never had much interest in are probably worth pulling back off the shelf 🙌 Any recommendations?
