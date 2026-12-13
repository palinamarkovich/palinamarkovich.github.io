/* Контент сайта. cover — цифра для обложки карточки, пока нет картинок (взята из Results кейса).
    Тексты дословно из main: /Users/palinamark/portfolio/site/index.html (v146)
   и content/experience.md (draft v5). Последний экран main (About, красный) сюда не переносится.
   Картинки лежат в ../site/assets. TODO-места отмечены комментариями. */
window.PORTFOLIO = {
  name: "Palina Markovich",
  role: "Product & web designer",
  status: "Available",
  intro: "I’m a product & web designer from Wroclaw, Poland, with 2+ years of making things that grow on you",
  links: {
    mail: "mailto:polinamark2003@gmail.com",
    telegram: "https://t.me/bonovita",
    cv: "https://palinamarkovich.github.io/cv/"   // старая страница-резюме, теперь по адресу /cv/
  },
  /* ключ Web3Forms для письма в левой панели: публичный, письма приходят на почту, к которой он привязан */
  formKey: "e96696df-efac-4ef8-a031-5de729d457dc",
  /* About me: строже и профессиональнее, чем в main (переписано 02.12.2026, факты из опыта и отзывов)
     TODO: фото для красной полосы при наведении — добавить в пункт img: "about/approach.jpg" (кадр 3:2) */
  meet: [
    { kicker: "Approach", label: "Problem first, screens second.", sub: "Every layout decision traces back to a user task or a business goal, and I can explain why it is there." },
    { kicker: "Focus", label: "Interfaces where structure matters.", sub: "Complex flows, navigation, design systems, and websites that have to carry a clear visual idea." },
    { kicker: "Craft", label: "Character first, then detail.", sub: "I define what a product should feel like, then carry it through states, edge cases and responsive layouts." },
    { kicker: "Working style", label: "Several projects, one focus.", sub: "At Hotburo I ran 3–4 client projects at a time and kept the hardest problem open until a solution held up." },
    { kicker: "AI in the process", label: "A tool for faster iterations.", sub: "AI speeds up research and prototyping. I test ideas in code with Claude Code before they turn into mockups." },
    { kicker: "Collaboration", label: "Direct and handoff-ready.", sub: "I work with clients and developers directly in English, Russian and Polish, and hand over files a team can build from without a walkthrough." }
  ],

  /* опыт: point = [заголовок, текст, [[подпись ссылки, href], ...]] */
  experience: [
    {
      period: "September 2024 – Present",
      company: "Freelance",
      role: "UI/UX Designer, alongside other roles",
      imgs: [["img/freelance-xp-4.avif?v=2"]],   // одно фото: приложение Rush и сайт ORSY. Были ещё freelance-xp.jpg (слайды Milda), freelance-xp-2.jpg?v=2 (приложение с котом) и freelance-xp-3.jpg (сайт студии)
      points: [
        ["Creative projects for an art director.", "5+ projects since 2024: she hands over part of her client work, I lead it from brief to handoff, and she reviews the key decisions. Expressive websites, landing pages and brand identity concepts, including a design studio’s own site we’re now building for Awwwards."],
        ["Personnel Medic.", "I redesigned a private clinic’s website for its patients in Polish, Russian and Ukrainian, with a clearer way to book a visit and WCAG AA contrast. On mobile it passes Core Web Vitals for real visitors (LCP 1.7 s).", [["See case ↓", "#case-personnel-medic"]]],
        ["Artist website.", "I designed a portfolio site for an artist together with a frontend developer, and made later changes in code myself. The interface steps back, so the paintings carry all the color.", [["See case ↓", "#case-artist-website"], ["Website ↗", "https://lana-markovich.github.io/"]]],
        ["Also:", "sales decks for Milda, a product supplier, and WeExpert, a Wrocław company that helps freelancers work legally in Poland. Mobile versions of D5Cash crypto wallet pages."]
      ]
    },
    {
      period: "October 2026 – December 2026",
      company: "Digital Impact Technology",
      role: "Product Designer, AI products",
      img: "img/dit-xp.avif?v=3",   // без чёрных полей по бокам, 1070×964   // мем с NDA; если убрать фото, вернуть cover: "NDA" — серая плашка с надписью
      intro: "I designed a desktop app for working with AI models privately. Details are under NDA, so this is the shape of the work.",
      points: [
        ["Product thinking.", "I owned design decisions end to end, from spotting and prioritizing UX problems to shipping the fix, and took on product tasks together with the manager."],
        ["UX audits.", "I went through the app’s flows, found where people got stuck and turned it into a prioritized list of fixes that I then designed."],
        ["Interfaces for AI.", "I designed how people run several chats and AI agents side by side, and how a project’s settings fit together."],
        ["Ideas tested in code.", "I prototyped in Claude Code, so a hypothesis met real behavior before it turned into static mockups."]
      ]
    },
    {
      period: "March 2026 – July 2026",
      company: "Hotburo",
      role: "UI/UX Designer, part-time",
      // несколько фото: сменяют друг друга, пока строка проезжает через кадр; [файл, точка кадрирования]
      imgs: [["img/hotburo-xp-2.avif", "50% 50%"]],   // одно фото — второе; первое было hotburo-xp.webp, "45% 50%"
      intro: "At a design studio, I ran 3–4 client projects at a time: some solo, some in a team, talking to clients directly in English and Ukrainian.",
      points: [
        ["Raccoonline.", "I designed the landing page and a full messenger (40+ screens) for a Web3 privacy ecosystem in one visual language, on mobile, desktop and web.", [["See case ↓", "#case-raccoonline"]]],
        ["HoloHoard.", "I audited the navigation of a trading card platform and added 20+ components to its design system as the catalog grew.", [["See case ↓", "#case-holohoard"]]],
        ["Also:", "promo landing pages, mobile apps and corporate websites."]
      ]
    },
    {
      period: "",
      company: "Internships & education",
      img: "img/internships-xp.avif",
      role: "",
      points: [
        ["Internship: game server management platform.", "I designed new desktop and mobile screens, dashboards and flows inside an existing design system.", [["Certificate ↗", "https://palinamarkovich.github.io/certificates/Palina_Markovich_Matseboss.pdf"]]],
        ["Internship: Maximilian Courses.", "I designed onboarding screens for mobile apps and roll-up banners with a mentor’s feedback."],
        ["UX/UI course with Alice K.", "I learned research, wireframing, prototyping, UI and design systems on practice projects for mobile and web.", [["Certificate ↗", "https://palinamarkovich.github.io/certificates/Polina_Markovich_Alice_K.pdf"]]]
      ]
    }
  ],

  /* экран «How I work» между опытом и кейсами */
  approach: "I transform complex workflows into intuitive, user-centered interfaces that enhance efficiency and satisfaction and base my design decisions on data and user experience analytics",

  /* полные кейсы */
  cases: [
    {
      id: "case-raccoonline",
      cover: ["40+", "screens in the messenger"],
      name: "Raccoonline",
      logo: { img: "logos/raccoonline.avif" },   // с сайта проекта
      kind: "Commercial project",
      tags: ["Landing page", "Messenger", "Cross-platform", "Web3"],
      title: "One visual language for a Web3 privacy ecosystem",
      titleCase: "One visual language<br>for a Web3 privacy ecosystem",   // внутри кейса — перенос после «language»
      tldr: "I designed the landing page and a full messenger with 40+ screens, and they now share one visual language with the VPN app.",
      cardImg: "img/raccoonline-card.avif?v=1",   // обложка карточки на главной и в All works, 1230×1350 (на всю высоту карточки)
      img: "img/raccoonline-cover.avif?v=2",   // обложка карточки, 1254×1140
      imgAlt: "Raccoonline landing page, messenger and VPN app screens",
      /* две вертикальные картинки на странице кейса: [путь, какую часть кадра показать] */
      imgs: [["img/raccoonline-case-1.avif?v=4", "50% 50%", "Raccoonline landing page on a laptop held in hand"], ["img/raccoonline-case-2.avif", "52% 50%", "Raccoonline VPN app: connection and pricing screens"]],
      wide: ["img/raccoonline-wide.avif", "50% 50%", "Raccoonline wallet: balance screen on a phone in hand and transaction lists"],   // фото на всю ширину после Decisions, в своих пропорциях
      meta: [["Client", "Raccoonline, Web3"], ["Year", "2026"], ["My role", "UI/UX Designer"], ["Scope", "Landing page, messenger, VPN app features"], ["Team", "UI/UX designer, product designer, client"]],
      problem: "The brand was getting a new visual language, and its products had to read as one ecosystem. The landing page had to explain a complex idea (privacy and decentralization) quickly and with character. The messenger existed only as a few mobile screens, and the VPN app had to grow new features without breaking existing flows.",
      decisions: [
        ["Landing page as the style foundation.", "I worked directly with the client on a dark tech look: black with blue accents, glow effects, geometric shapes and tech graphics. The raccoon became a full character that appears across the landing page blocks and interacts with the graphics."],
        ["Full messenger, on every platform.", "Starting from a few existing mobile screens, I designed the rest of the product, 40+ screens: chats, settings, all interface states, the desktop app and the full web version, in the landing page’s visual language."],
        ["VPN app extension.", "Together with a product designer, I added new features to the app, fitting them into existing flows so the product stayed simple to use."]
      ],
      results: { text: "Three products — the landing page, the messenger (40+ screens on mobile, desktop and web) and the VPN app — now share one visual language and read as one product family." },
      tradeoff: [
        ["Character vs. readability.", "The bold, dark landing style couldn’t move into a messenger as is: people read long chats there every day. So I split the roles. Brand character lives in the accents, illustrations and empty states. Chats and settings stay calm and readable: a grotesque carries the interface, and the pixel font appears only as an accent."]
      ],
    },
    {
      id: "case-personnel-medic",
      cover: ["1.7 s", "LCP on mobile"],
      name: "Personnel Medic",
      logo: { img: "logos/personnelmedic.avif" },   // с сайта проекта
      kind: "Commercial project",
      tags: ["UX audit", "Website redesign", "Accessibility", "Healthcare"],
      title: "Clinic’s website<br>in three languages",   // перенос: заголовок в две строки
      tldr: "I redesigned the site: two new languages, a clearer way to book a visit, and it passes Core Web Vitals on mobile.",
      cardImg: "img/personnel-medic-card.avif?v=1",   // обложка карточки на главной и в All works, 1230×1350 (на всю высоту карточки)
      img: "img/personnel-medic-cover.avif?v=3",   // обложка карточки, 1254×1140. Цифры — PageSpeed 29.11.2026, Chrome UX Report
      imgAlt: "Personnel Medic logo over a doctor in navy scrubs checking a smartwatch",
      imgs: [["img/personnel-medic-8.avif", "50% 50%", "Personnel Medic telemedicine page on desktop and the native-language section on mobile"], ["img/personnel-medic-7.avif", "50% 50%", "Personnel Medic specialist cards with prices"]],
      imgsMid: [["img/personnel-medic-6.avif", "50% 50%", "Personnel Medic call booking flow: specialist and time selection"], ["img/personnel-medic-5.avif", "50% 50%", "Personnel Medic pricing packages, test cards and the mobile home screen in hand"]],   // ряд после Decisions
      wide: ["img/personnel-medic-wide.avif?v=3", "50% 50%", "Personnel Medic native-language section on a tablet held in hands"],   // 16:9
      wideLast: true,   // длинное фото в самом конце, после Tradeoff
      meta: [["Client", "Personnel Medic, a Wrocław clinic"], ["Year", "2025"], ["My role", "Lead Product Designer"], ["Scope", "UX audit, redesign, two new language versions"], ["Team", "Designer, product manager"]],
      problem: "The clinic’s website was in Polish only, while many of its patients speak Russian or Ukrainian. Booking a visit was hard to find, and heavy 3D assets slowed the site down.",
      decisions: [
        ["Audit first.", "I ran a UX audit and competitor research before any redesign."],
        ["Two new languages.", "I added Russian and Ukrainian versions of the site."],
        ["A clearer way to book.", "I split the CTA into a booking pop-up and a visible phone number."],
        ["Accessible and fast.", "I raised contrast to WCAG AA and optimized the heavy 3D assets."]
      ],
      results: {
        stats: [["1 → 3", "languages on the site"], ["1.7 s", "LCP on mobile"], ["0", "layout shift (CLS)"]],
        text: "For real visitors on mobile, the site passes Core Web Vitals."
      },
      tradeoff: [
        ["Speed first.", "I simplified the heavy 3D graphics, and the site now passes Core Web Vitals on mobile."],
        ["Two ways to book.", "A booking pop-up and a phone number: patients who prefer to call can book too."],
        ["Improve the existing site.", "I improved the existing site step by step: smaller changes and a faster, safer launch for a working clinic."]
      ],
      link: ["Personnel Medic website ↗", "https://personnelmedic.pl"]
    },
    {
      id: "case-holohoard",
      cover: ["20+", "new components in the design system"],
      name: "HoloHoard",
      logo: { img: "logos/holohoard.avif", bg: "#000" },   // с сайта проекта
      kind: "Commercial project",
      tags: ["UX audit", "Design system", "Mobile & Web"],
      title: "Making a growing card catalog easy to navigate",
      tldr: "I audited the navigation, restructured it and added 20+ components to the design system, so new features fit without breaking the product.",
      cardImg: "img/holohoard-card.avif?v=1",   // обложка карточки на главной и в All works, 1230×1350 (на всю высоту карточки)
      img: "img/holohoard-cover.avif?v=3",   // обложка карточки, 1012×920 (пропорция 1254×1140)
      imgAlt: "HoloHoard logo above the card catalog on desktop and a card page on mobile",
      imgs: [["img/holohoard-case-1.avif", "50% 50%", "HoloHoard set page on desktop and a card page on mobile"], ["img/holohoard-case-2.avif", "50% 50%", "HoloHoard card collection screens on mobile"]],
      wide: ["img/holohoard-wide-2.avif", "50% 0%", "HoloHoard UI kit: cards and collections, 9 component families and 57 variants"],   // UI-кит целиком
      meta: [["Client", "HoloHoard, trading cards"], ["Year", "2026"], ["My role", "Lead UI/UX Designer"], ["Scope", "UX audit, navigation, design system"], ["Team", "Designer, developer, client"]],
      problem: "The product was growing: new card series and catalogs, and more data per card. The interface had no unified style system, and navigation through large catalogs was getting hard to follow.",
      decisions: [
        ["Audit first.", "I audited the existing navigation to find where users got lost between games, sets, cards and their own collection."],
        ["Clearer navigation.", "Based on the audit, I restructured the menu, tabs, breadcrumbs and section structure, so users move between games, sets, cards and their own collection without getting lost."],
        ["Filtering and sorting across the whole catalog.", "I designed filters and sorting for every key card parameter, so collectors can quickly narrow down large catalogs. The filters adapt from a wide desktop layout to a small screen."],
        ["20+ new components.", "I added components and variants for every state the new features needed, and extended tokens for colors, typography and spacing, so mobile and web draw from one source."]
      ],
      results: {
        stats: [["20+", "new components in the design system"], ["1", "token system for mobile and web"]],
        text: "Navigation restructured across games, sets, cards and collections. New features now fit into the product without breaking its visual language."
      },
      tradeoff: [
        ["Extend the design system.", "I extended the existing design system, so everything users already knew kept working."],
        ["Consistency over novelty.", "New components follow the old patterns, even where I’d design them differently."]
      ],
      link: ["HoloHoard website ↗", "https://holohoard.app"]
    },
    {
      id: "case-artist-website",
      cover: ["14", "works in one place"],
      name: "Artist website",
      logo: { img: "logos/artist.svg?v=2", bg: "#6a4bc4", scale: .62 },   // монограмма sm с её сайта — белая на фиолетовом, как ирисы на обложке; поле дополнено до квадрата, чтобы знак не обрезался
      kind: "Commercial project",
      tags: ["Website", "Art direction", "Motion design"],
      title: "Home for an artist’s work, where the paintings carry the color",
      titleCase: "Home for an artist’s work,<br>where the paintings<br>carry the color",   // внутри кейса — ровно три строки
      tldr: "I designed and art-directed the site, built it with a frontend developer and keep it updated in code myself.",
      cardImg: "img/artist-card.avif?v=1",   // обложка карточки на главной и в All works, 1230×1350 (на всю высоту карточки)
      img: "img/artist-cover.avif?v=5",   // обложка карточки, 1254×1140: размытая картина с лодками, по центру — первый экран сайта с работами и именем. Если подтвердится, вернуть «helped attract recruiters and new commissions»
      imgAlt: "Sviatlana Markovich website: a list of artworks and her name over an impressionist painting of boats",
      imgs: [["img/artist-cover.avif?v=5"], ["img/artist-mobile.avif", "50% 50%", "Mobile pages of the artist website: decor, her education, about and paintings"]],   // второе фото — мобильные экраны сайта
      meta: [["Client", "Sviatlana Markovich, artist"], ["Year", "2025"], ["My role", "Lead Designer"], ["Scope", "Website design, later updates in code"], ["Team", "Designer, frontend developer"]],
      problem: "Her work was scattered across Behance and Instagram, with no single place that showed its full range in her own visual voice and presented the services she offers. The site had to present very different mediums without the interface competing with the art.",
      decisions: [
        ["One home for every medium.", "I brought her work from Behance and Instagram into one site: her story, the mediums she works in, a gallery, a portfolio and her services."],
        ["The art carries the color.", "Light brutalism keeps the interface neutral, so every painting keeps its own palette."],
        ["Calm motion.", "Headings appear letter by letter, services open like an accordion, buttons and previews react on hover, and every artwork opens in its own window. The motion sets the mood without pulling focus from the paintings."],
        ["Designed with a developer, kept up by me.", "I designed the site together with a frontend developer and make later changes in code myself."]
      ],
      results: { text: "14 works from 2015–2025 collected in one place: paintings, a hand-painted jacket, a painted dresser, a shopper bag and packaging, each in its own window. Her three services, custom paintings, print design and interior design, now have their own section." },
      video: ["img/artist-site.mp4", "img/artist-site-poster.avif", "Scrolling through the artist website: gallery on the first screen, her story, services, paintings, decor and contacts"],   // запись сайта, курсор убран
      link: ["Artist website ↗", "https://lana-markovich.github.io/"]
    }
  ],

  reviews: [
    {
      name: "Anatoliy Shovkovyi",
      role: "CEO of HotBuro Agency",
      title: "The person I handed the hardest parts of a project to",   // заголовок строки отзыва — до трёх строк
      avatar: "img/review-anatoliy.avif",   // фото из его профиля LinkedIn
      linkedin: "",   // TODO: ссылка на этот отзыв в LinkedIn — Палина пришлёт
      // первый абзац отзыва — крупно, остальные — колонками
      pull: "Palina worked with me at Hotburo as a UI/UX designer, and she quickly became the person I handed the hardest parts of a project to.",
      text: [
        "Her technical command of Figma is the strongest I've worked with — components and variants, auto-layout, variables, interactive prototypes. She uses the tool the way it's meant to be used, and the files she leaves behind are clean enough for any designer or developer to pick up without a handover call.",
        "What stands out most is her UX thinking. She doesn't stop at the happy path: empty states, edge cases, error handling, responsive behaviour, the small interaction details nobody asks about until they're missing. She works through all of it before anyone has to request it, which saves entire rounds of revisions.",
        // TODO: полный текст — в main обрывается на «…which matters a lot in fintech and c...»
        "She's also fast and completely autonomous. I never had to supervise her or chase progress — I'd give her context and a goal, and she'd come back with something considered and finished. She has the confidence to take on unfamiliar, complex problems and figure them out herself."
      ]
    },
    {
      name: "Kirill Sakun",
      role: "Frontend developer",
      avatar: "img/review-kirill.avif",
      title: "Excellent designer-to-dev communication",   // заголовок строки отзыва
      // подзаголовок — остальной текст отзыва
      pull: "Great awareness of design decisions’ cost and very result-oriented. Would like to work on another project together.",
      text: []
    },
    {
      name: "Monika Bernotaviciute",
      title: "Very well received by our team",   // заголовок строки отзыва
      role: "Private Label Development Manager",   // также Product Quality Standards and Compliance Manager, Management
      avatar: "img/review-monolith.avif",   // логотип компании Monolith вписан в круг
      avatarLogo: true,
      // отзыв короткий: первая фраза — крупно (заголовок), остальное — подзаголовком сразу под ней, без «Read full review»
      pull: "Palina delivered the Milda presentation, and it was very well received by our team.",
      sub: "She then went on to create the Ambersea deck, which we presented to 50 sales agents. She was quick to respond and incorporated every change smoothly. Thank you so much for all your help.",
      text: []
    }
  ],

  /* короткие кейсы. TODO: проекты 03 и 04 — Палина пришлёт информацию; картинки ArtPass и Premium Car */
  projects: [
    {
      id: "project-artpass",
      name: "ArtPass",
      logo: { img: "logos/artpass.svg", bg: "#000", scale: .7 },   // знак приложения (CultureGo) из макета; картинка на 30% меньше круга
      kind: "Personal project",
      tags: ["Product from scratch", "UX research", "iOS, Android & Tablet"],
      // в кейсе четыре фото сверху (две строки по два) и одно на всю ширину после Decisions
      imgs: [["img/artpass-4.avif", "50% 50%", "ArtPass profile screen on a phone in hand"], ["img/artpass-2.avif", "50% 50%", "ArtPass checkout and sign-in screens on tablet"], ["img/artpass-3.avif", "50% 50%", "ArtPass ticket selection, contact details and payment on mobile"], ["img/artpass-1.avif", "50% 50%", "ArtPass user persona: Kim, 22, visiting Paris alone"]],
      wide: ["img/artpass-wide.avif", "50% 50%", "ArtPass screens: profile, booking cancellation, filters, date picker and password"],
      meta: [["Product", "ArtPass, art events app"], ["Year", "2025"], ["My role", "Product Designer (solo)"], ["Scope", "Research, IA, user flows, wireframes, UI"]],
      problem: "Booking tickets to exhibitions, concerts and performances is scattered across platforms that each solve only part of the task. The app had to work for very different people, from a student in Warsaw to a 59-year-old tourist in Paris who doesn’t speak French.",
      decisions: "I kept the price and the buy button pinned on the event page and showed every fee upfront at checkout, so nobody books with doubts.",
      results: "A complete product concept from scratch: 5 competitors compared, 3 personas, 4 user flows, 45+ wireframe screens and final UI for iOS, Android and tablet.",
      link: ["Behance case ↗", "https://www.behance.net/gallery/230566407/Mobile-app-Culture-Events"]
    },
    {
      id: "project-premium-car",
      name: "Premium Car Exhibition",
      logo: { img: "logos/spherix.svg", bg: "#fff", scale: .7 },   // знак Spherix из макета, синий на белом круге
      kind: "Personal project",
      tags: ["Landing page", "Desktop & Mobile"],
      imgs: [["img/premium-car-hero.avif", "50% 50%", "Premium Car Exhibition hero: a silver supercar under the headline Experience the World’s Most Exclusive Cars in One Place"],
        ["img/premium-car-devices.avif", "50% 50%", "Premium Car Exhibition on laptop and desktop mockups: subscribe field, ticker lines and the How much? block"]],   // сверху: герой и макеты на устройствах
      imgsMid: [{ video: "img/premium-car.mp4?v=2", poster: "img/premium-car-poster.avif?v=2", alt: "Premium Car Exhibition: the When? / How much? / Where? block, headings scramble into symbols on hover" },
        ["img/premium-car-kit.avif", "50% 50%", "Premium Car Exhibition UI kit, helmet hover states, mobile menu and mobile screens"]],   // после Decisions: видео и UI-кит
      wide: ["img/premium-car-overview.avif", "", "Premium Car Exhibition landing page overview: hero, ticker lines, helmets, reviews and ticket reservation"],
      wideLast: true,   // общий вид лендинга — в самом конце
      meta: [["Project", "Car exhibition landing"], ["Year", "2026"], ["My role", "UI Designer (solo)"], ["Scope", "Concept and UI for desktop and mobile"]],
      problem: "A concept landing page for a premium car exhibition. It had to sell exclusivity and motion through a minimal interface, and still lead visitors step by step to booking a ticket.",
      decisions: "I built the page as a deliberate order of blocks, each with one job: key figures in the hero, then When? / How much? / Where?, who the show is for, a gallery, the helmets that defined eras, reviews and ticket reservation. A “Book ticket” button stays in the header the whole way.",
      results: "A full landing page for desktop and mobile. The hardest part was mobile: the layout is built on dynamic diagonal lines, and I reworked them so text stays readable and the hierarchy holds on small screens.",
      link: ["Behance case ↗", "https://www.behance.net/gallery/242978441/Landing-for-Premium-Car-Exhibition-Desktop-and-Mobile"]
    }
  ]
};
