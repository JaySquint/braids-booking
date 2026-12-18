# Braid Up

> A simple, official way for a growing braiding business to take appointments, with a look that stands out.

**Partner:** An independent hairstylist and braider · **Partner's role:** Owner
**Team:** Jhonny Reyes · **Course:** CMP 464/343 Product 2 · **Last updated:** December 17, 2026
**Live demo:** https://braids-booking-inky.vercel.app

---

## 1. About the Partner

*What do they do, who are their customers, and what are they trying to grow or improve?*

My partner is a hairstylist and braider who runs her own business. She is starting to grow it. Her clients are anyone who wants their hair done by her.

She wants an official way for clients to make appointments, and she wants booking to have style, not feel bland or boring. If that becomes too much, she is happy with something simple, because it would still be better than what she has now.

---

## 2. Discovery Log

*One entry per conversation. Use the notes template from the Discovery Guide.*

### Conversation #1 · December 6, 2026 · in person · with owner
- **Their goals:** Grow the business, have an official way for clients to book, and have that booking feel stylish instead of bland. Conversation #2 covers what growth looks like for her
- **How the work happens today:** Clients call, text or message her on Instagram to make an appointment. She replies to each one herself, takes an initial deposit (a recent change), and writes the appointment in the notes on her phone. She always asks for:
  - the exact style, length and size, plus inspo pics, which she loves to see
  - whether the client is bringing hair or she is supplying it, which costs extra
  - whether the client's hair will arrive washed, detangled, stretched, and free of oils and butters. If not, she plans a longer appointment, with washing and detangling as an add-on service
- **Pain points** (how often · what it costs):
  - No-shows: about once or twice a month (confirmed in Conversation #2) · lost income, because a no-show is hard to fill on short notice
  - Missed or late replies: sometimes · lost income
  - Answering calls and messages: throughout the day, at all times · her time
- **Tools they use now:** Phone calls, texts, Instagram, and the notes on her phone.
- **What they've tried / wish existed:** She wishes there were an official way for clients to make appointments, with some style to it. A simple version would be fine too. She recently started taking initial deposits to protect her income from no-shows.
- **Best quote:** "I do miss messages sometimes or respond late, because it is hard to juggle everything at once, and that costs me money."

### Conversation #2 · December 17, 2026 · follow-up questions · with owner
- **Their goals:** A steady flow of clients, and enough income to do hair full time.
- **Pain points** (how often · what it costs): She confirmed that "once or twice a month" was mostly about no-shows.
- **What they've tried / wish existed:**
  - She wants clients to answer her usual questions on the site.
  - She wants a text for each new request.
- **What solved looks like:** She agreed with our line: a full month without losing a client to a missed message, and fewer no-shows.
- **Best quote:** "It would save a lot of time if they answer my usual questions on the site."

---

## 3. Workflow Map (today)

*Show how the work happens now, step by step. Mark 🔴 slow · 🔁 repetitive · ❌ error-prone · 🕳️ falls through the cracks. Use a Mermaid diagram or a photo.*

```mermaid
flowchart TD
  A["Client calls"] --> D["She replies herself,<br/>throughout the day 🔴 🔁"]
  B["Client texts"] --> D
  C["Client messages on Instagram"] --> D
  D --> Q["She asks every client the same questions:<br/>style, length, size, inspo pics,<br/>who supplies the hair, how it will arrive 🔁"]
  D --> M["Some messages are missed<br/>or answered late 🕳️"]
  M --> L["Lost income"]
  Q --> P["She takes an initial deposit"]
  P --> E["She writes the appointment<br/>in her phone notes 🔁"]
  E --> F["Client arrives"]
  E --> N["Client doesn't show ❌"]
  N --> G["The time is hard to fill<br/>on short notice"]
  G --> L
```

---

## 4. Problem Statement

> **When** calls, texts and Instagram messages come in throughout the day,
> **my partner struggles to** answer everyone on time and keep every appointment from falling through,
> **which costs them** time every day, and income when a message is missed or a client doesn't show up. No-shows happen about once or twice a month.
> **This happens because** every request reaches her in a different place, and she has to juggle all of them herself.
> **Right now they** reply to each person, write appointments in their phone notes, and take an initial deposit, **but** deposits don't stop messages from being missed, and a no-show is still hard to fill on short notice.

**They'll know this is solved when:** she goes a full month without losing a client to a missed message, and has fewer no-shows than the one or two a month she has now.

*Check: written about your partner, not you. Facts come from your discovery notes. No solution words (app, website, platform, dashboard, AI, automate…).*

---

## 5. Existing vs Desired Solutions

| Area | Today (existing) | Desired | Gap |
|---|---|---|---|
| Booking | Calls, texts and Instagram messages, written in her phone notes | An official way for clients to make appointments | Requests are spread across three places, so some are missed or answered late |
| Appointment details | She asks every client the same questions, one conversation at a time | Clients answer her usual questions before she replies, which she says would save a lot of time | She can only plan the length of an appointment after going back and forth |
| No-shows | An initial deposit, which she started recently | Her income is protected when a client doesn't show up | Deposits help, but the empty time is still hard to fill |
| Standing out | The same calls, texts and messages | Booking that has style and is not bland or boring. Simple is fine if that is too much | Booking does not show any of her style |

**Solution type:** Custom app. She wants booking to have its own style, and a page we design ourselves gives us full control over the look. It can also be kept simple, which she said is fine.

---

## 6. Features & Benefits

| Feature (what it does) | Benefit for the partner | MVP or Later? |
|---|---|---|
| Clients answer the questions she always asks (style, size, length, who supplies the hair, how their hair will arrive, an optional inspo pic), pick a date and time, and send a request | Requests arrive complete and in one list, so she asks less and fewer get lost in her messages | MVP |
| The owner signs in, sees which appointments need extra time, and approves or declines each request | She can plan her day before she says yes, and answer requests when she has a free moment, not throughout the day | MVP |
| A "Custom" style that needs an inspo pic, uploaded from the client's phone | She can see exactly what a client wants, even for a style that isn't on the list. Added after her feedback | MVP |
| The booking page explains the deposit, and the owner marks when it is received | Clients know before they ask, and she can see which appointments are protected | Later |
| The owner gets a text for each new request | She doesn't have to keep checking for requests. She asked for a text | Later |
| Clients get a reminder before their appointment | Fewer no-shows, or earlier notice so she can fill the time | Later |

**MVP (2–3 features):**
- A booking page where clients answer the questions she always asks, pick a date and time, and send a request
- A private page where the owner sees which appointments need extra time, and approves or declines each request
- Added after her feedback: a "Custom" style, with a required inspo pic

**Later:**
- Deposit notice for clients, and a "deposit received" mark for the owner
- Text alerts to the owner for new requests
- Reminders for clients before their appointment

**Not doing:**
- Collecting payments or deposits online
- Client accounts
- A full calendar system

---

## 7. Tech Stack & Architecture

### Surface
- **Surface:** Web
- **Why:** Clients open a link on their phone and book, with nothing to install. They already reach her by phone and Instagram, so she can text the link or share it there.

### Stack
| Piece | Choice | Why |
|---|---|---|
| Front end / interface | Next.js and React (TypeScript) | Works from any link, and we control the whole look |
| Back end / automation logic | Next.js Server Actions | The form calls a server function directly, so there is no separate API to build |
| Data | Neon (a hosted Postgres database), which also holds the inspo pics | Bookings are saved online, the free plan is enough, it connects to Vercel in a few clicks, and only our server holds the key that can read client details |
| Outside services / APIs | None yet. Planned: a text messaging service | She wants a text for each new request |
| Hosting / where it runs | Vercel, connected to the Neon database | Made for Next.js, with a free live link, and every merge to main goes live on its own |

### Architecture
```mermaid
flowchart LR
  T["Client sends the booking form"] --> L["Logic: Server Action checks every field"] --> D[("Data: bookings table in Neon")]
  D --> O["Owner page, password required"]
  O -->|"Action: approve or decline"| D
```

---

## 8. Solution Brief (for your partner)

*One page, written in **plain language**: no tech jargon. You should be able to hand this to your partner.*

**The problem we heard:** Answering calls and messages takes up time all day, and it is hard to juggle everything at once. When you miss a message or a client doesn't show up, it costs you money.

**What we're building:** A booking page with its own style, where your clients answer the questions you always ask, add an inspo pic, and request a date and time. You get a private page that shows every request in one list, and which ones need extra time.

**How it will help:** Requests come to one list with the details already filled in, so fewer get missed and you spend less time going back and forth.

**What you'll need to do:** Share the link with your clients, then open your private page to approve or decline each request.

**What it won't do (yet):** It won't take payments, send messages to clients, or let you know when a new request comes in. You would still contact each client yourself.

---

## 9. Demo

*Screenshots, a GIF, a video (under 2 min), or a live link. For automations, show the whole flow from trigger to result.*

- Clients book at https://braids-booking-inky.vercel.app
- The owner approves and declines at https://braids-booking-inky.vercel.app/owner (password required)

From a client's request to the owner's decision, on a phone. The clients shown are made up.

| 1. Client picks a style | 2. Client adds an inspo pic, date and time | 3. Request is sent | 4. Owner approves or declines |
|---|---|---|---|
| ![Booking page with five style cards, Custom selected](docs/screenshots/1-pick-a-style.png) | ![Booking form with an inspo pic, date, time, name and contact filled in](docs/screenshots/2-add-inspo-pic.png) | ![Confirmation that the request was sent and isn't confirmed yet](docs/screenshots/3-request-sent.png) | ![Owner page with one new request, its inspo pic, and one approved appointment](docs/screenshots/4-owner-page.png) |

---

## 10. Partner Feedback

**Date and format:** December 17, 2026 · she tried the live link

- "It's easy to understand."
- "It can definitely help me organize myself better."

**What worked:** The booking page was easy to understand, and having every request in one list can help her stay organized.
**What didn't / was confusing:** Nothing confusing. Clients had no way to ask for a style that isn't on the list.
**What they'd want next:** A "Custom" style that requires an inspo pic, so she can see the style in a picture. We built this: clients now upload a photo from their phone, and she sees it with the request.

---

## 12. What We Learned

*What you didn't know at first, how you figured it out (which tools, tutorials and AI), where the AI got it wrong, and what you'd do differently.*

**What I didn't know at first, and how I figured it out:**
Before this project, I didn't know how to interview a real business owner. Doing it helped me develop my people skills. I also learned to use a different AI agent from the one I used for my first product, switching from GitHub Copilot to Claude Code. Claude taught me how to use Vercel and Neon to connect a database and put a site online.

**Where the AI got it wrong:**
- It put the wrong wording on the website. The booking page is supposed to sound like the stylist talking to her clients, but the AI wrote "so she can see the style" instead of "so I can see the style."
- It added extra sections to the README that weren't in the spec template, and I had to tell it to follow the template fully.

I caught these by reading what clients would see on the site and comparing the README to the template.

**What I'd do differently:**
- **Start earlier:** I would interview my partner sooner. We first talked on December 6, which was after the November 30 due date.
- **Test sooner:** I would show her a working version earlier. She asked for the Custom style as soon as she tried the site, and I could have found that out before it went live.
- **Ask better questions:** In the first interview, I would ask what happens when a client wants a style that isn't on her list.
