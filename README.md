# [Product Name] TODO

> A simple, official way for a growing braiding business to take appointments, with a look that stands out.

**Partner:** An independent hairstylist and braider · **Partner's role:** Owner
**Team:** Jhonny Reyes · **Course:** CMP 464/343 Product 2 · **Last updated:** December 15, 2026
**Live demo:** TODO

---

## 1. About the Partner

*What do they do, who are their customers, and what are they trying to grow or improve?*

My partner is a hairstylist and braider who runs her own business. She is starting to grow it. She wants an official way for her clients to make appointments, and something that stands out. TODO: who her clients are, and what "stands out" means to her.

---

## 2. Discovery Log

*One entry per conversation. Use the notes template from the Discovery Guide.*

### Conversation #1 · [date] TODO · [in person / phone] TODO · with owner
- **Their goals:** Grow the business, have an official way for clients to book, and stand out. TODO: add detail
- **How the work happens today:** TODO
- **Pain points** (how often · what it costs): TODO
- **Tools they use now:** TODO
- **What they've tried / wish existed:** She wishes there were an official way for clients to make appointments. TODO: what she has tried
- **Best quote:** "..." TODO

### Conversation #2 · [date] TODO · …

---

## 3. Workflow Map (today)

*Show how the work happens now, step by step. Mark 🔴 slow · 🔁 repetitive · ❌ error-prone · 🕳️ falls through the cracks. Use a Mermaid diagram or a photo.*

```mermaid
flowchart TD
  A["TODO: Step 1"] --> B["Step 2 🔁"] --> C["Step 3 ❌"]
```

---

## 4. Problem Statement

> **When** TODO [a specific moment that keeps happening],
> **my partner struggles to** [what goes wrong],
> **which costs them** [time / money / stress, with numbers from discovery].
> **This happens because** [root cause].
> **Right now they** [current workaround], **but** [why it falls short].

**They'll know this is solved when:** [something your partner could observe changing] TODO

*Check: written about your partner, not you. Facts come from your discovery notes. No solution words (app, website, platform, dashboard, AI, automate…).*

---

## 5. Existing vs Desired Solutions

| Area | Today (existing) | Desired | Gap |
|---|---|---|---|
| Booking | TODO | An official way for clients to make appointments | TODO |
| Standing out | TODO | TODO | TODO |

**Solution type:** Custom app. *Why does this fit your partner?* TODO

---

## 6. Features & Benefits

| Feature (what it does) | Benefit for the partner | MVP or Later? |
|---|---|---|
| Clients pick a style, size, length, date and time, and send a request | TODO | MVP |
| The owner signs in and approves or declines each request | TODO | MVP |
| TODO | TODO | Later |

**MVP (2–3 features):**
- A booking page where clients choose a style, size, length, date and time, and send a request
- A private page where the owner approves or declines each request

**Later:**
- TODO

**Not doing:**
- Online payments or deposits
- Client accounts
- A full calendar system

---

## 7. Tech Stack & Architecture

### Surface
- **Surface:** Web
- **Why:** Clients open a link on their phone and book, with nothing to install. TODO: confirm how her clients reach her today.

### Stack
| Piece | Choice | Why |
|---|---|---|
| Front end / interface | Next.js and React (TypeScript) | Works from any link, and we control the whole look |
| Back end / automation logic | Next.js Server Actions | The form calls a server function directly, so there is no separate API to build |
| Data | A JSON file for now. Planned: Supabase | The file let us build and test the flow first. A hosted site needs a real database |
| Outside services / APIs | None yet | TODO: how she wants to hear about new requests |
| Hosting / where it runs | Runs locally for now. Planned: Vercel | Made for Next.js, with a free live link |

### Architecture
```mermaid
flowchart LR
  T["Client sends the booking form"] --> L["Logic: Server Action checks every field"] --> D[("Data: bookings, in a JSON file for now")]
  D --> O["Owner page, password required"]
  O -->|"Action: approve or decline"| D
```

---

## 8. Solution Brief (for your partner)

*One page, written in **plain language**: no tech jargon. You should be able to hand this to your partner.*

**The problem we heard:** [1–2 sentences, in their words] TODO

**What we're building:** [1–2 sentences] TODO

**How it will help:** [time saved, money saved, fewer mistakes] TODO

**What you'll need to do:** [e.g. "fill out a form when a customer books" / "nothing, it runs automatically"] TODO

**What it won't do (yet):** [scope limits] TODO

---

## 9. Demo

*Screenshots, a GIF, a video (under 2 min), or a live link. For automations, show the whole flow from trigger to result.*

TODO: add a screenshot, video or live link

---

## 10. Partner Feedback

**Date and format:** [in person / video call] TODO

- "Quote 1" TODO
- "Quote 2" TODO

**What worked:** TODO
**What didn't / was confusing:** TODO
**What they'd want next:** TODO

---

## 11. Team *(pairs only)*

| Teammate | What I did (discovery, features, files) |
|---|---|
| Jhonny Reyes | TODO |

---

## 12. What We Learned

*What you didn't know at first, how you figured it out (which tools, tutorials and AI), where the AI got it wrong, and what you'd do differently.*

TODO
