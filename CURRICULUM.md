# Hypermedia Curriculum

Learning the hypermedia approach to web development — HATEOAS, htmx, and
server-rendered HTML over the wire — by building a small contact/inventory
manager in Node.js + Express + EJS + htmx.

You already know full-stack dev and SPA architecture (React/Vue). This
curriculum skips HTML/CSS/JS fundamentals and goes straight at the mental
model shift and the htmx mechanics that implement it.

**Stack:** Express, EJS, htmx (via CDN), in-memory data store (no DB, no
build step — deliberately minimal so nothing distracts from the hypermedia
concepts themselves).

Track completion in [`PROGRESS.md`](./PROGRESS.md).

---

## Module 0 — Hypermedia Mental Model & Setup

**Objective:** Understand what "hypermedia as the engine of application
state" (HATEOAS) actually means, and how it differs from the JSON-API +
SPA architecture you already know — the server owns UI state and sends
HTML, not data-plus-client-side-rendering-logic.

**Concepts:** REST as Roy Fielding's dissertation actually described it
vs. what "REST API" came to mean in practice; where application logic
lives in each architecture; why htmx exists (extending HTML's hypermedia
controls — links and forms — to more elements/verbs/events).

**Reference:** htmx.org docs — "Introduction" and "Motivation" sections.

**Milestone:** Express + EJS app skeleton, server-rendered static contact
list at `GET /contacts`. No JS yet — this is the "plain HTML" baseline
every later module enhances.

## Module 1 — htmx Fundamentals

**Objective:** Make the first element of the page interactive without a
full page reload, and understand what htmx actually does under the hood
(intercepts an event, fires a request, swaps HTML into the DOM).

**Concepts:** `hx-get` / `hx-post` / `hx-put` / `hx-delete`, `hx-target`,
`hx-swap` (`innerHTML`, `outerHTML`, `beforeend`, etc.), returning HTML
*fragments* from the server instead of full pages/JSON.

**Reference:** htmx.org docs — "AJAX" section; `hx-swap` attribute
reference.

**Milestone:** Add a contact via a form that POSTs with htmx and swaps
the new row into the table; delete a contact via `hx-delete` that removes
its row — no page reload for either.

## Module 2 — Triggers & Fragment Design

**Objective:** Move beyond click/submit to arbitrary DOM events, and
learn to design views so the server can render the *same* piece of UI
either standalone or embedded in a full page.

**Concepts:** `hx-trigger` modifiers (`keyup`, `changed`, `delay:300ms`,
`revealed`), debouncing input, partial-template design (a route that
renders just the `<tbody>` rows vs. the full page).

**Reference:** htmx.org docs — "Triggering Requests" section; the
"Active Search" example.

**Milestone:** A live search box that filters the contact list as you
type, hitting the server on a debounced `keyup` and swapping in just the
filtered rows.

## Module 3 — Out-of-Band Swaps

**Objective:** Update more than one unrelated region of the page from a
single server response — something a naive `hx-swap` on one target can't
do.

**Concepts:** `hx-swap-oob`, response HTML containing multiple
independently-targeted fragments, when OOB swaps are the right tool vs.
just re-rendering a bigger fragment.

**Reference:** htmx.org docs — "Out of Band Swaps" section.

**Milestone:** A "Total Contacts: N" counter elsewhere on the page that
updates live via an OOB swap whenever a contact is added or deleted.

## Module 4 — Forms, Validation & Loading States

**Objective:** Handle the unhappy path — validation errors — and give
the user feedback while a request is in flight, all still server-driven.

**Concepts:** Returning a re-rendered form-with-errors fragment on
validation failure (422-style response, still HTML), `hx-indicator` for
loading spinners, `hx-disabled-elt` to disable the submit button mid-request.

**Reference:** htmx.org docs — "Indicators" section; validation examples
in the htmx docs.

**Milestone:** Contact form validates required fields and duplicate
email server-side, re-rendering inline error messages without losing
what the user typed; a spinner shows while the request is pending.

## Module 5 — Inline Editing & Modals

**Objective:** Build the two UI patterns that most benefit from
hypermedia's "server sends the next state of the UI" model: click-to-edit
and modals.

**Concepts:** `hx-get` to swap a row into an edit form, `hx-put`/`hx-get`
to swap it back to display mode; modal dialogs implemented as an
OOB/`hx-target=body` swap of dialog markup rather than client-side modal
state.

**Reference:** htmx.org docs — "Click to Edit" and "Modal Dialogs"
examples.

**Milestone:** Contact rows are editable in place; deleting a contact
first opens a confirmation modal.

## Module 6 — Boosting, History & Progressive Enhancement

**Objective:** Understand htmx's progressive-enhancement stance —
plain links/forms should keep working — and how htmx keeps the browser's
back button and URL bar correct even when navigation is AJAX-driven.

**Concepts:** `hx-boost` (upgrades ordinary `<a>`/`<form>` to AJAX
automatically), `hx-push-url`, verifying core CRUD still works with
JavaScript disabled (the actual baseline hypermedia relies on).

**Reference:** htmx.org docs — "Boosting" and "History Support" sections.

**Milestone:** Paginated contact list where pages are real URLs
(bookmarkable, back-button correct), and the app degrades to working
full-page navigation with JS off.

## Module 7 — Real-Time Updates

**Objective:** Extend the hypermedia model to server-initiated updates,
not just client-initiated ones.

**Concepts:** htmx's SSE extension (`hx-ext="sse"`, `sse-connect`,
`sse-swap`), a minimal server-side pub/sub so one client's write is
pushed as an HTML fragment to other connected clients.

**Reference:** htmx.org "Server Sent Events" extension docs.

**Milestone:** Adding a contact in one browser tab causes it to appear
live in another open tab, no manual refresh.

## Module 8 — Testing & Architecture Retrospective

**Objective:** Verify the app's behavior the way a hypermedia app should
be tested (asserting on returned HTML/response codes, not JSON shapes),
and consolidate what you've learned into an explicit comparison against
the SPA+JSON architecture you started from.

**Concepts:** Integration tests with `supertest` against the Express
routes, asserting on HTML fragments/status codes; where this approach
wins (simplicity, less client state, works without a build step) and
where it costs you (harder to build highly stateful client interactions,
different caching/offline story) relative to SPA+JSON.

**Milestone:** A handful of integration tests covering the core CRUD
routes, plus a short written retrospective (add to this repo's README)
comparing the two architectures from firsthand experience.

## Optional / Stretch — Persistence & Alternatives

Only pursue this after Module 8, if you want to go further:

- Swap the in-memory array for SQLite (e.g. `better-sqlite3`) without
  changing any route's HTML contract — demonstrates that persistence is
  an implementation detail hypermedia doesn't couple you to.
- Skim Hotwire/Turbo and/or Datastar to see how other hypermedia-oriented
  libraries solve the same problems htmx does, for breadth.
