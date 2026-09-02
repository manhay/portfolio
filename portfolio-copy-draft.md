# Portfolio copy — drafted against the WorkBuddy 产培生 JD

Written 2026-09-01. Voice matched to the existing site: plain, first person, concrete numbers, willing to name a failure, short closing line. Nothing here has been written into `projects.js` — copy across what you want.

**What the JD is actually hiring for:** Agent ecosystem strategy. Asset standards and quality assessment, search/recommendation and scenario distribution, creator incentives, ecosystem governance. It asks for someone who can turn vague goals into **rules, metrics and executable plans**, and who can judge whether a strategy worked using data.

So every entry should be answering one of: *did you set a standard? did you decide what a thing is worth? did you build the measurement, not just the feature?*

---

## 1. Loom Finance — STAR, natural voice

English blurb:

```
blurb: [
  "A mobile banking concept built to a Lloyds brief and rebranded as Loom Finance, six of us on it. The research pointed somewhere specific. 136 branch closures, only 47% of Gen Z banking with a traditional bank, and Lloyds sixth on satisfaction at 78% against Monzo's 85%. The first number is the one that decided what we built. The people losing their branch are the ones who most need the app to be usable, so accessibility came out of the research as a core feature, adjustable text, high contrast, dyslexia-friendly fonts, rather than a pass made at the end.",

  "I owned the UI system, every screen, the component library, the XAML markup, and finished all of it before showing the developer anything. I assumed a good design would carry the build. It didn't. Much of what I'd drawn was impractical or beyond what we could build in the time we had, and none of it surfaced until integration, with the deadline close. That was my miss rather than his. Nobody had checked cost against value while the designs were still cheap to change.",

  "We dropped waterfall for short design-build-test cycles, which made the cost of each screen visible before it was finished. Notifications was the first feature to fail that test, so we cut it. Seven screens shipped for the showcase, accessibility intact, because that was the part the research had actually paid for.",

  "I check build cost with engineering before committing to a design now. The lesson generalised. Decide what a feature is worth while it can still be dropped cheaply, not after it's built."
]
```

Chinese blurb (made coherent to match):

```
blurb: [
  "一个按 Lloyds 命题做的手机银行概念，六个人一起，最后定名 Loom Finance。调研指向很具体的地方。136 家网点关闭，只有 47% 的 Z 世代在传统银行开户，Lloyds 满意度排第六，78%，落后 Monzo 的 85%。决定我们做什么的是第一条。失去自己网点的人，恰恰是最需要把银行 App 做好用的人。所以无障碍不是最后补的一道检查，而是从调研里直接长出来的核心，可调字号，高对比，适合阅读障碍的字体。",

  "UI 系统由我负责，每一屏，组件库，XAML 标记，我在给开发看之前就全部做完了。我本以为设计对了就能带着整个构建走。结果不是这样。我画出来的东西有不少做不出来，或者时间上根本排不进，而这些问题直到集成阶段才暴露，那时离截止已经很近。这更多是我的问题而不是他的。设计还便宜的时候，没人拿成本去对价值。",

  "我们放弃瀑布流，改成短周期的设计-实现-测试-评审，这样「这一屏值多少」在设计定下来之前就看得见。通知功能是第一个没通过这个测试的，于是砍掉。最终七屏在展示前交付，无障碍部分完整保留，因为那是调研真正付过钱的部分。",

  "现在我在把设计定下来之前，会先和工程确认实现成本。这个习惯已经泛化。趁一个功能还便宜得能被砍掉，先决定它值多少，别等做完再说。"
]
```

STAR is embedded, not labelled: Situation = the brief + the three numbers and which one decided what we built (para 1). Task = I owned the whole UI system (para 2). Action = the design-first miss, the switch to short cycles, the notification cut (para 2–3). Result = seven screens shipped with accessibility intact, plus the generalised lesson (para 3–4).

Three points on this version: no em dashes, no colons (the brief, the percentages, the lesson line are all comma- or sentence-separated now). One structural drive in para 1: it now ends on the accessibility-as-core-feature beat rather than a separate clause.

---

## 2. The gap: your portfolio has no entry for the ecosystem work

This is the main finding. **The JD's stated battlefield is building an Agent ecosystem standard.** You have done exactly that work, it is on your CV, and there is no file for it on the site — a reader of the portfolio would never know.

Suggested new entry:

```js
{
  slug: "marketplace",
  zh: { name: "Syfo Agent 市场", kind: "生态策略" },
  name: "Syfo Agent Marketplace",
  tagline: "Deciding what an agent ecosystem should list, and on what standard",
  meta: ["Product strategy", "Ecosystem", "In progress"],
  accent: "#c25a3a",
  accentDark: "#ff8a5c",
  glyph: "mk",
  blurb: [
    "Syfo is an agent collaboration platform. The marketplace is where its capabilities get found and installed, which makes it less a feature than a set of rules: what counts as a listable unit, who is allowed to publish one, and how a user is meant to tell a good one from a bad one before installing it.",

    "I set the content structure — three layers, skill, agent template and agent team template, with the boundary between them defined rather than assumed — and the recommendation mechanism that lets the onboarding agent propose a configuration against what a user actually said they needed.",

    "The interesting problems were not catalogue problems. Where does the line between a single skill and a whole team template sit, when a user's need does not announce which one it wants? What does the onboarding agent have to know about someone before a recommendation is worth making? Both are questions about standards, not about screens.",

    "Ongoing. The hard part is not building the catalogue, it is deciding what earns a place in it."
  ],
  shots: [],
  demo: null,
  updates: [
    { date: "Aug 2026", body: "Content structure defined across the three layers; recommendation mechanism specified against the onboarding flow." }
  ]
}
```

⚠️ **Kept deliberately to what your CV already states publicly.** Anything from the last fortnight's internal meetings — permission tiers, anti-abuse rules, unshipped design decisions — is not in here. Clear it with ReOrc before adding any of it.

---

## 3. About Me — two changes

**One is a correction, not a style note.** The current text says the onboarding rebuild "measurably lowered the barrier to first value". Nothing has shipped or been measured. A strategy interviewer will ask "measured how?" and there is no answer. It reads as an overclaim on a page that is otherwise unusually honest, which costs you more than the sentence gains.

Replace the Syfo paragraph with:

> Right now I am a product delivery intern at ReOrc, on Syfo, an agent collaboration platform. I own requirement definition end to end and work directly with engineering. Two threads run through it. The onboarding rebuild, where I argued the flow should stop asking new users who they are and start asking what they redo every week — and wrote the activation criteria and event set that would show whether that actually worked. And the agent marketplace, where the question is what counts as a listable capability and how anyone is supposed to judge one before installing it. Alongside both, a structured comparison of five agent collaboration platforms across onboarding, collaboration and governance, which is what the differentiation argument now rests on.

- The claim is now **"I built the measurement"** rather than **"the result was good"**. That is the stronger claim to a strategy PM, and it is true.
- The competitor analysis is on your CV and missing from the site. The JD explicitly asks for someone who actively uses and evaluates mainstream AI products.

Also worth changing the tagline: "aspiring AI product manager" understates it when the page below describes shipped requirement work. "Product delivery intern — agent platforms, ecosystem strategy" states the same thing without asking for permission.

---

## 4. The rest — small edits, not rewrites

**Polymarket Weather Bot.** Your strongest evidence for JD point 4 (data sense), and it currently undersells it. The Brier scoring is the point: you built the thing that checks whether your own model was right before claiming it was. Add one line to the end of the blurb:

> "The calibration scoring exists so the model gets marked against what actually happened, not against how confident it looked. That was built before any result was worth reporting."

**Two Claude Skills.** Already on-JD — the posting asks for Skill/Plugin/MCP literacy by name. The closing line already says the right thing. Optionally sharpen the first sentence to "Two skills written for Claude Code, in the Skill format Anthropic ships" so a skimming reader connects it to the format the JD names.

**AI Adoption Playbook.** Leave it. It is already a governance-and-constraints story, which is the same muscle the JD wants. The line about no VPN and no in-house engineers is the best evidence on the site that you design for real constraints rather than ideal ones.

**Aremy and Be My Valentine.** Not JD-relevant, and that is fine — they show you ship things. Do not try to bend them toward AI strategy; a portfolio where every single item points at the job reads as written for the job.

---

# 5. The tag system — v5 (type + language + status)

Three slots, same order on every card: **who built it → what it's built with → how real it is**.

Type vocabulary — three words, not two. `Solo` / `Team` / `Internship`. "Internship" is the suggestion beyond solo-vs-group: for an evaluator, "this was real workplace work with stakeholders" is a stronger signal than "group", and it separates the two Syfo specs from hobby projects at a glance. The team-of-6 detail stays in the Loom blurb where it has room to breathe.

```js
about:       ["Profile", "CV"]
marketplace: ["Internship", "PRD", "In progress"]
playbook:    ["Internship", "Framework", "In progress"]
skills:      ["Solo", "Claude Code", "In use"]
weather-bot: ["Solo", "Python", "In progress"]
aremy:       ["Solo", "React", "v0.1"]
loom:        ["Team", "XAML", "Shipped"]
valentine:   ["Solo", "HTML/CSS/JS", "Shipped"]
```

Status scale unchanged: **Shipped / In use / In progress / v0.1**.

Notes:
- One language per card to hold the three-slot shape (dropped `TypeScript` from Aremy, `Spline` from Valentine, `Markdown` from Skills — `Claude Code` says more).
- Two entries have no code, so the middle tag names the medium: `PRD`, `Framework`.
- Most cards read `Solo` — that's fine and honest; the tag earns its slot at the two exceptions, and "mostly solo, but has shipped in a team and in a company" is itself the message.
- About card keeps just `Profile / CV`; "Solo" on a profile card is noise.
