<!--
  This file is the words on the site. Edit it, save, refresh the browser.
  Nothing to compile, no code to touch.

  HOW IT WORKS
    # slug            starts a project. The slug is the page address (?p=slug).
    key: value        settings, one per line.
    ## en / ## zh     the two languages. Everything under a language is that language.
    blurb:            paragraphs. Blank line between them. Ends at the next key.
    shots:            one "- " line per slide.
                        - caption                          a described placeholder
                        - path.jpg | caption               one image
                        - path1.jpg + path2.jpg | caption  two images side by side
    updates:          one "- " line each, written as   date | what happened

  RULES
    Leave the # slug lines alone unless you also want to change the page address.
    A missing Chinese field falls back to English rather than showing blank.
    Order here is the order on the desktop.
-->

# about
accent: #8d97a6 / #dbe4f5
glyph: 
user: yes

## en
name: Manhay Ko
tagline: Final year at Manchester, building Clutchable, aspiring AI product manager
meta: Profile
demo: download | Download CV | assets/manhay-ko-cv.pdf | PDF · Chinese

blurb:
I build things to find out whether they work, then write down what happened.

I am studying Information Technology Management for Business at the University of Manchester, currently in my third year, predicted an upper second-class degree (2:1). The degree sits between the technical and the commercial, which is roughly where I like to work: close enough to the build to know what is actually possible, close enough to the decision to know what is worth building. My core tools are C# ASP.NET, HTML, SQL and R, and I use Excel, Tableau, Qualtrics and R Studio to turn data into something a decision maker can read.

My way of working has stayed the same across every project: first work out what the real business problem is, then build the technical answer to it, then make sure the people who need it actually use it. It is not a process I set up deliberately so much as what I keep coming back to when a project starts to drift.

This summer I finished a product delivery internship at ReOrc, on Syfo. I owned requirement definition end to end and worked directly with engineering: writing PRDs, running feature iterations, and digging into Agent Skills, MCP and multi-agent orchestration to turn what the technology can actually do into product decisions. The piece I am most pleased with is the onboarding rebuild, where I argued the flow should stop asking new users who they are and start asking what they redo every week, which measurably lowered the barrier to first value.

Right now I am building Clutchable with a group of classmates: a shared cloud workspace where everyone brings their own AI session into one space, so people and their agents can work on the same thing together.

The AI part is not something I manage from a distance. I work with agents every day and build with them: I have published an open-source Claude skill, I run multi-agent setups where agents and people hand work to each other, and I am helping a small design studio adopt an agent platform it can run itself. Testing where the models actually break is how I decide what a product can honestly promise, and that judgment is the core of the AI product manager I am becoming.

The internship is where the cover-letter picture meets the product side of me. At Crystal Group in Hong Kong I found colleagues manually keying SAP fabric-composition data into a scope-three emissions report, which was slow and error-prone. I did not jump to a solution. I mapped the workflow first, confirmed automation would actually help, and only then built a C# ASP.NET application to clean and parse the data in place of the manual classification. I showed it to the non-technical people it was for and supported them until it was genuinely their tool. Separately, I studied how inflation had affected the UK retailer The Very Group over several years and turned the analysis into an Excel and Tableau management dashboard, so complex data became something a manager could take a decision from.

I have also learned to adapt when the ground moves. When a client project changed requirements mid-way, I taught myself the new framework and optimised the database queries, while handling the sensitive data carefully and explaining each decision to the client.

Outside that: second place out of ten teams at the MEC x MBS university entrepreneurship hackathon, and PR vice-chair of my school's student union, running comms for fifteen-plus campus events.

Open any file to see what I have been building.

updates:
- Nov 2026 — | Building Clutchable with the Eatsy 2.0 group: a shared workspace where each person brings their own AI session.
- Aug–Sep 2026 | Product delivery intern at ReOrc, on Syfo. PRDs, feature iteration, onboarding redesign, Marketplace module spec.
- Jul–Aug 2025 | Corporate Quality & Sustainability intern, Crystal Group, Hong Kong. Built the SAP composition parser; proposed a three-year CQS digitisation roadmap.
- Mar 2025 | Second place, MEC x MBS university entrepreneurship hackathon: business model, technical validation and live demo, against ten teams.
- Sept 2024 — | BSc Information Technology Management for Business, University of Manchester. Best marks so far in Software Application Development (84%) and Marketing Principles (82%).
- Jul 2024 | Gallery assistant at The A Gallery: collection inventory, tagging and documentation standards.
- Jul–Aug 2023 | Market analyst intern at KL&K Design. SWOT and USP analysis across twelve competitors to support brand positioning.

## zh
name: 高文熙
kind: 简介
tagline: 曼彻斯特大学大三，正在做 Clutchable，目标是 AI 产品经理
meta: 简介
demo: 下载简历 | PDF · 中文

blurb:
我做东西是为了搞清楚它到底行不行，然后把过程写下来。

我现在大三，就读于曼彻斯特大学信息技术管理专业，预计拿到二等一级学位（Upper Second, 2:1）。这个专业夹在技术和商业之间，也正好是我想待的位置：离实现足够近，知道什么做得出来；离决策足够近，知道什么值得做。我的核心工具是 C# ASP.NET、HTML、SQL 和 R，也用 Excel、Tableau、Qualtrics 和 R Studio 把数据整理成做决定的人能直接读的东西。

我的做法在每一个项目里都一样：先想清楚真正的业务问题是什么，再针对性地做出技术方案，最后确保需要它的人真的用起来。这与其说是我刻意设下的流程，不如说是项目一跑偏我就会回到的那个起点。

今年夏天我完成了在反曲 ReOrc 做 Syfo 产品交付的实习，当时端到端负责需求定义，直接和研发协作：写 PRD、推动功能迭代，深入 Agent Skills、MCP 和多 Agent 编排，把技术真正能做到的事转成产品决策。我自己最满意的是新手引导的重构：我主张流程不该先问用户是谁，而该问他们每周在重复做什么，这实打实降低了上手门槛。

现在我和几位同学一起在做 Clutchable：一个共享的云端工作区，每个人把自己的 AI 会话带进同一个空间，让人和各自的 Agent 一起推进同一件事。

AI 这部分我不是隔着距离在管。我每天都和 agent 一起干活，也亲手做东西：发布过一个开源的 Claude skill，跑过 agent 和人互相接力的多 agent 协作，眼下还在帮一家小设计工作室用起来一个它能自己运营的 agent 平台。亲手试出模型在哪里会失手，是我判断一个产品能诚实承诺什么的依据，也是我正在成为的那种 AI 产品经理的核心。

这段实习正是求职信里的我在产品侧的样子。在晶苑集团时，我发现同事要人手把 SAP 面料成分数据敲进范围三排放报告，慢且容易出错。我没有急着上技术方案，而是先把流程梳理清楚，确认自动化确实有用，才写了一个 C# ASP.NET 应用，清理并解析数据，取代人工分类。我把成品演示给那些非技术的同事看，一直支持到它真正变成他们的工具。另外，我研究了通货膨胀对英国集团 The Very Group 多年来的影响，把结果整理成 Excel 和 Tableau 的管理层仪表板，让复杂的数据变成管理层可以直接参考的决策依据。

我也学会在情况变动时调整。客户项目中途改了需求，我就自学新的框架、优化数据库查询，同时谨慎处理敏感数据，并向客户说清楚每一项决定。

另外：MEC x MBS 大学创业黑客松十支队伍中拿了第二，做过学生会公共关系副主席，统筹十五个以上校园活动的对外传播。

打开任何一个文件，看看我在做什么。

updates:
- 2026 年 11 月至今 | 和 Eatsy 2.0 小组一起做 Clutchable：一个让每个人把自己的 AI 会话带进同一空间的共享工作区。
- 2026 年 8–9 月 | 反曲 ReOrc，Syfo 产品交付实习生。PRD、功能迭代、新手引导重构、Marketplace 模块方案。
- 2025 年 7–8 月 | 香港晶苑集团，企业品质与可持续发展实习生。做了 SAP 成分解析工具，并提出三年数字化路线图。
- 2025 年 3 月 | MEC x MBS 大学创业黑客松第二名：商业模式、技术验证和现场演示，十支队伍中胜出。
- 2024 年 9 月至今 | 曼彻斯特大学，信息技术管理学（荣誉）学士。目前成绩最好的是软件应用开发（84%）和市场营销原理（82%）。
- 2024 年 7 月 | The A Gallery 画廊助理：藏品库存、标签与文档规范。
- 2023 年 7–8 月 | KL&K Design 市场分析实习生。用 SWOT 和 USP 分析 12 家竞品，支持品牌定位。


# weather-bot
accent: #4a7fd4 / #4fd6ff
glyph: py

## en
name: Polymarket Weather Bot
tagline: Semi-autonomous weather trading on prediction markets
meta: Solo, Python, In progress
demo: download | Download demo | # | Runnable demo build, ~2 MB

blurb:
A trading program that reads ensemble weather forecasts, turns them into bucket probabilities, and compares them against live Polymarket prices to find mispriced contracts. The pipeline runs end to end, a probability model over 31 GFS ensemble members, an edge detector, fractional Kelly sizing at 0.15x, four risk gates, and Brier scoring on settlement so the calibration is checked against what actually happened. The judgment was to build the calibration check in from the start, so the model gets scored against reality before it is trusted. It runs offline against real samples. It is still in beta. There is no real trading in it, it sits at the modelling stage, and it has never been given money. Proving a real edge over live daily runs is the whole of the next phase.

shots:
- assets/weather-bot/01-home.png | Home screen, the live scan with the model against quoted asks
- assets/weather-bot/02-records.png | Every run is logged, day after day, and that record is what trains the edge model
- assets/weather-bot/03-activity.png | Activity log, each candidate and the gate that rejected it

updates:
- 3 Aug 2026 | Codebase walkthrough and roadmap. Phase 6 defined: feed per-city Brier scores back into the probability model to correct systematic bias.
- 2 Aug 2026 | Live mode fixed against real samples. Paper-trading, Kelly sizing, Brier scoring and the web dashboard all built and working.
- 1 Aug 2026 | Audit day. Found live mode broken three separate ways; logged the gaps rather than patching around them.
- 29 Jul 2026 | Project set up. MVP codebase reviewed, daily log system started.

## zh
name: 天气预测交易机器人
kind: 个人
tagline: 在预测市场上做半自动的天气交易
meta: 个人, Python, 进行中
demo: 下载演示版 | 可运行的演示包，约 2 MB

blurb:
一个交易程序，读取集合天气预报，转成分档概率，再和 Polymarket 的实时价格比对，找出定价偏离的合约。链路已经跑通，基于 31 个 GFS 集合成员的概率模型、边缘检测、0.15 倍分数凯利仓位、四道风险闸门，加上结算后的 Brier 评分，用来检验模型校准和实际发生差多少。关键的判断是把校准检查一开始就做进去，先让模型对照现实打分，再谈信任。它在真实样本上离线跑得通。现在还是 beta，里面没有真实交易，仍停在建模阶段，也从没投过真钱。下一阶段的全部重点，就是用每天的实盘运行证明它真的有优势。

shots:
- assets/weather-bot/01-home.png | 主界面，实时扫描，模型概率对照市场报价
- assets/weather-bot/02-records.png | 每天的运行都记下来，这份记录就是训练边缘模型的料
- assets/weather-bot/03-activity.png | 活动日志，每一个候选，以及它被哪道闸门挡下

updates:
- 2026 年 8 月 3 日 | 代码走查与路线图。第六阶段定下来：把各城市的 Brier 分数回灌到概率模型，修正系统性偏差。
- 2026 年 8 月 2 日 | 实盘模式对着真实样本修好了。纸面交易、凯利仓位、Brier 评分和网页仪表盘都做完并能跑。
- 2026 年 8 月 1 日 | 审计日。发现实盘模式有三处独立的问题；先把缺口都记下来，没有绕过去补丁。
- 2026 年 7 月 29 日 | 项目立项。审阅了 MVP 代码，开始记每日日志。


# valentine
accent: #d45a7f / #ff5fa8
glyph: <>

## en
name: Be My Valentine
tagline: An interactive pixel card with a 3D companion
meta: Solo, HTML/CSS/JS, Shipped
demo: live | Open it | https://bemylover.edgeone.app/ | Best on desktop

blurb:
A pixel-art valentine I made in 2026. An envelope opens into a little window where a cat asks the question and the No button refuses to be clicked, so it has to be Yes. The cat is a 3D scene that follows the cursor, and clicking it gets a reply back, sometimes a word and sometimes a voice recording, with three sub-pages hidden behind the window. Everything you see is hand drawn, the cat, the buttons, the window frame, the flowers. It was a fun chance to play around with html, css and graphic design, and it taught me that a small piece feels finished when the details actually run, not when the idea is big.

shots:
- assets/valentine/01-envelope.png | Envelope screen, the opening state
- assets/valentine/02-ask.png | The question, the cat, and the No button that runs away
- assets/valentine/02-accept.png | Accepted state, with the three sub-pages
- assets/valentine/04-card.png | A sub-page, the card you can download

updates:
- Feb 2026 | Shipped. Spline scene, escaping button, audio responses and three sub-pages.

## zh
name: 情人节贺卡
kind: 个人
tagline: 一张会动的像素贺卡，配一只 3D 猫
meta: 个人, HTML/CSS/JS, 已完成
demo: 打开看看 | 建议用电脑

blurb:
一张 2026 年做的像素风情人节贺卡。信封打开，一个小窗口里一只猫问「愿意吗」，「不要」那个按钮怎么都点不到，所以只能点「要」。猫是一个 3D 场景，跟着光标转，点它会有回应，有时是文字，有时是一段语音，窗口后面还藏着三个子页面。里面看到的每一样东西都是手绘的，猫、按钮、窗框、花。这是一次玩 html、玩 css、玩图形设计的机会，做得很开心，也让我明白一件小东西显得完成，靠的是细节真的跑通，不是想法有多大。

shots:
- assets/valentine/01-envelope.png | 信封页，打开前的状态
- assets/valentine/02-ask.png | 提问的画面，猫，和点不到的「不要」
- assets/valentine/02-accept.png | 接受之后的状态，和三个子页面
- assets/valentine/04-card.png | 其中一个子页面，可以下载的贺卡

updates:
- 2026 年 2 月 | 完成。Spline 场景、会躲的按钮、语音回应和三个子页面。


# loom
accent: #17a673 / #3ff0a8
glyph: xaml

## en
name: Loom Finance
tagline: A mobile banking concept for a Lloyds brief, built by six of us
meta: Team, XAML, Shipped
demo: none

blurb:
This was a mobile banking concept project I worked on with five other people for Lloyds Bank in 2024. It shipped as a seven-screen clickable prototype, and it taught me that delivery is managed by deciding earlier, not designing harder.

Interviews with Lloyds customers found that the banking app was hard to use and did not consider their needs. So accessibility went in from the start, with five main features designed to satisfy customer needs.

Then the failure worth writing down. I finished every screen before engineering saw any of it, and integration exposed how much could not be built in time. Nobody had priced the designs while they were still cheap to change. I therefore led a pivot to short design, build and test cycles, cut unnecessary features, and shipped the prototype on time, though not as refined as planned.

Learning from this, I now establish need from people already paying a cost, write what is out of scope as firmly as what is in, and price a feature with engineering while it is still cheap to drop.


shots:
- assets/loom/1.jpg + assets/loom/2.jpg | The identity, and how the project ran
- assets/loom/3.jpg + assets/loom/4.jpg | The research, and the five features we committed to
- assets/loom/5.jpg + assets/loom/6.jpg | Dashboard and money manager, educator and rewards
- assets/loom/7.jpg + assets/loom/8.jpg | Accessibility and support, and the principles behind them

updates:
- Mar 2025 | Seven-screen clickable prototype delivered for the final showcase.
- Feb–Mar 2025 | Switched to short design–build–test cycles after integration problems surfaced late. Notification feature cut.
- Jan–Feb 2025 | UI system, XAML markup, Loom Finance rebrand and the presentation boards.
- Nov–Dec 2024 | Interviewed Lloyds customers, drafted the functions and the product plan.

## zh
name: Loom Finance
kind: 团队
tagline: 为 Lloyds 命题做的手机银行方案，六个人一起完成
meta: 团队, XAML, 已交付

blurb:
这是我在 2024 年和另外五个人一起为 Lloyds Bank 做的手机银行概念项目，最终交付七屏可点击原型。它教会我的是，交付靠更早做决定，不靠更用力做设计。

访谈发现，Lloyds 的客户觉得银行 App 难用，也没有照顾到他们的需求。所以无障碍一开始就做进去，并围绕客户需求设计了五个主要功能。

然后是值得写下来的那次失败。我在工程看到任何东西之前把每一屏都做完了，集成阶段才暴露有多少做不出来。设计还便宜的时候，没有人拿实现成本去对价值。于是我牵头改成短周期的设计、实现、测试循环，砍掉不必要的功能，按时交付了原型，只是没有原计划那么精致。

从这里学到的是，需求从已经在付代价的人身上立起来；范围之外和范围之内写得一样明确；一个功能值多少，趁还便宜得能砍掉时和工程一起先算清楚。

shots:
- assets/loom/1.jpg + assets/loom/2.jpg | 品牌识别，以及项目怎么推进的
- assets/loom/3.jpg + assets/loom/4.jpg | 调研，以及我们最后定下的五个功能
- assets/loom/5.jpg + assets/loom/6.jpg | 账户总览与理财管理、财商内容与目标奖励
- assets/loom/7.jpg + assets/loom/8.jpg | 无障碍与客服支持，以及背后的设计原则

updates:
- 2025 年 3 月 | 最终展示，交付七屏可点击原型。
- 2025 年 2–3 月 | 集成阶段暴露问题后，改成短周期的设计—实现—测试—评审。砍掉通知功能。
- 2025 年 1–2 月 | UI 系统、XAML 标记、Loom Finance 品牌重塑和展示海报。
- 2024 年 11–12 月 | 访谈 Lloyds 客户，起草功能与产品方案。


# playbook
accent: #8a6ad4 / #b98cff
glyph: doc

## en
name: AI Adoption Playbook
tagline: Helping a small firm adopt an agent platform it can run
meta: Solo, Framework, In progress
demo: none

blurb:
I am helping a small, non-technical professional-services firm adopt an AI agent platform it can actually run. The live instance is a 20-person design studio in Shenzhen. The work runs as a chain rather than a stack of advice: analyse the company first — structure, what it actually needs, where its knowledge and its exposure sit; introduce AI and the platform options against that analysis, not against a template; set up the plumbing, the model API tokens and the server the agents live on; then design the division of labour between the agents and the people. Every step ends in something the firm owns, not a deck I walk away from.

What turned this into a project rather than a commission is a set of constraints most published AI-adoption advice assumes away: no corporate VPN, so the whole Western stack and every English tutorial are off the table; no in-house engineers; real anxiety about what walks out the door when a senior person leaves; and nobody to run the thing day to day after setup. So the judgment is to recognise those constraints before designing, and to make the firm, not an individual, own the platform.

It is still live. I keep working alongside them as the engagement unfolds, going past what they said they needed into how they actually work, so the automation lands somewhere they will use it and not somewhere that looks good in a diagram.

updates:
- Sep 2026 | Ongoing. The engagement is live and the solution is still being built with the studio. Updates will be posted here once it is out.

## zh
name: AI 落地手册
kind: 个人
tagline: 帮一家小公司用起来一个它能自己运营的 agent 平台
meta: 个人, 方法框架, 进行中

blurb:
我在帮一家没有技术团队的专业服务公司，用起来一个它能真正自己运营的 AI agent 平台。真实案例是深圳一家二十人的设计工作室。这件事像一条链而不是一叠建议：先分析公司——结构、它真正需要什么、它的知识和它的风险在哪里；再照着这份分析介绍 AI 和平台选项，而不是拿模板倒着套；然后铺管道，接模型 API token、把 agent 要住的服务器搭起来；最后设计 agent 和人之间的分工。每一步都落到一件公司自己拥有的东西上，而不是一份我讲完就走的演示文稿。

让它成为项目而不是一次委托的，是一组多数公开建议默认忽略的约束。没有公司 VPN，所以整个西方技术栈和全部英文教程都用不上；没有内部工程师；资深的人一走、方法也跟着走；搭完之后没人负责日常运维。所以判断是先认清这些约束再设计，并且让公司——而不是某个人——拥有平台。

这件事还在进行中。我一直和他们一起推进，会超出他们嘴上说的需要，去看他们实际怎么做，这样自动化才能落在他们真会用得上的地方，而不是落在图上好看的地方。

updates:
- 2026 年 9 月 | 进行中。这个项目还在实地推进，方案正和工作室一起做。等方案落地，更新会发在这里。

# esg
accent: #1f8a70 / #3fd6a6
glyph: cs

## en
name: ESG Fabric Parser
tagline: A parser that took over manual classification, then found where disclosure was thin
meta: Crystal Group, C#, ASP.NET
demo: none

blurb:
This was a summer internship project I did at Crystal Group in Hong Kong in 2025, in the corporate quality and sustainability department. It shipped as a C# ASP.NET tool that was adopted across the department, and it taught me that automating a process is the start of the job, not the end of it.

The reporting problem was concrete. Scope 3 disclosure needed SAP fabric-composition data sorted into three categories, and the department was doing that sorting by hand, row by row. So I built a parser that reads the data and does the classification automatically, with the uncertain rows flagged for human review instead of silently guessed.

Then the step worth writing down. Once the tool took over the sorting, I did not stop at the tool. I mapped the quantitative factory data against ESG frameworks to find where disclosure was thin, and proposed a three-year digitisation roadmap for the department. The remaining work was no longer doing the classification but questioning what the numbers were missing.

Learning from this, I now automate the repetitive step first, keep a human check on the uncertain cases, and spend the time that frees up on what the data still cannot answer.

shots:
- assets/esg/1.png | The parser — upload, bulk import, and the fabric dictionary in one page
- assets/esg/2.png + assets/esg/3.png | Parsed output sorted into category columns, and the rows flagged for human review

updates:
- Jul–Aug 2025 | Built the SAP composition parser and the ESG-gap mapping during the CQS internship.

## zh
name: ESG 面料解析器
kind: 实习
tagline: 一个接管人工分类的解析器，然后找出披露薄的地方
meta: 晶苑集团, C#, ASP.NET

blurb:
这是我 2025 年在香港晶苑集团企业品质与可持续发展部门做的暑期实习项目。它最终落地成一个被整个部门采用的 C# ASP.NET 工具，也教会我，把流程自动化只是工作的开始，不是结束。

报表问题很具体。Scope 3 披露需要把 SAP 面料成分数据分成三类，而部门一直在逐行手工分。于是我做了一个解析器，自动读取数据并完成分类，拿不准的行标出来交给人工复核，而不是悄悄猜一个。

然后是值得写下来的那一步。工具接过分类之后，我没有停在工具上。我把定量的工厂数据对照 ESG 框架，找出披露薄弱的环节，并给部门提了一份三年数字化路线图。剩下的工作不再是做分类，而是质疑这些数字到底缺了什么。

从这里学到的是，先把重复的那一步自动化，给拿不准的部分留人工检查，再把省下来的时间花在数据还回答不了的问题上。

shots:
- assets/esg/1.png | 解析器主界面——上传、批量导入与面料词典
- assets/esg/2.png + assets/esg/3.png | 解析结果按分类列出，以及标黄待人工复核的行

updates:
- 2025 年 7–8 月 | 在品质与可持续发展实习期间，做了 SAP 成分解析器和 ESG 缺口对照。


# loose-notes
accent: #c08a2e / #ffc857
glyph: SKILL.md

## en
name: Loose Notes
tagline: A note skill you write into with no structure, and something else files it afterwards
meta: Solo, SKILL.md, V1
demo: download | Download from GitHub | https://github.com/manhay/loose-notes | MIT, ten files

blurb:
This was a note skill I built in 2026 after my own vault stopped being findable. It shipped as an open-source Claude skill under MIT, and it taught me that structure costs the most at the moment you are trying to write, so that is the last moment it should be decided.

Every note tool I had tried made me decide before I could write anything down: a database, a template, a folder. Loose Notes moves that decision to afterwards. You write in any shape, and a threshold files it, because in Obsidian a [[wikilink]] does not have to lead to a note that exists yet. So every unresolved name is an inbox, and one showing up in three separate notes becomes real, with the earlier mentions as its backlinks.

Then the step worth writing down. It began when I tried to reorder one real project's twenty-four flat notes, and my first two attempts filed from filenames alone. That was wrong twice: once for using a template instead of the document, once for reading names instead of the notes. The fix was opening the actual documents and letting their own headings become the folders.

Learning from this, I now make capture cost one action, decide structure after the thinking is done, and never rename a note, because a link finds it by name and renaming breaks every link to it.

updates:
- Sep 2026 | Published as an open skill under MIT. Ten files. Depandency on kepano's Obsidian skills for formatting.
- Sep 2026 | Built. Grew out of the filing rules from my own vault, once they turned out to be worth generalising.

## zh
name: Loose Notes
kind: 个人
tagline: 一个让你毫无结构地随手写、事后再由别的东西归档的笔记 skill
meta: 个人, Claude Skill, 使用中
demo: 从 GitHub 下载 | MIT，十个文件

blurb:
这是我在 2026 年做的一个笔记 skill，起因是自己的资料库开始找不到东西。它最后按 MIT 开源发布，它教会我的是，结构最贵的那一刻正是你正要动笔的那一刻，所以它最不该在那时决定。

我用过的每个笔记工具，都要求我在写下任何东西之前先做决定：选库、选模板、选文件夹。Loose Notes 把这个决定挪到事后。你用任何形状写，归档交给一个阈值，因为在 Obsidian 里，[[wikilink]] 不必指向一条已经存在的笔记。所以每一个没落地的名字都是收件箱，一个名字在三条不同的笔记里出现，它才变成真笔记，之前提到过它的地方自动成为反向链接。

然后是值得写下来的那一步。它始于我想整理一个真实项目里散落的二十四条笔记，前两次都只按文件名归档，错了两回：一回是拿模板去套文档，一回是只读名字没读内容。真正有用的是打开那些文档，让它们自己的标题变成文件夹。

从这里学到的是，记录只花一步；结构等想清楚了再决定；绝不重命名，因为链接靠名字找人，改名会断掉所有指向它的链接。

updates:
- 2026 年 9 月 | 按 MIT 开源发布。十个文件，依赖 kepano 的 Obsidian skills，而不是把它们打包进来。
- 2026 年 9 月 | 做出来。从我自己整理库时的归档规则长出来，发现那些规则值得抽出来通用化。

# research-papers
accent: #b5523a / #ff8a65
glyph: cli

## en
name: Research Papers
tagline: A research tool for my coursework that answers from real papers and quotes the page for every claim
meta: Solo, Claude skills + CLI, fork of agent-papers-cli
demo: download | View on GitHub | https://github.com/manhay/uni-research-cli | Apache 2.0, built on agent-papers-cli by Shannon Shen

blurb:
This was a research setup I built in late 2026 for my final-year coursework. It is a fork of Shannon Shen's open-source agent-papers-cli, and it taught me that an answer I cannot trace back to a page is not research yet.

AI research tools kept giving me confident answers with sources I could not check. So I built on a paper-reading command line and added /ask-papers. It answers one question from the best-matching high-quality papers and gives an exact quote, link and page for every claim. I added routes through my university library's official Elsevier, Springer and Wiley access, and a check that every route works before a session starts.

Then the step worth writing down. Each answer was meant to be saved in my vault and linked to the coursework section it supports. But saving was optional, so answers given only in chat skipped the link, and I could not tell which sources belonged to which section. The fix was a rule with no exception: any research done for coursework is saved as a linked question note, even when it is also posted in chat.

Learning from this, I now make the step I need later happen every time, instead of trusting myself to remember it.

updates:
- Dec 2026 | Coursework research is always saved as a linked question note. Published on GitHub.
- Nov 2026 | Built /ask-papers, the library routes and /paper-status on top of agent-papers-cli.

## zh
name: Research Papers
kind: 个人
tagline: 一个为课程作业做的研究工具，只从真实论文里回答，每个说法都给出页码
meta: 个人, Claude Skills + 命令行, 基于 agent-papers-cli
demo: 在 GitHub 查看 | Apache 2.0，基于 Shannon Shen 的 agent-papers-cli

blurb:
这是我在 2026 年底为毕业年的课程作业做的一套研究工具。它基于 Shannon Shen 开源的 agent-papers-cli，它教会我的是，一个找不回原页的答案还不算研究。

AI 研究工具总给我很有把握的答案，但来源我核对不了。所以我在一个读论文的命令行工具上加了 /ask-papers。它针对一个问题，从最匹配的高质量论文里作答，每个说法都给出原文引用、链接和页码。我还接入了学校图书馆的 Elsevier、Springer 和 Wiley 官方通道，并在每次开始前检查每条通道是否可用。

然后是值得写下来的那一步。每个答案本该存进我的笔记库，并链接到它支持的作业章节。但存档是可选的，只在聊天里给出的答案就漏掉了链接，我分不清哪些来源属于哪一节。解决办法是一条没有例外的规则：凡是为作业做的研究，都存成带链接的问题笔记，即使它也发在了聊天里。

从这里学到的是，以后要用到的那一步，要让它每次都自动发生，而不是指望自己记得。

updates:
- 2026 年 12 月 | 作业研究一律存成带链接的问题笔记。在 GitHub 公开发布。
- 2026 年 11 月 | 在 agent-papers-cli 之上做出 /ask-papers、图书馆通道和 /paper-status。
