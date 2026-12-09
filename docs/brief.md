# Design brief — OL-Prof homepage concepts

## Client

**ООО «ОЛ-Проф»** — системный интегратор, Свердловская область (Екатеринбург и область). B2B: операторы связи, предприятия, ТСЖ/коттеджные посёлки, коммерческая недвижимость.
Current site: https://ol-prof.tilda.ws (unfinished, used only as content source).

Goal of these concepts: show the client 4 clearly different directions for the homepage. He picks one, then we build the full site.

## HARD requirements (all variants)

1. **Full-width layout.** Sections, backgrounds, images and grids span the full viewport width (edge to edge). NO centered `max-width: 1200px` box with white margins around everything. Text columns may have a sensible measure, but they live inside a full-bleed composition (asymmetric grids, text aligned to a column of a full-width grid, etc.). Side paddings are small and proportional (e.g. `clamp(16px, 3vw, 48px)`), not a narrow box.
2. **NO forms, NO inputs, NO data collection** (client must not become a personal-data operator). No contact forms, no newsletter, no "callback" widgets, no analytics/cookies. Contact actions = `mailto:ol-prof@mail.ru` and `tel:` links only.
3. **Not "AI slop".** Forbidden: purple/blue gradients, glassmorphism, grids of identical rounded cards with emoji/icons, "Unlock / Elevate / Seamless" style copy, generic hero "headline + subtitle + two buttons centered", stock 3D blobs, random glow everywhere, Inter-on-white-with-everything-centered. Each variant needs a real design idea: deliberate typography, its own grid, contrast in scale, real content.
4. **Russian copy only** (use texts below; you may shorten/rephrase but keep facts). Proper typography: «ёлочки», em dash —, non-breaking spaces after short prepositions where reasonable.
5. **Responsive:** must look intentional at 1920, 1440, 1024, 768, 390 px widths. No horizontal scroll.
6. **Static, self-contained:** one `index.html` + `style.css` (+ optional `script.js`) per variant folder. Vanilla JS only, no build step, no npm. Google Fonts via `<link>` allowed (Cyrillic subset required!). Images from `../../assets/img/`.
7. Respect `prefers-reduced-motion` in animated variants.
8. Placeholders for unknown data are written as visible but tidy, e.g. `+7 (343) 000-00-00` and marked in HTML with a comment `<!-- TODO: client data -->`. Don't invent fake numbers of clients/years as facts — if you use stats, use only facts below or mark as TODO.

## Content (source of truth)

**Brand:** ОЛ-Проф (ООО «ОЛ-Проф»). Descriptor: Системный интегратор.
**Founder:** Николай Марусан, основатель компании. Photo: `founder.jpg`.
**E-mail:** ol-prof@mail.ru
**Phone:** TODO (placeholder `+7 (343) 000-00-00`)
**Region:** Екатеринбург и Свердловская область (projects also in central Russia).

**About (rewritten):**
Проектируем и строим слаботочные и инженерные системы под ключ: волоконно-оптические линии связи, структурированные кабельные сети, видеонаблюдение, контроль доступа и ограждение территорий. Работаем с современным оборудованием, качественными материалами и собственными специалистами. Приедем на объект, оценим задачу и предложим решение в рамках наших компетенций.

**Services (3 groups):**
1. Информационные технологии — сети передачи данных; волоконно-оптические линии связи (ВОЛС); структурированные кабельные системы (СКС); информационная инфраструктура.
2. Инженерные системы — системы видеонаблюдения; системы контроля и управления доступом (СКУД); ограждение территорий.
3. Сервис — поддержка внедрённых решений; сервисное обслуживание.

**Work process (you may use, it's our proposal):** Выезд и обследование объекта → Проект и смета → Монтаж и пусконаладка → Сдача и сервис.

**Cases:**
- **ИнтерТелеКом** — оператор связи, п. Гагарский, Белоярский район, Свердловская обл. Спроектировали и построили сеть передачи данных по технологии GPON. Первые абоненты подключены в декабре 2015 года; далее — расширение сети на п. Малые Брусяны и п. Гусево. Долгосрочное сотрудничество.
- **Видеонаблюдение для сети объектов** — с этого проекта компания начала работу. За год оснастили системами видеонаблюдения 12 объектов в центральной России, используя опыт команды в ВОЛС и СКС.

Facts usable as numbers: 2015 (first GPON subscribers), 12 objects in a year, 3 service directions, 3 partners.

**Partners:** Macroscop (video analytics software), RusGuard (access control), NAG (network equipment). Logos: `partner-macroscop.png`, `partner-rusguard.png`, `partner-nag.jpg` (white-ish backgrounds — handle with care, e.g. grayscale + `mix-blend-mode: multiply` on light, or text wordmarks on dark).

**Navigation:** Услуги · Проекты · О компании · Партнёры · Контакты (anchors on one page). Blog exists on old site but skip it.

**Primary CTA:** «Обсудить проект» → `mailto:ol-prof@mail.ru?subject=Запрос с сайта`. Secondary: phone link.

## Images (`assets/img/`)
- `hero-network.jpg` — network/server equipment
- `fiber.jpg` — fiber optics (large, good for hero)
- `cctv.jpg` — CCTV camera installation
- `integrated.jpg` — integrated systems
- `audit.jpg` — audit/commercial
- `service.jpg` — service work
- `founder.jpg` — founder photo
Images are stock-ish and of mixed quality — treat them deliberately (duotone, grayscale, crop, overlay) so they fit the variant. It's fine to rely on typography/graphics more than photos.

## Sections (homepage)
Header/nav → Hero → Services → Process → Cases → About/Founder → Partners → Contacts/footer (mailto, tel, region, © ООО «ОЛ-Проф», 2026). Variants may reorder/merge, but all content must be present.

## The 4 directions

| # | Folder | Name | Palette | Motion |
|---|---|---|---|---|
| 1 | `variants/v1-blueprint` | «Чертёж» | Light: paper off-white, ink dark blue/black, thin technical lines, one red-orange mark accent | None (static). Maybe CSS hover only |
| 2 | `variants/v2-fiber` | «Оптоволокно» | Dark near-black, light pulses in cold cyan/white along lines | Rich: canvas/SVG light pulses travelling along fiber lines in hero, scroll-reveal |
| 3 | `variants/v3-industrial` | «Индустриальный» | Graphite + signal yellow (like cable marking / safety), white | Moderate: scroll-triggered reveals, counters, horizontal marquee |
| 4 | `variants/v4-editorial` | «Редакционный» | White/warm white + black + one accent (e.g. deep green or ultramarine) | None. Pure typography and layout |
