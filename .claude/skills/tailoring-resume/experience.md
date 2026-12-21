# Florent's professional experience: knowledge base

Single source of truth for tailoring the resume and answering application questions.
Facts here come from Florent directly. Anything marked **(to confirm)** was assumed and never confirmed: ask before using it.

## Profile

- Based in **Rennes** (≈1h30 from Paris by train). Happy to go to Paris regularly.
- 9+ years in production, full-stack, tech lead since VeryChic.
- Languages: French (native), **Spanish (fluent, daily working language at Caravelo)**, English (professional: default written language at work, used with external partners at VeryChic and Caravelo).
- Education: engineering degree (MSc), ESIR Rennes, 2015–2018; DUT Informatique, IUT de Vannes, 2013–2015.
- Remote work: fully remote at Veepee (from Barcelona, team in Paris), hybrid at VeryChic and at Caravelo until Oct 2026, **fully remote at Caravelo since Oct 2026**. No issues with it. Habits: communicates a lot about what he does, stays present and participates in meetings, prefers a quick call over a long message.

## Caravelo · Senior Frontend Engineer → Tech Lead · May 2025 – present

- B2B products for airlines. Spanish is the daily working language.
- **Zero backend work here.** Frontend + architecture + AI workflow + product.
- **AI guardrails for a PM-built back-office:** designed the rules, specs, architecture and review process so PMs could vibe-code it. Picked React + Refine (new to him) because AI agents excel at it. In production after 6 weeks of effort vs. 6 months estimated; 6 months later it has more features than the 6-year-old tool it replaced.
  - Internal name is `admin-console`: **never put it on the resume**.
- **Multi-tenant Nuxt 4 platform:** zero per-tenant code duplication; tenant (airline) onboarding cut from 8 weeks to 2. 3 airlines live (not a strong metric: omit unless relevant).
- **AI-native team workflow:** Devin and Claude, shared prompts, automated MR review and fixes, agent rules / skills / plugins, spec-driven development. Invited to present it to another company.
- **SEO:** full SEO optimization of the customer product in under a week, implemented by AI and reviewed by him.
- **Product partner:** weighs scope vs. value and cost with PMs, runs PoCs, picks libraries and tools, supports customer-facing teams.
  - Example: pushed back on a costly weather-on-map feature for the MVP. Needs context: **oral only, not on the resume**.
- **Payments:** integrated PSPs (Spreedly, Adyen, others) on the **frontend**. Understands the global flow end to end: card tokenization, 3DS, payment notifications (webhooks), iframe rendering of the PSP fields, and PCI-compliant security. Not backend payment code.
- **Infra:** infrastructure as code with **OpenTofu**, CI/CD on **GitLab CI**, monitoring and alerting with **Datadog**.
- **Accessibility:** web accessibility on the websites (screen readers, keyboard navigation).
- Stack: TypeScript, Nuxt 4, React, Refine, Vitest, Playwright, Histoire, AWS, OpenTofu, GitLab CI, Datadog, Devin, Claude Code.

## VeryChic · Full-Stack Engineer → Tech Lead · Dec 2020 – May 2025

- Consumer website: flash sales for luxury travel **(to confirm)**.
- Led the full **Nuxt 2 → Nuxt 3 migration** of the customer-facing website; owned its SEO optimization.
- **Real backend work:** AWS Lambdas (Node/TypeScript), REST APIs (Node, Java) behind **AWS API Gateway**, OpenSearch-based search, event-driven pieces with **AWS EventBridge**.
- **Infra:** infrastructure as code with **Terraform**, plus **CloudFormation** through the AWS CLI. CI/CD on **Bitbucket** pipelines and **AWS CodePipeline**. Occasional production debugging over SSH.
- **GDPR in practice:** data anonymization, cookie consent and permissions management, newsletter unsubscription.
- **Accessibility:** web accessibility on the customer website (screen readers, keyboard navigation).
- **Sentry** for error monitoring.
- **Mobile:** Ionic app built on top of Nuxt.
- Team lead: mentoring and training developers, PoCs, architecture decisions, code reviews, documentation, improved Scrum delivery.
- Traffic: ~1,000 visits/day, peaks with every newsletter send. Small number: **don't use it for offers that value scale**.
- Stack: Nuxt, Ionic, Node, TypeScript, Java, AWS (Lambda, API Gateway, EventBridge, CodePipeline), Terraform, CloudFormation, OpenSearch, Sentry, Cypress.

## Veepee · Full-Stack & Frontend Tech Lead · Nov 2019 – Dec 2020

- **Internal supplier-standardization tool** (not flash sales, not customer-facing): the **single entry point** of a data pipeline. It took raw, unsanitized data from clothing suppliers, sanitized and standardized it, and produced one unified data pipeline at the end. Without it the whole pipeline would have failed, because the supplier data was inconsistent and unreliable. Said as "we": exact personal share of the work **(to confirm)** if an offer needs it.
- Introduced TypeScript and Jest testing; coached the team on JavaScript best practices.
- Fully remote from Barcelona, team in Paris.
- Stack: Nuxt, Jest, Ruby on Rails, Sidekiq, Docker.

## ASI · Full-Stack Engineer · Jun 2017 – Oct 2019

- Back-end engineer for **Max, the neobank of Crédit Mutuel Arkéa** (100k users).
- 15+ REST micro-services, real-time events with **Kafka and RabbitMQ**, caching, handled critical production incidents.
- Worked on exposing the **regulatory PSD2 (DSP2) API**: knows the bank-connection / open-banking world a bit.
- Stack: Java Spring Boot, Node, Angular, Kafka, RabbitMQ, MongoDB, Elasticsearch, Apigee, Docker.

## Observability, analytics and other skills

- Datadog (alerting, monitoring): Caravelo. Sentry: VeryChic.
- Microsoft Clarity, Google Tag Manager: job **(to confirm)**, skills list only.
- **OAuth / OIDC**: has implemented it; which job and which provider **(to confirm)**: skills list only until then.
- React SSR: **none**. SSR, SSG and hydration are mastered through Nuxt (Vue); React only as a SPA (Refine).

## Side projects

- **Bookmark Switcher**: browser extension (Vue 3) to switch between bookmark bar profiles, mostly for Firefox, which didn't support it natively. Built solo, for himself, **before AI could code**; became public, **~300 daily users**. Open source: https://github.com/Kapcash/bookmark-switcher · https://addons.mozilla.org/fr/firefox/addon/bookmark-switcher/. Lots of room for improvement, proud of it because real people use it.
- **vue-use-calendar**: headless calendar composables for Vue 3. Low relevance, first thing to cut for space.

## Views on AI (his own words, reuse freely)

- AI moved his value from writing good code to designing good architectures. The code is written by AI; he spends his time on solving real problems, reviewing, and challenging product requests. He missed writing code at first, made his peace with it, and now enjoys building more complex solutions while keeping a scalable codebase.
- Where agents fail: they don't build a long-term product vision or shape the code around it, they over-engineer, and the prompt still matters a lot: the engineer's knowledge is what makes them useful. Spec-driven development is good, but dangerous if nobody reads the specs.

## Known gaps (don't claim these)

- No LLM / AI feature shipped to end users: AI is used in the way of working only.
- No consumer app at millions-of-users scale.
- No React Native. SQL analytics, dbt, data warehouses: unknown, ask.
- No founder / freelance experience mentioned.
- No Next.js / React SSR (Nuxt SSR only). No Pulumi (OpenTofu / Terraform instead). No Keycloak mentioned.
- No advanced Postgres administration (backup/restore, migrations under load): don't claim beyond queries.
- No ISO 27001 certification. No maritime / logistics industry experience.
- **Batch processing / data pipelines:** only the Veepee data-standardization entry point (see Veepee). Event streaming is covered (Kafka and RabbitMQ at ASI, EventBridge at VeryChic). Don't claim ETL tooling, batch scheduling or owning the downstream pipeline.
- **Large data volumes / big data / data modelling at scale:** nothing confirmed (traffic at VeryChic was small, ASI had 100k users).
- **Python:** none in his career, but willing to learn (say so in application answers, not on the resume). **Fleet / vehicle data / telematics / EV:** no experience.
- **AI/ML integrated into a product:** none. "Building with AI" is true (AI-native delivery), "integrating AI/ML" is not.

## Applications log

- **Searoutes** (Senior Full-Stack Engineer, Web + Infrastructure, remote, Dec 2026): branch `searoutes`. Resume tailored towards browser-to-infra ownership: IaC, CI/CD, API gateway, payments, GDPR, accessibility, SEO, multi-tenant.
- **Volteras** (Senior Software Engineer, fully remote FR/UK, EV connected-vehicle data API platform, Dec 2026): branch `volteras`. Offer text read from the public WTTJ listing (the ATS URL is JS-rendered). Resume tailored towards APIs + AWS + IaC + CI/CD + Datadog + team lead/culture: VeryChic backend/infra bullets moved first, Caravelo infra bullet added, SEO bullet/KPI, weather-on-map and vue-use-calendar cut. Kafka, RabbitMQ and EventBridge added once confirmed; payment work described as frontend (tokenization, 3DS, iframe, PCI). Open gaps listed in **Known gaps** (big data, Python, telematics). Skills list carries "OAuth / OIDC" (provider still **to confirm**). Answer written: "Why do you want to join Volteras?" (angle: one API over 35+ OEMs + derived endpoints like real range / charging sessions, from volteras.com; PSD2 and Kafka/RabbitMQ at ASI; AWS + Terraform + Datadog; early senior voice, AI guardrails and review culture). Python gap left for the cover letter ("willing to learn"). Answer rewritten after Florent shared the Veepee data-standardization story (new lead, flatter tone: no "I enjoy").
- **Joko** (Full-Stack Engineer, Dec 2026): branch `joko`. Answers written: "What makes Joko special", "How has AI changed the way you build software", side project, cover letter (e-commerce + fintech/PSD2 background, remote habits, Rennes, Spanish).
