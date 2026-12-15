<!--
  DRAFT. Every "TODO" needs a real answer from the partner or from you.
  Search for TODO before submitting: none should be left.
  Privacy: no client names, contact info, prices or revenue.
  Keep the nickname below until the partner says her business name can be public.
-->

# TODO: Product Name

> A simple, official way for a growing braiding business to take appointments, with a look that stands out.

**Partner:** An independent hairstylist and braider · **Partner's role:** Owner
**Team:** Jhonny Reyes · **Course:** CMP 464/343 Product 2 · **Last updated:** December 15, 2026
**Live demo:** TODO

---

## 1. About the Partner

My partner is a hairstylist and braider who runs her own business. She is starting to grow it.

- **Her clients:** TODO
- **What she wants to grow or improve:** She wants an official way for clients to make appointments, and something that makes her business stand out. TODO: what "stand out" means to her, in her words.

---

## 2. Discovery Log

### Conversation #1 · TODO date · TODO in person / phone · with the owner

- **Her goals:** Grow the business, have an official way for clients to book, and stand out. TODO: add detail
- **How the work happens today:** TODO
- **Pain points** (how often · what it costs): TODO
- **Tools she uses now:** TODO
- **What she's tried / wishes existed:** An official way for clients to make appointments. TODO: what she has tried
- **Best quote:** TODO

### Conversation #2 (feedback on the MVP) · TODO date · TODO in person / video call · with the owner

TODO: short summary here, with the details in section 10.

---

## 3. Workflow Map (today)

*How a client books an appointment now, from first message to sitting in the chair.*

🔴 slow · 🔁 repetitive · ❌ error-prone · 🕳️ falls through the cracks

TODO: draw this as a Mermaid flowchart from her walkthrough of the last booking.

---

## 4. Problem Statement

> **When** TODO,
> **my partner struggles to** TODO,
> **which costs her** TODO (with numbers).
> **This happens because** TODO.
> **Right now she** TODO, **but** TODO.

**She'll know this is solved when:** TODO (something she could see change)

---

## 5. Existing vs Desired Solutions

| Area | Today (existing) | Desired | Gap |
|---|---|---|---|
| Booking | TODO | An official way for clients to make appointments | TODO |
| Standing out | TODO | TODO | TODO |

**Solution type:** Custom web app. TODO: why this fits her, using facts from discovery.

---

## 6. Features & Benefits

| Feature (what it does) | Benefit for the partner | MVP or Later? |
|---|---|---|
| Clients pick a style, size, length and time, and send a request | TODO | MVP |
| The owner signs in and approves or declines each request | TODO | MVP |
| TODO: the one thing that stands out | TODO | TODO |
| TODO | TODO | TODO |

**MVP (2–3 features):**
- A booking page where clients choose a style, size, length, date and time, and send a request.
- A private page where the owner approves or declines each request.

**Later:**
- TODO

**Not doing:**
- Online payments or deposits.
- Client accounts.
- A full calendar system.

---

## 7. Tech Stack & Architecture

### Surface
- **Surface:** Web
- **Why:** Clients open a link on their phone and book, with nothing to install. TODO: confirm how her clients reach her today.

### Stack
| Piece | Choice | Why |
|---|---|---|
| Front end / interface | Next.js and React (TypeScript) | Works from any link, and the look is fully ours |
| Back end / automation logic | Next.js Server Actions | The form calls a server function directly, so there is no separate API to build |
| Data | A JSON file for now. Planned: Supabase | The file let us build and test the flow first. A hosted site needs a real database |
| Outside services / APIs | None yet | TODO: how she wants to hear about new requests |
| Hosting / where it runs | Runs locally for now. Planned: Vercel | Made for Next.js, with a free live link |

### Architecture

```mermaid
flowchart LR
    C["Client"] -->|sends booking form| A["Server Action<br/>checks every field"]
    A -->|saves as pending| D[("Bookings<br/>JSON file for now")]
    D --> O["Owner page<br/>password required"]
    O -->|approve or decline| D
```

### Where things are

| File | What it does |
|---|---|
| `booking-app/app/booking-form.tsx` | The form clients fill in |
| `booking-app/app/actions.ts` | Server functions the forms call |
| `booking-app/app/owner/page.tsx` | The owner's list of requests |
| `booking-app/lib/validate-booking.ts` | The rules a request must pass |
| `booking-app/lib/bookings.ts` | Saves and loads bookings |
| `booking-app/lib/owner-session.ts` | The owner's sign-in |
| `booking-app/lib/options.ts` | Business name, styles, sizes and lengths |

### Run it locally

Requires Node.js 20.9 or newer.

1. `cd booking-app`
2. `npm install`
3. `cp .env.example .env.local`, then set your own `OWNER_PASSWORD` in `.env.local`
4. `npm run dev`
5. Open `http://localhost:3000` to book, and `http://localhost:3000/owner` to approve

---

## 8. Solution Brief (for my partner)

**The problem we heard:** TODO

**What we're building:** TODO

**How it will help:** TODO

**What you'll need to do:** TODO

**What it won't do (yet):** TODO

---

## 9. Demo

TODO: live link, or a video under 2 minutes, plus a screenshot.

---

## 10. Partner Feedback

**Date and format:** TODO

- TODO: direct quote 1
- TODO: direct quote 2

**What worked:** TODO
**What didn't / was confusing:** TODO
**What she'd want next:** TODO

---

## 11. What We Learned

TODO: what you didn't know at first, how you figured it out, where the AI got it wrong, and what you'd do differently.
