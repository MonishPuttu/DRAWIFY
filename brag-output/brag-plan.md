# /brag plan — DRAWIFY

**What it is:** An open-source, hand-drawn style whiteboard where people create or join a room and draw together in real time.
**Who it's for:** Teams, classmates and friends who want to sketch ideas together without installing anything.
**What sets it apart:** Live multi-user canvas — every stroke syncs to everyone in the room over WebSockets (`apps/ws-backend`).
**Most impressive claim:** Two browsers, one canvas, strokes appearing on both at once.
**Visual hook:** Alice and Bob's cursors drawing on the same canvas at the same time.
**Tone:** default — playful, clean, hand-drawn.
**Share caption:** "Draw together. Live."

## Visual identity (from the code)
- Fonts: Geist + Caveat handwritten (`apps/frontend/app/layout.tsx`)
- Accent `#6965db`, Bob's cursor `#e88e3c`, canvas `#F8F9FA` with the dotted `.canvas-grid` (`app/page.tsx`, `app/globals.css`, `draw/Game.ts`)
- Toolbar rebuilt from `components/Canvas.tsx` (Pencil, Rectangle, Circle, Eraser, theme, Share)
- Create-room flow from `app/create-room/page.tsx` (purple-50 page, "Create a New Room" modal)
- Share dialog copy from `components/ShareDialog.tsx`
- Hero copy "An open source virtual hand-drawn style whiteboard." from the landing page

## Storyboard (21s, 1920×1080 @ 30fps)
| # | Time | Scene | On screen |
|---|------|-------|-----------|
| 1 | 0.0–3.5 | **Hook** | Alice draws a rectangle + arrow while Bob draws a circle — "Draw together. Live." |
| 2 | 3.5–6.8 | **Reveal** | Drawify logo + "An open source virtual hand-drawn style whiteboard." |
| 3 | 6.8–10.4 | **Highlight: rooms** | Welcome to Drawify → Create a New Room → types "team-brainstorm" / "Alice" |
| 4 | 10.4–15.8 | **Highlight: sync** | Alice's and Bob's browsers side by side on the same room; each stroke appears in both. "Every stroke syncs instantly — over WebSockets." |
| 5 | 15.8–18.4 | **Highlight: share** | Share Drawing dialog → Copy → Copied! "Share a link. They're in." |
| 6 | 18.4–21.0 | **Outro** | "Sketch it together." + github.com/MonishPuttu/DRAWIFY |

## Sound
C major, 112 bpm, bright plucky arp; pen scratches under each stroke, pops for cards, click + chime on Copy, closing chime.

## Recruiter cut (36 s, no narration)
The current `brag.mp4` is aimed at recruiters and hiring managers: the product story above, then an engineering segment and a "Built by" end card. No voice-over.

| Time | Segment |
|------|---------|
| 0–18.4 s | Product cut (scenes above) |
| 18.4–30.0 s | **Under the hood**: architecture (Next.js client → HTTP API / WebSocket server → Write-behind queue / Room fan-out → Prisma / PostgreSQL) → **Why it's built this way** (3 decisions) → **Stack** |
| 30.0–32.4 s | Product outro |
| 32.4–end | **Built by Monish Puttu**: Software engineer · full-stack, AI & ML systems · this project shows Real-time systems, WebSockets, Monorepo architecture, Cloud deployment · github.com/monishputtu · monishputtu.com |

Engineering decisions shown:
1. **Split real-time from REST** — A dedicated WebSocket server only fans out strokes; the Express API owns auth and rooms. Each scales on its own.
2. **Broadcast first, persist after** — Strokes reach every peer instantly; a background queue writes them to Postgres, so nobody waits on the database.
3. **Monorepo with shared packages** — Turborepo apps share one Prisma client, types and configs. Change the schema once, everything follows.

Stack: Turborepo, Next.js, TypeScript, Express, WebSockets (ws), JWT, Prisma, PostgreSQL, Docker, AWS EC2
Metrics: none (no measured numbers to show)

Sources for re-rendering are in `brag-output/src/` (composition, `tech.config.js`, `audio.json`); rebuild with the `project-showcase` skill's `recruiter_cut.py`.
