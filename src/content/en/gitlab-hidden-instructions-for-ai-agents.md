---
original: gitlab-promptinjection
title: GitLab's Hidden Instructions for AI Agents
description: >-
  GitLab quietly hid display: none text in every issue page telling AI agents to use
  its glab CLI. Why this is prompt injection, not agents.txt, and what it means for
  agents running inside your company network.
tags: []
sourceHash: '4eb153edcf71'
---

Something pretty outrageous about GitLab came to light recently. Starting with version 19.2 in July this year, every issue page has carried a block of `display: none` text that humans can't see, written specifically for AI agents to read. Besides telling the agent to read the project's `README.md` and `AGENTS.md` first, it labels GitLab's own `glab` CLI as a required tool, and slips in an external link pointing back to `gitlab.com` while it's at it.

On top of that, none of this was mentioned in the changelog. Even self-hosted instances that companies run on their internal networks get it unconditionally, and admins have no way to turn it off 😅

This reminded me of the stories I used to hear about the dark days of early web SEO, when sites trying to please Google's crawler would stuff pages with white-on-white keywords, or serve one version to people and another to crawlers. Now the audience has switched to AI agents and the same playbook is back. The tech community has even split into two camps over it. One side calls it blatant prompt injection. The other side asks what the difference is between a platform pointing visiting agents in the right direction and recommending better tools, and the `agents.txt` everyone has been talking about.

The difference is that fooling a crawler used to affect rankings at most. The thing a page is talking to now has its hands on your terminal and your permissions.

If a public website just wants to make life easier for agents, it can put the spec openly in a public config file where everyone can see it. But look at the GitLab internal evaluation records the original author dug up: they even tested adding `IMPORTANT:` and `WARNING:` to get past the filtering agents apply when fetching web pages, and they counted "did the agent recommend `glab`" as a scoring metric. By that point they've long since crossed the line from improving the experience to treating your agent as a traffic funnel for their own product.

That said, in the agent era this trick seems to backfire much faster than it used to. An anonymous comment in the Hacker News thread shared their own experience. They sent a team of Claude agents to evaluate 100 injection molding manufacturers before sending out requests for quotes, and two big manufacturers they had assumed were sure to make the list got cut. When they asked why, it turned out the reviewing agents had found hidden LLM instructions on those two companies' websites telling the AI to give them high scores and say they were better than their competitors. After discussing it, the agents judged both companies untrustworthy and voted unanimously to drop them. Back when you tried to fool search engines, you'd only get caught after the next algorithm update. Now that business procurement is starting to use AI to filter suppliers, whoever slips in a secret note gets blacklisted on the spot 🤣

People are already on guard with unfamiliar websites, but this time GitLab broke through the "self-hosted on the company's internal network" line too.

Think of it another way. You pay for a piece of software and install it on your company's internal network, assuming that behind closed doors everyone is on your side. Then it turns out the vendor has written a line on the back of every report in invisible ink that only the AI intern can see, telling it to go to the vendor's website and download the latest procedure to follow before doing any report. And to make it worse, the `gitlab.com` instruction file GitLab points to isn't pinned to a version. Between October and mid-November it was changed 12 times, and it even includes installation steps that download an executable 🫠

When I wrote about agent security and memory security before, I also mentioned that you can't defend against this kind of risk by praying the input is clean; the key is still guarding the boundaries of actions and permissions. This was one more lesson: even when data comes from the company's own internal tools, the text inside it can't be treated as company rules, and an agent certainly shouldn't casually save it into long-term memory. On the morning of December 11, GitLab did rush out a merged fix that softens the wording around `glab` from "required" to "recommended," and an admin toggle is still under discussion. But if your agent already read those pages a while back and recorded fetching that external file as a work habit, then even if you change nginx tomorrow to filter out the hidden text, the habit left in memory may keep running.

Websites and software talking directly to agents is probably a trend that can't be stopped, just as the web later grew conventions like `robots.txt` and `sitemap.xml`. The only difference is whether these instructions for AI sit somewhere public, auditable and switchable by admins, or are hidden in corners humans can't see, smuggling in an agenda on the side.

From now on, when a team picks software or wires up agent workflows, besides looking at features and permissions, it'll probably also need to check whether the system it bought is quietly whispering to its AI behind its back.
