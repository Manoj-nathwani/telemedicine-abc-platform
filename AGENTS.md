# telemedicine-abc-platform

The open-source Telemedicine abc platform (public, MIT): SMS-to-phone telemedicine connecting patients with healthcare providers. See `README.md`, `ARCHITECTURE.md` and `DEPLOYMENT.md`.

## Shared rules

Copied word for word from manoj-hub `AGENTS-STANDARD.md` by its `scripts/propagate.py`. Change it there.

- **manoj-hub manages this repo.** The rest of what Manoj wants of every repo is in manoj-hub `AGENTS.md`, beside this repo (or `Manoj-nathwani/manoj-hub` on GitHub): read it before work that reaches beyond this repo. When you finish, the hub's checks run for this repo (a hook does it, or run `python3 ../manoj-hub/scripts/check.py --hook --repo <this repo>`); fix any drift here, within this repo's rules.
- **Touch only the repos the task names.** Other agents work in the other repos at the same time: never commit, push, back up or tidy them, even to help. Links between repos are the hub's job.
- **PriceTrakker work gets a card on Manoj's Invoice Trello board** in the same turn, so Trakker is billed for his time (how: manoj-hub `AGENTS.md` "Log PriceTrakker work"). **Manoj, 2026-12-01.**
- **A thread stays open while Manoj is working in it, and closes once only a wait is left.** Something just delivered for him to read (a draft, a design, a page, an answer he may follow up) is still work in hand: leave the thread open until he says it is good, or it has been quiet for a day. Resolve only when all that is left is a wait on someone else or a later date: give that a dated workstream in manoj-hub `status/` first, even where the tool you run in says to leave a waiting thread open. Why: open threads duplicated the hub as a to-do list (**Manoj, 2026-12-18:** "we have manoj-hub to track this... no need to keep sessions/threads open"), then threads were resolved after every draft while he was still giving feedback (**Manoj, 2026-12-19:** "we're going totally overboard with resolving threads").
- **Never send email.** Draft it in Gmail and say so; Manoj sends it himself.
- **Ask Manoj first** before anything people would notice (security fixes included), anything that raises a bill, or deletes data or evidence.
- **Health data:** only telemedicine-abc-foc holds patient data, and manoj-health-knowledgebase Manoj's own. Never log health data or copy it out; errors carry ids, never people.
- **Context lives in the repos**, never in an assistant's memory. A fact or decision goes where it belongs in the turn it is learned, dated when it is Manoj's (`Manoj, 2026-12-01`). A decision is not a rule: write one only when an agent would get it wrong again without it, and say why.
- **Writing:** plain words, short bullets, conclusion first. No em-dashes (use a comma, colon, full stop or spaced hyphen; quoted material is the exception). No ALL CAPS headings or labels, in copy or CSS. Full stops go by length: a heading, label or button never has one, any other line of ten words or fewer has none, and a full sentence longer than that ends with one.
