# Glee-fully Chai Chasers

**A personalized birthday game built around a genre Glee loves.**

![Joey and Phoebe dancing around a jewel-toned iced chai in a starry night garden](./public/assets/social-preview.jpg)

**[Play Glee-fully Chai Chasers](https://okhp3.github.io/glee-fully-chai-chasers/)**

Joey and Phoebe are ready. The chai chase is on.

Glee-fully Chai Chasers is a free, original, mobile-first browser game of cascades, cats, iced chai, butterflies, and retro-bright midnight sparkle. Joey and Phoebe lead the Chai Chase through music, books, aurora, and other original keepsakes. It is made for Glee with fictional Glee-coins only. No purchases, accounts, ads, or cash-out.

## In the current build

The game opens on an illustrated splash. One tap unlocks audio and drops you into the cabinet: a five-reel, four-row cascade board with 40 fixed paylines, a marquee header, an illustrated firefly-jar meter, and a console-style bet bar. Tap **SPARKLE!** to start a Chai Chase. Winning symbols beam up, the reels settle, and the next cascade begins. Winning paths light up briefly, and an optional payline guide is available in Settings.

### The cascade loop

- **Firefly Cascade meter:** reach six cascades in a single spin to open free spins. The ladder pays 6, 9, 15, 25, 40, and 60 spins at six through eleven-plus cascades. Retriggers are blocked engine-wide, so no bonus can extend itself.
- **Keepsake Constellation:** a giant keepsake spanning 2–3 reels and 2–4 rows (the footprint is chosen by weighted chance each appearance) can hold its place through a free-spin cascade chain while the surrounding board resolves.
- **Treat Jar and cat pop-ins:** Chicken Comets and Salmon Stars can call in Phoebe. Joey saves his assist for Bougie Bites. Filled treat sets cash out as free spins, one for chicken, two for salmon, three for bougie.

### The bonuses

- **Joey & Phoebe's Sparkle Wheel:** the free-spin wheel has three live wedges. *We're Multiplying*, *Moonlit Keepsake Trail*, and *Iced Chai Wild Rain*. In *We're Multiplying*, one opening-result wild can carry a ×2, ×3, ×5, or ×10 badge and applies only to the lines that use it. Cascade drops never create extra multiplier wilds.
- **Moonlit Keepsake Trail:** a dedicated twelve-card, six-pair memory screen in the reel stage. Two mismatches are allowed. Finding all six pairs hands off to 40 standard free spins.
- **Iced Chai Wild Rain:** a one-shot Wild Chai Storm. Every standard iced-chai symbol on the opening board of the session converts to a mermaid-cup wild. It does not repeat on cascades.
- **Treat Time:** Morning and Nighttime Treat Time sessions toss cat wilds onto the board before the cascades begin.
- **Doorbell Panic:** a matching pair of doorbells opens a cat-powered free-spin bonus of three to six spins, with Joey and Phoebe landing as wilds on payline coordinates each round.
- **Bold Chai:** a matching pair of chai pumps opens a 30-second iced-chai pump scene. Every completed 12-pump cup awards 3 free spins.
- **UniGlee:** the rare rainbow butterfly has two outcomes. A decorative, non-paying sighting appears roughly once every 850 spins and never starts the marathon. Real captures roll independently on reels 3, 4, and 5 at 1-in-8,250, 1-in-13,200, and 1-in-24,750, combining to roughly one capture every 4,212 spins. The capturing reel awards 300, 400, or 500 initial free spins, divided into four acts of 75, 100, or 125 spins: Joey's Laundry Helper first, then We're Multiplying, Keepsake Collection, and Nighttime Treat Time in seeded random order. Phoebe's Lap Quest is always last and adds its own spins and coins on top.

### The meta layer

- **Glee-coins and Chai Sparks.** New games begin with 500 Glee-coins and a 1-coin wager. Wager levels are 1, 2, 5, 10, 25, and 50, with the sixth level unlocking at player level 12. Every spin earns Chai Sparks, Sparks raise your player level, and the level badge lives in the cabinet marquee.
- **Bust-proof balance.** If the balance can't cover another spin, AskJamie finds coins under the couch and adds 500. The game cannot strand you.
- **Ice Notes.** A rotating ingredient almanac card sits under the board and becomes a full side panel on wide screens. Generic ingredients and preparation only, never a commercial recipe.
- **Birthday window.** Between July 1 and 31, the splash carries Jamie's birthday message to Glee and 10,000 Glee-coins, once per device per year.

### Comfort, settings, and persistence

Separate music and sound-effect volumes with a master mute, a system/dark/light theme, reduced motion, an in-game paytable, accessible labels throughout, and a visible "start fresh" reset. Balance, bet, Sparks, Treat Jar, meter, and settings persist in versioned browser-local storage on the device. The PWA manifest and icons mean it installs to a phone home screen and launches full screen.

Every symbol, cat, saucer, jar, and wheel face on the shipped board is original inline SVG or original illustration. There is no emoji on the board.

## Release boundary

The current product is shipped to an intentional release boundary. The animated Birthday Reveal scene, daily bonus, milestone scenes and collection shelf, UniGlee pause/fast/skip/reload comfort features, additional chapter presentation, final audio mix/stems, offline verification, asset optimization, and the saved device-regression gallery are **deferred roadmap work**, not accidental omissions. The Chai Tea shelf and pick-game concept is **retired** from the canonical roadmap; Bold Chai is the current iced-chai bonus.

The complete shipped-versus-planned matrix, owners, acceptance boundaries, open gates, and the public-history cleanup record live in [the release scope](./docs/RELEASE-SCOPE.md) and [the history-remediation plan](./docs/HISTORY-REMEDIATION-PLAN.md). The deployed bundle and current tree are clean of known private directories, and the public Git history cleanup was completed on December 29, 2026.

## Run it locally

```bash
npm ci
npm run dev
```

Useful checks:

```bash
npm run test              # full Vitest suite, including the spec oracle
npm run validate:assets   # asset manifest and provenance gate
npm run build             # tsc --noEmit, then the Vite production build
```

The game is a Vite + TypeScript single-page app with no framework. Game math lives in `src/engine/` and stays free of DOM imports. The browser UI lives in `src/ui/`, owns presentation timing, and owns zero game math. Audio synthesis lives in `src/audio/`. `lib/`, `artifacts/`, and the pnpm workspace file started as Replit workspace scaffolding for side artifacts and are not part of the game bundle. Two of those side artifacts, the [design deck](https://okhp3.github.io/glee-fully-chai-chasers/chai-chasers-slides/) and the [build story](https://okhp3.github.io/glee-fully-chai-chasers/chai-chasers-video/), are published beside the game by `npm run build:pages`.

## Engineering status

Verified 2026-09-08 after the owner-confirmed UniGlee and Firefly contract update:

- **Tests:** full Vitest suite green, including the seven-gate seeded oracle.
- **Build:** `tsc --noEmit` and the Vite production build both clean.
- **Spec oracle** (seed `20260717`, 200,000 spins): all seven gates green. Base RTP 61.05%, any win 1 in 3.14, free spins 1 in 156, eight-plus cascades 1 in 1,026, UniGlee capture 1 in 3,448, decorative UniGlee sighting 1 in 948, and cat pop-in 1 in 33.3.
- **Full-game fleet:** seeds 1–40 × 50,000 paid spins = 2,000,000 spins at `betPerLine = 1`. It measured **106.54% RTP** with a per-seed 95% confidence interval of **104.94% to 108.14%**: base 60.77%, bonus 45.77%. The fleet observed 492 real captures (1 in 4,065) and 2,357 decorative sightings (1 in 849). Reproduce it with `seq 1 40 | xargs -P4 -I{} sh -c 'pnpm exec tsx scripts/sim-agent.ts a{} {} 50000 > seed-{}.json'`.
- **What that figure assumes.** Bold Chai is pumped at a steady six times per second for the full 30-second window; the Moonlit Keepsake Trail is always completed; and an uninformed Lap Quest player picks randomly and uniformly among the three offered spots, finding the perfect lap 1 time in 3, while petting often enough to avoid inactivity so Joey's seeded arrival ends the chapter. Real play may differ. The measured 106.54% is above the documented 95–98% design band; no compensating retune was made without a separate owner decision.
- **Runaway check:** zero capped bonus sessions and zero `terminatedByCascadeCap` activations across the fleet.

The oracle is a deliberately strict gate. It was written to fail, and it is not weakened to reach green.

## Privacy and originality

Free. Fan-made. Fictional currency only, saved in your browser. **No wagering. No purchases. No ads. No accounts.** Limited Google Analytics measurement helps Jamie understand the game's aggregate reach. It does not track game play, create accounts, or enable advertising or personalization. See [Analytics & Privacy](./docs/ANALYTICS-PRIVACY.md).

All shipped art, sound, names, and game presentation are original. The project does not include photos of Glee, copyrighted clips or music, brand identities, or real-money gambling. See the [IP guardrails](./docs/IP-GUARDRAILS.md).

## Community Skills

Five portable [Agent Skills](https://docs.replit.com/agent-skills) were extracted from this project and published in [`skills/`](./skills/README.md) for any Replit user to copy into their own project. They encode the non-obvious rules that caused real multi-turn debugging sessions during the build — covering multi-artifact monorepo setup, the design-iteration loop, canvas presentation layout, Designathon submission discipline, and the skill-promotion workflow itself. Copy any skill folder into `.agents/skills/` in your Repl and it is immediately available to the Replit AI agent.

## Credits and project notes

Maintainers: the [technology inventory and update policy](./docs/TECHNOLOGY-MAINTENANCE.md)
links every declared and locked dependency to its current stable release source,
and explains the automated upgrade PRs and weekly inventory report.

**Glee:** the muse, the reason, the whole point.

**Joey and Phoebe:** the cats who lead the Chai Chase.

**Jamie:** creator and director.

For the product canon and collaboration guide, begin with [AGENTS.md](./AGENTS.md). The broader game story is in [docs/STORY.md](./docs/STORY.md), settled rulings are in [docs/DECISION-LOG.md](./docs/DECISION-LOG.md), and the tool-handoff authority map is in [docs/IMPLEMENTATION-BASELINE.md](./docs/IMPLEMENTATION-BASELINE.md). Where a document and the code disagree, the code and its tests are the evidence. A specification is not proof that its feature shipped.

The engineering case study, including the multi-agent governance pattern behind the build, lives at [overkillhill.com/projects/glee-fully-chai-chasers](https://overkillhill.com/projects/glee-fully-chai-chasers/). The player-facing home is [glee-fully.tools/arcade](https://glee-fully.tools/arcade/).

This repository holds only the game. The [Glee-fully Tools](https://github.com/OKHP3/glee-fullytools) repository holds the site and its arcade page, and new Glee-fully tools start in [Glee-fully Tools FoundRy](https://github.com/OKHP3/glee-fullytools-foundry).

---

*Inspired by Glee's sparkle, fueled by iced chai, and made with facts-on-facts love.*
