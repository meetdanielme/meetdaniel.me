---
title: "Agentifying My Notion University Dashboard"
description: "How I've reworked my university dashboard in Notion around AI agents, automated Canvas and Google Drive workflows, study podcasts, and reading on my Kindle."
pubDate: 2026-12-27
heroImage: "/images/posts/2026/bis-notion-agentified-cover.webp"
tags:
  - "University"
  - "Productivity"
draft: false
---

When I started university last year, I went all-in on Notion as a central hub for everything from storing my lecture notes to managing group projects. Even though my system was quite complex (as you can see for yourself in [my post from March](/blog/my-university-dashboard-in-notion/)), it worked quite well for me, judging by my academic performance alone.

The problem was the amount of time I spent maintaining it. Before a lecture, I'd ask Notion AI to pre-fill my notes based on the slides provided by our lecturer. Afterwards, I'd have to make sure that the relevant reading materials and lecture transcripts were in the right place. As useful as all of that was when preparing for exams, I was spending a lot of time on the mechanics of maintaining my dashboard.

This became even more apparent when I started working part-time alongside my full-time degree this year. Between lectures, assignments, work, and marathon training, I had considerably less time to spare. So over the last couple of months, I've been gradually reworking my Notion setup around AI agents.

## From prompts to agents

At the beginning of my second year, I set up two fairly simple automations. One processed incoming notifications from Canvas (the centralised learning platform used by my university), saved them in Notion, and surfaced anything that required my attention in my [Things 3](/blog/eight-years-with-things-3/) inbox. The other had ChatGPT go through Canvas once a day looking for new materials, save them to Google Drive, and add them to Notion with relations set to the relevant modules, lectures, and assignments.

The two automations alone noticeably improved my ability to prioritise university-related tasks. I could stop treating every Canvas notification as something I needed to act on, while still having the information readily available in Notion if I needed to refer back to it.

This was about as much as I managed to automate during the semester. Then I started using ChatGPT Dots, quickly followed by Muse from Meta as they became available in the EU. Having an AI assistant that can work across my apps, my Mac and its own cloud computer feels like a fairly big change compared with using AI primarily through a chat window. Until then, I'd relied heavily on scheduled ChatGPT tasks that used virtual browser tabs, which ate through the usage limits of my 20€ subscription rather quickly. In my experience so far, my Dot, which I've named Doty, has been much less constrained for the sort of day-to-day tasks I give it.

For a while, I'd wanted to automate my university dashboard to a point where it could collect all of the context around my lectures, assignments, and other university-related commitments on its own. I wanted to be able to take notes by hand and stay engaged in lectures, rather than worry about whether I'd saved the latest version of a slide deck.

## Designing the new system

About a week ago, once I was done with my first semester exams, I had a vague idea of how I saw my system evolving, which was quite hard to put into a Notion database structure or even an AI prompt. Instead, I drew a diagram of the ideal system I had in mind, full of disconnected nodes, and explained it to Doty point by point.

After about 30 minutes of me rambling, Doty asked me a few follow-up questions and shared an implementation plan as an artefact in Notion. I use Notion as a [shared context layer](https://developers.notion.com/prompts/setup) for the different AI agents I interact with, so having the plan there also meant that the other agents could refer to the same decisions.

The plan was already *very* good. After leaving a few comments, I just told Doty to go ahead and implement it. It took about three hours, which was exactly how much time I spent having dinner with my friends. By the time I was back, the bulk of my new setup was in place. There was still quite a bit of testing and tweaking to do, but I no longer had to figure out how to implement every individual part of the system myself.

<figure>
  <img src="/images/posts/2026/bis-notion-erd-december.png" alt="An entity relationship diagram showing Modules linked to Timetable, Notes, Materials, Assignments, Faculty, Scholarships, Canvas Updates and Concepts">
  <figcaption>An updated entity relationship diagram of the databases powering my university dashboard.</figcaption>
</figure>

The structure of the dashboard itself [hasn't changed](https://meetdaniel.me/blog/my-university-dashboard-in-notion/) as much as you might expect. Modules are still at the centre of it, with relations to my timetable, assignments, and study materials. The biggest change since March is that I've separated my own notes from the timetable and expanded the Reading database into Materials, which now includes everything from lecture slides and reading materials to past exam papers. I've also added a Canvas Updates database and a Concepts database (more on the latter in a second).

Interestingly, I'd originally tried having separate Schedule and Notes databases before merging them, as I mentioned in my previous article. Separating them again now makes sense to me because the agents can look after all the information around a class, while the notes I take myself remain separate.

<figure>
  <img src="/images/posts/2026/bis-notion-dashboard-december.webp" alt="The current BIS at UCC dashboard in Notion showing my modules, notebooks and assignments">
  <figcaption>My updated Notion dashboard, ready for the second semester.</figcaption>
</figure>

The more important distinction is where different types of information live:

- **Notion** is where I keep the context: information about my modules, classes, materials, assessments, and the relations between them.
- **Google Drive** is where the original files live. I can get back to the actual slides or PDF rather than rely solely on an AI-generated summary.
- **Things** is where the tasks I actually need to do end up.
- **Calendar** is where I see when I have classes and other commitments.

Doty helps coordinate the apps, while Notion's custom agents look after much of the information in the dashboard itself.

## What my Notion agents actually do

I started out with two custom agents in Notion. I now have 12 across my whole workspace, eight of which help with university-related things. Rather than have one agent try to do everything, each one handles a fairly specific set of tasks.

- **Canvas Updates** logs and categorises new announcements and changes from Canvas.
- **Things Action Curator** identifies concrete commitments from the context already available to it in Notion and adds them to my Things inbox, without creating tasks for every piece of information.
- **UCC Materials Librarian** classifies newly imported materials, checks for duplicates, and makes sure they are linked to the right module and class.
- **UCC Assessment Maintainer** keeps the Assignments database up to date using the available assessment briefs and module information.
- **UCC Concepts Editor** maintains my reference wiki based on the materials we've covered.
- **UCC Module Steward**, **Faculty Steward**, and **Scholarship Steward** keep the corresponding databases up to date.

What makes the agents particularly useful for me is that the output of one becomes context for the others. If a lecturer uploads a new slide deck to Canvas and asks us to prepare something before our next tutorial, for example, the file can end up in Drive with its own entry in Notion, the announcement stays in Canvas Updates, and the preparation task can be added to Things. I don't need three separate copies of the announcement, or three reminders to do the same thing.

I also don't want agents to fill in information simply because there's an empty property in a database. If an assignment brief doesn't specify a deadline yet, I'd rather that property remain empty than have an AI invent a date for it. The original source is still there for me to check.

## Building a reference wiki for my degree

One thing I was missing in my previous setup was a good way to find information that goes beyond individual modules or lectures. We often cover the same concepts across multiple modules, but the way I organised my notes meant that I'd have to remember where we'd discussed them in the first place.

Over the Christmas break, I had Doty with help of Gemini Neon in [T3 Code](https://t3.codes) go through the materials from my first three semesters and build a Concepts database in Notion. It currently has 106 entries across 19 modules. Each page has a definition, relevant examples (and diagrams or code snippets where useful), and relations to the original materials, modules, and class sessions.

<figure>
  <img src="/images/posts/2026/bis-notion-concepts-wiki.webp" alt="Notion Concepts gallery displaying accounting, finance and management concepts with definitions and linked modules">
  <figcaption>The Concepts database, grouped by subject area rather than by individual university modules.</figcaption>
</figure>

Topics like database normalisation, for example, shouldn't have to live in a single lecture's page. The next time we return to the topic in another module, the same reference page can be extended with another example and linked to the new materials. I can also use those links to get back to the context in which we learnt something, which is much more useful than having a detached collection of AI-generated definitions. This idea originally came from [Andrej Karpathy's LLM Wiki concept](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f).

I use AI to help create study resources from this context, too. I have dedicated workflows for exam preparation pages based on past papers, flashcards in [StudyCards](https://www.google.com/url?sa=t&source=web&rct=j&opi=89978449&url=https://apps.apple.com/au/app/studycards/id1534325530&ved=2ahUKEwjczZ64hvSYAxW3SfEDHVUjNt4QFnoECBEQAQ&usg=AOvVaw0_pY14c-BGxkJfPg1OHC0V), and practice multiple-choice questions in my own vibe-coded app. The latter two are particularly useful because I can test whether I actually understand something rather than just read another summary of it.

## A podcast briefing and readings on my Kindle

My revised setup goes well beyond Notion. One thing I'm quite excited about trying next semester is a podcast called *Teaching Day Brief*. On teaching days, Doty is set up to look at the classes I have coming up, find the relevant materials, and use [NotebookLM](https://notebooklm.google.com/) to generate a short audio overview. Rather than having to open NotebookLM every morning, the audio files are hosted privately and made available via an RSS feed that I follow in Apple Podcasts across my devices. I use Tailscale to keep the feed accessible to me without publishing it on a public podcast directory.

<figure>
  <img src="/images/posts/2026/bis-teaching-day-brief.webp" alt="The private Teaching Day Brief show in the Apple Podcasts app, with two pilot episodes on economics">
  <figcaption>Two test episodes of my private Teaching Day Brief podcast in Apple Podcasts.</figcaption>
</figure>

The idea is to spend a few minutes getting familiar with what we're about to cover on my way to campus. The episodes should be short enough that I can listen on a walk, with links to related materials and concepts if I want to explore them later.

Similarly, I've set up a workflow for converting suitable longer reading materials into EPUB files and sending them to my Kindle. PDFs still make sense when the original layout matters, such as a set of lecture slides, but for longer, text-heavy readings I'd much rather read on my Kindle than on my Mac or iPad.

<figure>
  <img src="/images/posts/2026/bis-kindle-price-signals.webp" alt="The Kindle app for Mac in its page navigation view, displaying a test economics EPUB with a table and a diagram">
  <figcaption>A test EPUB sent to my Kindle library, shown here in the Kindle app on my Mac.</figcaption>
</figure>

## Leaving more room for actual learning

Something that might seem quite counterintuitive about automating this much of my Notion setup is that one of the main things I wanted to achieve was spending *less* time with it.

I now have a separate set of notebooks in Notion for my modules. I've also set up a notebook in Goodnotes for each of my upcoming modules, with covers matching the same subject colours I use in Notion.

One thing I particularly like about this setup is that the Canvas material intake workflow also handles lecture slides for Goodnotes. As Doty picks up a new PDF slide deck, it saves the original to Google Drive, links it to the relevant lecture in Notion, and is set up to append the slides to the right module's notebook in Goodnotes. I've already tested importing a 25-page slide deck without overwriting any of the existing pages.

<figure>
  <img src="/images/posts/2026/bis-goodnotes-notebooks.webp" alt="Six of my colour-coded university module notebooks in the Goodnotes document library">
  <figcaption>Some of my module notebooks in Goodnotes, ready for lecture slides and handwritten notes.</figcaption>
</figure>

Rather than downloading and importing PDFs before every lecture, I want to be able to open the corresponding notebook on my iPad and annotate the slides directly with my Apple Pencil. The timetable and Materials database can retain the factual context around a session, while my own notes can be much more selective. There's a difference between having a record of what was covered in a lecture and understanding what I actually learnt from it. I don't want AI to decide the latter for me.

I've talked about this more generally in [Reclaiming my attention](/blog/reclaiming-my-attention/). Having access to so much information can be quite overwhelming, and for me, maintaining an elaborate productivity system can easily become yet another distraction. If everything around my lectures is being collected and categorised in the background, I can spend that time taking handwritten notes (which works much better for my brain), asking questions, or going over a concept I didn't quite understand.

I'm writing this during the Christmas break, so the real test of the revised setup will be next semester. I want to see how reliably the agents deal with the inevitable changes to our timetable and assessments, and whether I actually use the podcast and Kindle workflows. I don't expect the system to be maintenance-free, especially since I'm relying on quite a few different tools that are constantly changing.

But if I can go to a lecture without having to worry about the state of my Notion dashboard, I think it will have been worth it.
