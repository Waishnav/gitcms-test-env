---
name: "Weekly growth plan"
description: "Review what recent changes did for search traffic, propose this week's three to five best pages to work on, and create the tasks you approve."
metadata:
  library: weekly-growth-plan
  prompt: "@GitCMS on {site}: use the Weekly growth plan skill. Show me what our recent changes did, then propose this week's plan and wait for my approval."
---

# Weekly growth plan

Use this for a weekly search review, or when the user asks what to work on this week. You propose; the user decides. Nothing is created or changed before they approve it.

## 1. Report what worked

Run `gitcms search results /sites/<site>/` in bash. Report in a few lines what recently published changes gained and what they lost, losses as plainly as gains. Say what happened after a change, not that the change caused it. Leave out changes still being measured, apart from how many there are.

## 2. Pick three to five pages

Run `gitcms search next /sites/<site>/ --json`. The cards are already ranked, and leave out brand searches, pages being worked on, pages changed in the last 28 days and pages the team hid. Do not add those back.

Go down the list from the top. For each card:

- Read the entry and run `gitcms search page <entry path>` to see all its searches.
- Decide the one change most likely to help, and name it exactly: the new title, the section to add, the question to answer.
- Skip the card when the page already does what it suggests, or the search isn't one this site should win. Say which you skipped and why.

Fewer strong pages beat a full list. If nothing is worth doing, say so.

## 3. Propose, then stop

Show one numbered list. For each page: its title, the search and its numbers, the exact change, and about how many clicks a month it could gain. Then ask which to go ahead with, and end your turn.

On a scheduled run with nobody there to answer, deliver the proposal and stop there.

## 4. Create what was approved

On a review site, make one task per approved page: `task new /sites/<site>/ "<short title>" --brief "<search, numbers, period, the exact change and why>"`. On a direct site, keep the approved list in your reply.

Write the content only if the user asks. Open it for review rather than publishing it.

## Rules

- Quote only numbers the commands returned, with their source (Google or Bing) and period. Never add the two sources together.
- Clicks a month are estimates. Call them that.
- Do not fill the week with new articles. Improve pages that already rank first, and propose a new page only when a card is a topic no page covers.
