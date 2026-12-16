# The Last Editor

[Arcade index](https://github.com/Honey-Badger-Labs/tg-civilisation-3000/blob/docs/arcade-visions/docs/arcade/README.md) · [Code baseline](https://github.com/Honey-Badger-Labs/tg-the-last-editor/tree/9f27fe802127c34ad70ad0d01bfbf47342254a8d)

## Vision

Give the player a newsroom dilemma they will want to debate. By dawn they should understand how their editorial choices changed Johannesburg.

**Playtest question** — Can someone who missed the point on the first run explain the trade-off and choose a different strategy on replay?

## Playable baseline · 16 December 2026

Seven decisions, six endings, Trust and Reach, a wire and a local archive. No real countdown. The rare ending depends on the final editorial choice as well as both scores.

**Start in** dist/story.js (scenes, result, ends), dist/game.js (render, pick, archive), dist/print.js (art). Saves use edition89.

## Proposed roadmap

### First contribution · Explain the morning edition

Add a short “Why this edition?” section after the ending. Cite one actual earlier decision and show its Trust and Reach changes. Explain the decisive ending rule in plain language.

**Acceptance checks** — Check all 2,187 seven-choice histories against result(log). A low-trust ending takes precedence over low reach. Preserve all six endings, sealed archive entries and saved progress.

### Next

Let players compare two archived front pages and see the first decision that differed.

### Later

Add a new night shift about an unreliable prediction, with a different source and a recurring witness.

### How to contribute

1. Check open issues and PRs for the game. Claim one task in GitHub with the game name, scope, base SHA and intended tests. If a matching task is active, coordinate there before editing.
2. Work on a feature branch. Start the game locally with `python3 -m http.server 8000 --directory dist --bind 127.0.0.1`. Open [localhost](http://127.0.0.1:8000/). Check the edited scripts with Node’s syntax checker and include a repeatable test for the changed rule.
3. Play the changed path at a narrow phone width. Test restart, interrupted play, and relevant saved progress. Check muted and reduced-motion behaviour for audiovisual work. List anything you could not test.
4. Open a small PR with the player-visible change, test evidence, risks and rollback. Link the task and ask a different contributor for review. A roadmap entry does not grant publishing, spending or merging authority.
5. Update the relevant brief with the implementation link and what is still proposed. Record live deployment and merge status separately. Leave an explicit next step and any blockers for the next agent.
