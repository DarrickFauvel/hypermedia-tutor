# Progress

Checklist mirrors [`CURRICULUM.md`](./CURRICULUM.md). Update this file at
the end of each session — check off completed modules and add a log entry
below so a future session (or a fresh Claude Code conversation) can pick
up exactly where things left off.

## Checklist

- [x] Module 0 — Hypermedia Mental Model & Setup
- [x] Module 1 — htmx Fundamentals
- [x] Module 2 — Triggers & Fragment Design
- [x] Module 3 — Out-of-Band Swaps
- [ ] Module 4 — Forms, Validation & Loading States *(in progress — user writing the code)*
- [ ] Module 5 — Inline Editing & Modals
- [ ] Module 6 — Boosting, History & Progressive Enhancement
- [ ] Module 7 — Real-Time Updates
- [ ] Module 8 — Testing & Architecture Retrospective
- [ ] Optional — Persistence & Alternatives

## Log

### 2026-07-01
- Created `CURRICULUM.md` and this progress file.
- Scaffolded the Module 0 Express + EJS app: `server.js`, `views/`,
  `public/style.css`, seeded in-memory contacts, `GET /contacts` renders
  the static list.
- Discussed the HATEOAS vs. SPA+JSON mental model shift: where state
  lives (DOM/server vs. client store), who decides available next
  actions (server-rendered affordances vs. client-side conditional
  rendering), and Fielding's original hypermedia constraint vs. what
  "REST API" came to mean in practice. Used the contacts app's
  delete-row case as the concrete example. Module 0 complete.
- Claude initially implemented Module 1 (add/delete via htmx) and Module
  2 (live search) end-to-end itself, verifying with curl and an
  automated headless-browser script. User flagged that this skipped the
  actual learning — they hadn't written or clicked through anything
  themselves. Collaboration style changed: **user writes the htmx
  attributes and route code going forward; Claude explains concepts and
  reviews/debugs.** Claude reverted `server.js`, `views/contacts/index.ejs`,
  and `public/style.css` back to the plain Module 0 static baseline (no
  commits existed yet, so nothing was lost) so Module 1 can be done
  properly. If a future session sees this note and Module 1 is still
  unchecked, resume in guided/review mode, not implement-it-yourself mode.
- Next session/continuation: guide the user through writing Module 1
  themselves (add a contact via `hx-post` + append the new row; delete
  a contact via `hx-delete` + remove the row) rather than writing it
  for them.

### 2026-07-01 (cont.)
- User wrote Module 1 themselves in guided/review mode. Add flow:
  `hx-post` form + `POST /contacts`, refactored to render a shared
  `views/contacts/_row.ejs` partial (via `res.render`, not a raw
  template-literal string) so EJS's auto-escaping covers both the
  full-page render and the AJAX fragment — fixes an XSS-shaped bug
  where unescaped user input was interpolated directly into HTML.
  Delete flow: `hx-delete` button with `hx-target="closest tr"` +
  `hx-swap="delete"`, `DELETE /contacts/:id` route. Bugs caught in
  review and fixed by user: `include()` not passing `contact` into
  partial scope, `res.send` used instead of `res.render` (sent the
  literal string, not rendered HTML), string/number mismatch on
  `req.params.id` vs `contact.id`, filtered array not reassigned to
  `contacts`, and `res.status(200)` never actually ending the
  response (needed `res.sendStatus(200)`). Also fixed the id-collision
  bug (`contacts.length + 1`) flagged during Module 0 wrap-up, using a
  `nextId` counter incremented after assignment. Module 1 complete.
- Starting Module 2 (Triggers & Fragment Design) — live search via
  `hx-trigger` on `keyup` with debounce, filtering server-side.
  User writing the code; Claude reviewing.

### 2026-07-01 (cont. 2)
- User wrote Module 2 themselves in guided/review mode. Live search
  input with `hx-get`, debounced trigger, `GET /contacts/search`
  filtering `contacts` by name (case-insensitive). Refactored the row
  loop out of `index.ejs` into a new `views/contacts/_rows.ejs`
  partial (loops + includes `_row` per contact) so both the initial
  page render and the search route share one implementation instead of
  duplicating the loop. Bugs caught in review and fixed by user:
  `.includes()` called on a contact object instead of `contact.name`,
  route not sending a response at all, and passing an array where
  `_row.ejs` expected a single `contact` (fixed via the `_rows.ejs`
  extraction). Also caught after manual testing (not something Claude
  flagged proactively until asked): the native `<input type="search">`
  clear ("×") button doesn't fire `keyup`, so clearing search that way
  left the list stuck filtered — fixed by switching the trigger from
  `keyup changed delay:300ms` to `input changed delay:300ms`, which
  also covers paste/cut. Module 2 complete.
- Starting Module 3 (Out-of-Band Swaps) — a "Total Contacts: N"
  counter elsewhere on the page that updates live via `hx-swap-oob`
  whenever a contact is added or deleted. User writing the code;
  Claude reviewing.

### 2026-07-01 (cont. 3)
- User wrote Module 3 themselves in guided/review mode. Added a
  `<span id="contact-count">` counter in `index.ejs` and a matching
  `views/contacts/_count.ejs` OOB partial (`hx-swap-oob="true"`,
  same id, computes `contacts.length`). Wired both `POST /contacts`
  and `DELETE /contacts/:id` to include the OOB fragment in their
  response bodies using nested `res.render(view, locals, callback)`
  calls (callback form renders to a string instead of auto-sending,
  letting two fragments — row + count, or just count for delete — be
  concatenated into one `res.send`). Bug caught in review: passing
  the raw `contacts` array as `res.render`'s locals argument instead
  of `{ contacts }`, which left the local undefined inside the
  partial. Module 3 complete.
- Starting Module 4 (Forms, Validation & Loading States) — server-side
  validation (required fields, duplicate email) re-rendering an
  inline-errors form fragment, plus `hx-indicator`/`hx-disabled-elt`
  for in-flight loading state. User writing the code; Claude
  reviewing.
