/* All website content lives here, so it can be edited without touching layout code. */
window.EVO = {
  brand: {
    name: 'EVOTRONE',
    logo: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/n5Zdzb5DoGffr4WC/chatgpt-image-jun-18-2026-06_21_11-pm-NImCSsFIFFcANOKb.png',
    email: 'evotroneautomation@gmail.com',
    address: 'Philippines 4500',
    hours: 'Monday – Saturday, 9:00 AM – 6:00 PM (GMT+8)',
    response: 'Most inquiries receive a response within 24 hours.',
    tagline: 'AI Executes. We Strategize. Businesses Grow.',
    store: 'https://evotrone.com',
    socials: [
      { name: 'Instagram', url: 'https://www.instagram.com/evotrone/', icon: 'ig' },
      { name: 'LinkedIn', url: 'https://www.linkedin.com/company/evotrone', icon: 'in' },
      { name: 'X', url: 'https://x.com/evotronearbale', icon: 'x' },
      { name: 'Threads', url: 'https://www.threads.com/@evotrone', icon: 'th' },
      { name: 'YouTube', url: 'https://www.youtube.com/@Evotrone', icon: 'yt' }
    ]
  },

  home: {
    eyebrow: 'Automate Your Business Today',
    title: ['We Build,', 'Audit &', 'Deploy'],
    lead: 'We leverage AI-assisted development (Vibe Coding) to build intelligent AI agents faster, then rigorously audit, test, optimize, and validate every solution before deployment, delivering secure, reliable, and scalable automation for your business.',
    whyEyebrow: 'Why Choose Evotrone',
    whyTitle: 'Production-Ready AI Automation Built for Business Growth',
    whyText: 'We build custom AI agents, workflow automation, AI chatbots, and AI-powered business systems that eliminate repetitive work, improve productivity, and help your business scale. Every solution is audited, tested, optimized, and validated before deployment.',
    pillars: [
      { icon: 'agent', title: 'Custom AI Agents', text: 'Build intelligent AI agents that automate business processes, answer customer inquiries, manage tasks, and integrate with your existing software.' },
      { icon: 'flow', title: 'Workflow Automation', text: 'Automate repetitive workflows with n8n, Make.com, Zapier, and custom AI integrations that save time, reduce costs, and improve operational efficiency.' },
      { icon: 'shield', title: 'AI Audit & Quality Assurance', text: 'Algorithmic validation steps that catch formatting errors and duplicate entries before they reach your database.' }
    ],
    infraEyebrow: 'AI Automation Infrastructure',
    infraTitle: 'Build Once. Automate Forever.',
    stats: [
      { value: 24, suffix: '/7', label: 'AI Agents Running' },
      { value: 100, suffix: '+', label: 'Automation Possibilities' },
      { value: null, text: 'End-to-End', label: 'Business Workflows' }
    ],
    ctaEyebrow: 'Start Automating Today',
    ctaTitle: 'Your Team Shouldn\'t Be Copy-Pasting Data.',
    ctaText: 'Every hour spent on manual tasks is time lost on revenue-generating work. Our AI automation systems connect your software, automate repetitive workflows, qualify leads, manage customer communication, and operate 24/7, without adding more staff.'
  },

  tools: ['n8n', 'Make.com', 'Zapier', 'Claude', 'ChatGPT', 'Gemini', 'Manus AI', 'ElevenLabs', 'CapCut Pro', 'Opus Clip', 'NotebookLM', 'WordPress', 'Elementor', 'Hostinger AI', 'Google Workspace', 'CRM APIs'],

  servicesIntro: {
    eyebrow: 'AI Automation Services',
    title: 'AI Automation Services That Save Time, Reduce Costs & Scale Your Business',
    text: 'At Evotrone, we design, build, and manage intelligent AI systems that automate repetitive work, generate qualified leads, improve customer support, and streamline business operations. Our team combines AI with human expertise to deliver reliable automation solutions tailored to your business.',
    stats: [{ value: 100, suffix: '+', label: 'Successful AI Automations Delivered' }, { value: 24, suffix: '/7', label: 'Business Automation Running' }],
    archEyebrow: 'Integration Capabilities',
    archTitle: 'Our core architectures',
    archText: 'We build direct, hard-coded pipelines that bypass fragile third-party middleware. Your operational data moves securely, instantly, and silently.',
    arch: [
      { title: 'AI Workflow Automation', text: 'Eliminate repetitive tasks with custom AI automation that connects your CRM, emails, databases, and business applications into one intelligent workflow. Save time, reduce operational costs, and increase team productivity.' },
      { title: 'Custom AI Agents', text: 'Build intelligent AI agents that work around the clock to answer customer inquiries, qualify leads, automate internal tasks, and support your team. Secure, scalable, and customized for your business.' }
    ],
    sysEyebrow: 'System Architecture',
    sysTitle: 'Intelligent AI Systems. Real Business Growth.',
    sysText: 'Whether you need AI lead generation, chatbot development, SEO automation, website development, or YouTube automation, Evotrone delivers end-to-end AI solutions designed for measurable results.',
    ctaEyebrow: 'Start Your AI Transformation',
    ctaTitle: 'Ready to Automate Your Business?',
    ctaText: 'Stop wasting time on repetitive work. Let Evotrone build an AI-powered system that works around the clock so you can focus on growing your business.'
  },

  services: [
    { slug: 'ai-automation', icon: 'flow', name: 'AI Automation', title: 'Build AI Automation Systems That Run Your Business Smarter', text: 'EVOTRONE creates intelligent automation ecosystems powered by AI Agents, n8n, Make, Zapier, and advanced integrations, helping businesses eliminate repetitive work, accelerate operations, and scale efficiently.', bullets: ['Custom n8n / Make.com / Zapier workflows', 'Claude & ChatGPT-powered AI agents', 'CRM, email, database and app integrations', 'Monitoring, documentation and bug fixes'], pricing: 'automation' },
    { slug: 'ai-lead-generation', icon: 'magnet', name: 'AI Lead Generation Systems', title: 'Generate More Qualified Leads with AI-Powered Automation', text: 'Stop wasting time on manual prospecting. EVOTRONE builds intelligent AI Lead Generation Systems that automatically capture, qualify, nurture, and convert leads across your website, social media, email, and CRM. Our AI-powered workflows help businesses generate consistent opportunities while reducing manual work and increasing conversion rates.', bullets: ['Automated lead capture from multiple sources', 'AI lead qualification & scoring', 'Appointment booking & sales notifications', 'Automated nurture campaigns'], pricing: 'leads' },
    { slug: 'ai-chatbot-development', icon: 'chat', name: 'AI Chatbot Development', title: 'Why Your Business Needs an AI Chatbot', text: 'Customers expect immediate responses. Every missed message or delayed reply can result in lost revenue. Our AI chatbots work around the clock to ensure every inquiry is answered quickly and accurately.', bullets: ['Custom AI chatbot trained on your business', 'Website, Messenger & WhatsApp deployment', 'FAQ automation and lead capture', 'CRM, calendar & email integration'], pricing: 'chatbot' },
    { slug: 'ai-website-development', icon: 'web', name: 'AI Website & App Development', title: 'Build Smarter Websites & Applications Faster with AI', text: 'We combine the latest AI development platforms with experienced human strategy to design, build, and launch professional websites and web applications in days instead of months.', bullets: ['Mobile-first, conversion-optimized design', 'WordPress Elementor, Hostinger AI or custom code', 'Booking, CRM and AI chatbot built in', 'Custom web & mobile apps'], pricing: 'website' },
    { slug: 'ai-seo-geo-optimization', icon: 'search', name: 'AI SEO/GEO Optimization', title: 'Dominate Search with AI-Powered SEO & Generative Engine Optimization (GEO)', text: 'Increase your organic visibility, rank higher on Google, and become the preferred source for AI-powered search experiences. Our AI SEO & GEO Optimization service combines human expertise with industry-leading SEO platforms to improve search rankings, technical performance, content authority, and visibility across Google Search, AI search engines, and Large Language Models (LLMs) like ChatGPT, Gemini, Claude, and Perplexity.', bullets: ['Technical SEO audit & website crawl', 'Keyword & competitor research', 'GEO: visibility in ChatGPT, Gemini, Claude & Perplexity', 'Monthly reporting & roadmap'], pricing: 'seo' },
    { slug: 'ai-video-youtube-automation', icon: 'play', name: 'AI Video & YouTube Automation', title: 'AI Video Editing & YouTube Faceless Video Automation Services', text: 'Scale your YouTube business with AI-powered video editing, voice generation, automation, and channel management. We create professional faceless YouTube videos optimized for growth using CapCut Pro, ElevenLabs, and AI-powered production workflows.', bullets: ['Faceless video production', 'ElevenLabs AI voice-overs', 'Thumbnails, subtitles & motion graphics', 'YouTube SEO & channel management'], pricing: 'youtube' },
    { slug: 'ai-auto-clip-video', icon: 'clip', name: 'AI Auto Clip Video', title: 'Transform Long Videos into High-Performing Short-Form Content Using AI', text: 'Scale your content production with AI-powered video clipping and automation. Our AI Auto Clip Video System converts podcasts, webinars, interviews, YouTube videos, training sessions, and long-form content into engaging short-form videos optimized for Facebook Reels, Instagram Reels, TikTok, YouTube Shorts, LinkedIn, and X (Twitter). Using Opus Clip AI and Google AI (NotebookLM), we identify the most engaging moments, generate captions, summarize content, and produce ready-to-publish clips that increase reach, engagement, and audience growth.', bullets: ['Auto-detect highlights & reframe', 'Captions and summaries with AI', 'Auto-publish to Reels, TikTok & Shorts', 'Daily short-form output'], pricing: 'clips' }
  ],

  solutions: {
    eyebrow: 'Solutions',
    title: 'AI Solutions That Eliminate Manual Work and Accelerate Business Growth',
    text: 'Transform your operations with intelligent automation, AI agents, SEO, websites, chatbots, and content systems designed to save time, reduce costs, and scale your business.'
  },

  pricingIntro: {
    eyebrow: 'Pricing',
    title: 'Fast, reliable automation production on-demand',
    text: 'From consulting and strategy development to implementation and support, our comprehensive services can help your business thrive.'
  },
  pricing: {
    automation: { label: 'AI Automations', packages: [
      { name: 'Starter AI Automation Service', tag: 'Automate Your Business Easily', price: 21350, path: '/starter-ai-automation-service', features: ['Up to 2 active automations', 'Custom n8n workflows', 'Claude Pro workflow development', 'Workflow monitoring & documentation', 'Bug fixes & email support', 'Delivery in 2–5 business days'] },
      { name: 'AI Automation Growth Membership', tag: 'Automate More, Grow Faster', price: 42700, path: '/ai-automation-growth-membership', popular: true, features: ['Up to 5 custom automations', 'n8n, Make.com & Claude Pro', 'Advanced integrations', 'Monitoring & performance optimization', 'Priority support', 'Delivery in 2–5 business days'] },
      { name: 'Enterprise Automation Membership', tag: 'Unlimited Robust Business Integrations', price: 91500, path: '/enterprise-automation-membership', features: ['Unlimited active automations', 'n8n, Make & Zapier', 'Advanced Claude Pro & AI agents', 'Custom API integrations', 'Automation strategy sessions', 'Priority support & top-notch security'] }
    ]},
    leads: { label: 'AI Lead Generation', packages: [
      { name: 'Lead Generation – Starter', tag: 'For solopreneurs & small businesses', price: 21350, path: '/ai-lead-generation-system-starter-package', features: ['Lead capture from up to 3 sources', 'Qualification & CRM integration', 'Appointment booking', 'Sales notifications', '7-day automated nurture campaign', 'Monthly optimization reviews'] },
      { name: 'Lead Generation – Enterprise', tag: 'Advanced AI-powered lead generation', price: 91500, path: '/ai-lead-generation-system-enterprise-package', popular: true, features: ['Advanced AI lead qualification', 'Multichannel outreach (email, SMS, social)', 'Predictive lead scoring', 'Real-time analytics & dashboards', 'A/B testing', 'Dedicated account manager, 24/7 support'] }
    ]},
    chatbot: { label: 'AI Chatbot', packages: [
      { name: 'AI Chatbot – Starter', tag: 'For startups & small businesses', price: 21350, path: '/ai-chatbot-solution-starter-package', features: ['Custom AI chatbot', 'Website integration', 'FAQ automation & lead capture', 'Up to 20 conversation flows', 'Analytics', 'Delivery in 2–5 business days'] },
      { name: 'AI Chatbot – Growth', tag: 'AI-driven automation for growing businesses', price: 42700, path: '/ai-chatbot-development-growth-package', popular: true, features: ['Advanced AI assistant', 'Multi-step conversations', 'CRM integration & calendar booking', 'Email automation', 'Lead qualification', 'Delivery in 3–7 business days'] },
      { name: 'Enterprise AI Chatbot', tag: 'Tailored enterprise-grade solutions', price: null, priceLabel: 'Custom', path: '/enterprise-ai-automation-package', features: ['Multiple AI agents', 'Omnichannel deployment', 'Advanced security', 'Custom integrations', 'Dedicated support', 'Free 30-min consultation'] }
    ]},
    website: { label: 'AI Website & App', packages: [
      { name: 'Starter Website Package', tag: 'For startups & small businesses', price: 19000, path: '/ai-website-starter-package', features: ['Up to 6 custom pages', 'Mobile-responsive design', 'Basic SEO setup', 'Contact form & Google Analytics', 'SSL & domain connection', '2 rounds of revisions'] },
      { name: 'Growth Website Package', tag: 'Scalable AI-powered website', price: 51148, path: '/ai-website-growth-package', popular: true, features: ['Up to 8 custom pages', 'Blog setup', 'CRM integration & booking system', 'Smart AI chatbot', 'Advanced SEO configuration', 'Performance optimization'] },
      { name: 'AI Website & App Enterprise', tag: 'AI-powered web & app solutions', price: 76722, path: '/ai-website-and-app-enterprise-package', features: ['Custom applications', 'Advanced integrations', 'Security hardening', 'Robust admin interface', 'Priority & after-sales support', 'Delivery in 2–8 weeks'] }
    ]},
    seo: { label: 'AI SEO / GEO', packages: [
      { name: 'AI Starter SEO & GEO', tag: 'For startups & small businesses', price: 35000, path: '/starter-seo-and-geo-package', features: ['Complete SEO audit', 'Crawl up to 100 pages', 'Up to 50 keywords researched', '2 competitor analysis', 'GEO optimization', '30-day SEO roadmap'] },
      { name: 'AI Growth SEO & GEO', tag: 'Boost rankings and traffic', price: 73200, path: '/ai-growth-seo-and-geo-package', popular: true, features: ['Advanced technical SEO', 'Crawl up to 1,000 pages', 'Content gap & competitor insights', 'GEO & AI optimization', 'Schema recommendations', 'Monthly monitoring'] },
      { name: 'AI Enterprise SEO & GEO', tag: 'Comprehensive SEO & geo-optimization', price: 152500, path: '/ai-enterprise-seo-and-geo-package', features: ['Unlimited website crawls', 'Multi-location SEO strategy', 'Ongoing optimization', 'Dedicated SEO dashboard', 'For brands, eCommerce & SaaS', 'Full reporting'] }
    ]},
    youtube: { label: 'AI Video & YouTube', packages: [
      { name: 'AI Super Novice', tag: 'Kickstart your YouTube channel', price: 42700, path: '/ai-super-novice-youtube-service-package', features: ['Up to 15 edited videos / month', 'Basic YouTube SEO', 'Thumbnails, subtitles, motion graphics', 'CapCut Pro & ElevenLabs included', 'Monthly content planning', 'Faceless channel workflow'] },
      { name: 'AI Swordsman Growth', tag: 'Channel management & growth', price: 94550, path: '/ai-swordsman-youtube-growth-package', popular: true, features: ['Up to 2 channels', 'Tailored video edits monthly', 'Expert thumbnails & SEO', 'Personal account manager', 'Monthly strategy sessions', 'Motion graphics'] },
      { name: 'AI Holy Crusader', tag: 'Full-service video content', price: 143350, path: '/ai-holy-crusader-video-content-service-package', features: ['Up to 4 YouTube channels', '60 high-quality videos / month', 'Advanced YouTube SEO', 'AI video generation', 'Monthly performance reports', 'Priority support'] }
    ]},
    clips: { label: 'AI Auto Clip Video', packages: [
      { name: 'Auto Clip – Starter', tag: 'AI-powered short-form content', price: 36600, path: '/ai-auto-clip-video-starter-packages', features: ['Opus Clip Pro, Google AI Plus, NotebookLM', '400 GB Google Storage', 'Daily AI short videos', 'Auto highlights, captions, reframing', 'Publish to Facebook & Instagram', 'Full optimization'] },
      { name: 'Auto Clip – Growth', tag: 'Automated creation & posting', price: 91500, path: '/ai-auto-clip-video-growth-packages', popular: true, features: ['9–42 reels per week', 'Facebook, Instagram, YouTube, TikTok', 'Automated editing', 'Short & long-form videos', 'Unlimited revisions', 'Analytics & dedicated support'] },
      { name: 'Auto Clip – Enterprise', tag: 'High-volume content for brands', price: 152500, path: '/ai-auto-clip-video-enterprise-package', features: ['Up to 140 reels / month', 'Opus Clip Pro & Google AI Ultra', 'Priority processing', 'Expert content management', 'All major platforms', 'One monthly fee'] }
    ]}
  },

  contact: {
    eyebrow: 'Book Your Free AI Strategy Consultation',
    title: 'Let\'s Build Smarter Business Systems with AI',
    text: 'Whether you\'re looking to automate your business, build a custom AI agent, generate qualified leads, improve your online presence, or scale with AI-powered solutions, we\'re here to help.',
    text2: 'Our team works with startups, agencies, SMEs, and enterprise businesses to deliver practical AI systems that save time, reduce costs, and increase revenue.',
    stats: [{ value: 100, suffix: '%', label: 'automated handoffs' }, { value: 48, suffix: ' hrs', label: 'blueprint turnaround' }, { value: 0, suffix: ' min', label: 'maintenance required' }],
    quote: 'EVOTRONE turned our chaotic manual data entry into a silent, zero-maintenance pipeline that runs in the background while we sleep.'
  },

  about: {
    intro: 'At Evotrone, we help businesses eliminate repetitive work, reduce operational costs, and scale faster through intelligent AI-powered automation.',
    mission: 'Turn manual businesses into AI-powered businesses.',
    body: [
      'We combine modern AI technologies, workflow automation, intelligent chatbots, custom AI agents, SEO optimization, and AI content production to help companies save time while increasing productivity.',
      'Whether you\'re a startup, local business, agency, or enterprise, we build automation systems that work 24/7 so your team can focus on growth instead of repetitive tasks.'
    ],
    missionFull: 'Our mission is to empower organizations through AI-driven systems that automate operations, improve customer experiences, and accelerate business growth without unnecessary complexity.',
    vision: 'To become one of the world\'s most trusted AI automation companies by making advanced artificial intelligence accessible, practical, and profitable for businesses of every size.',
    storyTitle: 'Every Experience Built the Foundation of Evotrone',
    story: [
      'Evotrone wasn\'t created because Artificial Intelligence became popular.',
      'It was created because every role I have taken throughout my career taught me a different way businesses operate, and every experience contributed to the company Evotrone is today.',
      'Long before AI automation, my career began in engineering, industrial operations, occupational safety, and compliance. Those roles taught me discipline, process improvement, risk management, and the importance of building systems that people can depend on.',
      'When I transitioned into freelancing and working as a Virtual Assistant before the pandemic, I discovered an entirely different side of business. I worked with entrepreneurs, agencies, and international clients, supporting digital marketing, content creation, Google Ads, SEO, e-commerce, social media management, customer operations, and business consulting. Every client introduced a new challenge, a new industry, and a new opportunity to learn.',
      'Over the years, I realized that although every business was different, they all shared the same problems.'
    ],
    problems: ['Teams spent countless hours on repetitive tasks.', 'Business systems rarely communicated with one another.', 'Marketing relied on manual processes.', 'Data was scattered across multiple platforms.', 'Growth often required hiring more people instead of building better systems.'],
    story2: [
      'When Artificial Intelligence became accessible, I saw more than a new technology. I saw an opportunity to solve these long-standing business challenges.',
      'I immersed myself in AI automation, prompt engineering, workflow orchestration, and intelligent business systems. Using platforms such as n8n, ChatGPT, Claude, Gemini, Manus AI, and other AI technologies, I began designing automation workflows that connected websites, CRMs, Google Workspace, email systems, AI models, and business applications into unified solutions.',
      'As my experience expanded, so did the types of solutions I built. My work evolved beyond automation to include AI-powered websites, SEO and Generative Engine Optimization (GEO), AI content production, video automation, and digital transformation projects for businesses in multiple industries.',
      'In 2026, all of those experiences came together under one company. That company became Evotrone.',
      'Evotrone is not built around a single skill. It is built from years of learning across engineering, auditing, operations, marketing, web development, SEO, AI automation, and business strategy.',
      'Our approach is simple. Instead of selling isolated services, we combine everything we\'ve learned to build complete AI-powered business ecosystems that help organizations work smarter, operate more efficiently, and scale with confidence.'
    ],
    name: ['Evolution through continuous learning.', 'Technology applied with purpose.'],
    closing: 'Every project we deliver represents the combined knowledge gained from years of real-world experience, continuous learning, and solving practical business problems for clients around the world.'
  },

  clientsSaas: {
    title: 'AI Systems Built to Automate Your Business',
    text: 'Evotrone designs and builds AI-powered tools, web apps, and mobile apps that take repetitive work off your team\'s plate, so you can spend your time growing the business. Every system we build is live, mobile-friendly, and made around the way your business actually works.',
    build: [
      { title: 'AI Document & Contract Automation', text: 'Generate proposals, contracts, legal documents, and business plans in minutes. Our AI also reviews contracts and flags key terms and risks.' },
      { title: 'AI Sales & Marketing Tools', text: 'Write ad copy and emails, optimize your content for search, and qualify leads automatically, so your sales team focuses on the prospects most likely to buy.' },
      { title: 'AI Forecasting & Planning', text: 'Predict demand, forecast your finances, anticipate inventory needs, and schedule work with smarter, data-driven planning.' },
      { title: 'AI for HR & Customer Support', text: 'Screen candidates, onboard new hires, summarize meetings, and answer customer questions with AI chatbots and support desks that work around the clock.' },
      { title: 'Monitoring & Alert Systems', text: 'Keep watch over temperatures, cameras, sensors, and security threats. Get alerts the moment something goes out of range.' },
      { title: 'Custom Web & Mobile Apps', text: 'Booking systems, CRMs, inventory and order management, tracking tools, and rental apps, all designed mobile-first for local and international clients.' }
    ],
    process: [
      { title: 'Discover', text: 'We learn your workflow, your goals, and the tasks that waste the most time.' },
      { title: 'Design', text: 'We map your user roles, data, and screens so the system fits your team.' },
      { title: 'Build', text: 'We develop the app with built-in AI features and test it with real data.' },
      { title: 'Launch & Maintain', text: 'We deploy it live, then support and improve it as your business grows.' }
    ],
    why: [
      ['Practical AI', 'Tools that solve real, everyday business problems'],
      ['Fast delivery', 'Working systems you can try right away'],
      ['Built for you', 'Custom features, roles, and branding for your business'],
      ['Mobile-first', 'Works smoothly on phones, tablets, and desktops'],
      ['Ongoing support', 'We keep maintaining and improving your system after launch']
    ],
    clients: [
      { name: 'PangPang Resto Bar', system: 'Menu System', industry: 'Restaurant' },
      { name: 'SDA Logistic Solutions', system: 'Logistic System', industry: 'Logistics' }
    ]
  },

  clientsWeb: [
    { name: 'SDA Logistics Solutions Inc.', industry: 'Customs Brokerage & Freight', text: 'A Philippine customs brokerage and multimodal freight company that helps importers, exporters, and industrial manufacturers move cargo through the country\'s ports with speed and confidence. Established in March 2002 as TRI-S Eagle Express, Inc., with more than 22 years of experience. Head office in Pasay City, with branches in Mandaue City, Cebu, and Legazpi City. Its promise: "One Fly. One Call. One Invoice."' },
    { name: 'Chris CCTV', industry: 'Security & Solar', text: 'Helping homes, businesses, and organizations stay protected, connected, and energy-efficient through CCTV surveillance systems and solar installation services, making advanced technology accessible, practical, and dependable.' },
    { name: 'Gamebyist', industry: 'Hobby E-commerce', text: 'A collector-run online hobby store in the Philippines for trading card games, collectible cards, Gunpla, and premium model kits, built for enthusiasts who love collecting and building.' },
    { name: 'Valmora Home', industry: 'Home & Furniture', text: 'Where comfort meets style. Thoughtfully selected home essentials, furniture, and décor that bring together functionality, quality, and timeless style.' },
    { name: 'Sitetree', industry: 'Home Décor', text: 'Bringing warmth, simplicity, and natural beauty into modern living spaces through curated furniture, home décor, and botanical-inspired accents.' },
    { name: 'Yajikuji', industry: 'Robotics & Automation', text: 'Making innovative robotics products, precision hardware, and automation solutions accessible worldwide through trusted sourcing, factory-direct procurement, and international delivery.' }
  ],

  clientsIntl: [
    { name: 'Vibe Digital Marketing', role: 'CEO / Owner', country: 'Australia', type: 'AI Digital Marketing Agency', text: 'An AI-native agency specialising in AI Marketing, AI Agent development, and intelligent automation systems, deploying custom AI Agents across C-level decision support, automated marketing workflows, lead generation, customer engagement, operations, email pipelines, and smart chatbots that convert.' },
    { name: 'COARE AI', role: 'CEO / Owner', country: 'United States', type: 'Construction Company', text: 'AI-assisted systems for operations, communication, content, and customer handling. Each engagement leaves the business with a working system, documentation, and a clear path to scale it.' }
  ],

  portfolio: [
    { title: 'Restaurant Menu & Ordering System', client: 'PangPang Resto Bar', tags: ['Web App', 'Menu', 'Mobile-first'], text: 'Digital menu system that removes printed-menu updates and speeds up ordering.' },
    { title: 'Logistics Tracking System', client: 'SDA Logistic Solutions', tags: ['SaaS', 'Tracking', 'Operations'], text: 'Shipment and customs workflow system for a 22-year-old freight brokerage.' },
    { title: 'AI Marketing Agent Stack', client: 'Vibe Digital Marketing (AU)', tags: ['AI Agents', 'n8n', 'Lead Gen'], text: 'Custom AI agents powering marketing workflows, email pipelines and lead generation.' },
    { title: 'Construction Ops Automation', client: 'COARE AI (US)', tags: ['Operations', 'Content', 'Support'], text: 'AI-assisted systems for operations, communication, content and customer handling.' },
    { title: 'E-commerce Websites', client: 'Gamebyist · Valmora Home · Sitetree', tags: ['Website', 'E-commerce', 'SEO'], text: 'Conversion-focused online stores for hobby, home and décor brands.' },
    { title: 'Security & Solar Website', client: 'Chris CCTV', tags: ['Website', 'Leads', 'Local SEO'], text: 'Lead-generating website for CCTV surveillance and solar installation services.' }
  ],

  saas: [
    { slug: 'construction', name: 'Construction', icon: 'crane', text: 'Project, crew and site management with AI daily reports.', features: ['Project & task scheduling with Gantt timelines', 'Crew attendance & site photo logs', 'AI-generated daily site reports', 'Material requests & purchase orders', 'Client progress portal'] },
    { slug: 'healthcare', name: 'Healthcare', icon: 'heart', text: 'Clinic appointments, patient records and reminders.', features: ['Online booking & queue management', 'Patient records & visit history', 'SMS / email appointment reminders', 'AI intake forms & triage notes', 'Billing & reports'] },
    { slug: 'real-estate', name: 'Real Estate', icon: 'home', text: 'Listings, lead capture and automated follow-ups.', features: ['Property listing manager', 'AI lead qualification chatbot', 'Viewing schedule & reminders', 'Automated buyer follow-ups', 'Agent performance dashboard'] },
    { slug: 'ecommerce', name: 'E-commerce', icon: 'cart', text: 'Orders, inventory and AI customer support.', features: ['Inventory & order management', 'Abandoned-cart recovery', 'AI product descriptions', '24/7 AI support chatbot', 'Sales analytics'] },
    { slug: 'law-firms', name: 'Law Firms', icon: 'scale', text: 'Case management with AI document drafting.', features: ['Case & client management', 'AI contract drafting & review', 'Deadline & hearing reminders', 'Secure client document portal', 'Time tracking & billing'] },
    { slug: 'restaurant', name: 'Restaurant', icon: 'food', text: 'Digital menus, orders and reservations.', features: ['QR digital menu', 'Online orders & reservations', 'Kitchen order display', 'Inventory & ingredient alerts', 'Daily sales reports'] },
    { slug: 'manufacturing', name: 'Manufacturing', icon: 'gear', text: 'Production tracking, QA and demand forecasting.', features: ['Production order tracking', 'Quality-control checklists', 'Sensor & machine alerts', 'AI demand forecasting', 'Supplier management'] },
    { slug: 'education', name: 'Education', icon: 'cap', text: 'Enrollment, classes and AI tutoring.', features: ['Online enrollment & payments', 'Class schedules & attendance', 'AI tutor & quiz generator', 'Parent / student portal', 'Grade reports'] },
    { slug: 'agencies', name: 'Agencies', icon: 'spark', text: 'Client delivery, reporting and AI content.', features: ['Client & project CRM', 'Automated client reports', 'AI ad copy & content', 'Approval workflows', 'Time & retainer tracking'] },
    { slug: 'startups', name: 'Startups', icon: 'rocket', text: 'MVP SaaS with auth, billing and AI built in.', features: ['User accounts & roles', 'Subscription billing', 'Admin dashboard', 'AI features via API', 'Analytics & onboarding emails'] },
    { slug: 'local-businesses', name: 'Local Businesses', icon: 'pin', text: 'Bookings, CRM and review automation.', features: ['Online booking', 'Simple customer CRM', 'Google review requests', 'Messenger / WhatsApp auto-replies', 'Promos & loyalty'] }
  ],

  terms: [
    ['Welcome to evotrone!', 'These terms and conditions outline the rules and regulations for the use of EVOTRONE\'s Website, located at https://evotrone.com. By accessing this website, we assume you accept these terms and conditions. Do not continue to use evotrone if you do not agree to take all of the terms and conditions stated on this page.'],
    ['Cookies', 'The website uses cookies to help personalize your online experience. By accessing evotrone, you agreed to use the required cookies. A cookie is a text file that is placed on your hard disk by a web page server. Cookies cannot be used to run programs or deliver viruses to your computer. Cookies are uniquely assigned to you and can only be read by a web server in the domain that issued the cookie to you. We may use cookies to collect, store, and track information for statistical or marketing purposes to operate our website. You have the ability to accept or decline optional Cookies. There are some required Cookies that are necessary for the operation of our website. These cookies do not require your consent as they always work. Please keep in mind that by accepting required Cookies, you also accept third-party Cookies, which might be used via third-party provided services if you use such services on our website, for example, a video display window provided by third parties and integrated into our website.'],
    ['License', 'Unless otherwise stated, EVOTRONE and/or its licensors own the intellectual property rights for all material on evotrone. All intellectual property rights are reserved. You may access this from evotrone for your own personal use subjected to restrictions set in these terms and conditions. You must not: copy or republish material from evotrone; sell, rent, or sub-license material from evotrone; reproduce, duplicate or copy material from evotrone; redistribute content from evotrone. This Agreement shall begin on the date hereof.'],
    ['Comments', 'Parts of this website offer users an opportunity to post and exchange opinions and information in certain areas of the website. EVOTRONE does not filter, edit, publish or review Comments before their presence on the website. Comments do not reflect the views and opinions of EVOTRONE, its agents, and/or affiliates. To the extent permitted by applicable laws, EVOTRONE shall not be liable for the Comments or any liability, damages, or expenses caused and/or suffered as a result of any use of and/or posting of and/or appearance of the Comments on this website. EVOTRONE reserves the right to monitor all Comments and remove any Comments that can be considered inappropriate, offensive, or causes breach of these Terms and Conditions. You warrant and represent that you are entitled to post the Comments and have all necessary licenses and consents; the Comments do not invade any intellectual property right of any third party; the Comments do not contain any defamatory, libelous, offensive, indecent, or otherwise unlawful material; and the Comments will not be used to solicit or promote business or present commercial or unlawful activity. You hereby grant EVOTRONE a non-exclusive license to use, reproduce, edit and authorize others to use, reproduce and edit any of your Comments in any and all forms, formats, or media.'],
    ['Hyperlinking to our Content', 'Government agencies, search engines, news organizations, online directory distributors and system-wide accredited businesses may link to our Website without prior written approval, so long as the link is not deceptive, does not falsely imply sponsorship, endorsement, or approval, and fits within the context of the linking party\'s site. Other organizations (consumer and business information sources, community sites, charity associations, internet portals, accounting, law and consulting firms, educational institutions and trade associations) may request approval by e-mailing EVOTRONE with their name, organization, contact information, the URL of their site, the URLs they intend to link from, and the URLs on our site they would like to link to. Wait 2–3 weeks for a response. No use of EVOTRONE\'s logo or other artwork will be allowed for linking absent a trademark license agreement.'],
    ['Content Liability', 'We shall not be held responsible for any content that appears on your Website. You agree to protect and defend us against all claims that are raised on your Website. No link(s) should appear on any Website that may be interpreted as libelous, obscene, or criminal, or which infringes, otherwise violates, or advocates the infringement or other violation of, any third party rights.'],
    ['Reservation of Rights', 'We reserve the right to request that you remove all links or any particular link to our Website. You approve to immediately remove all links to our Website upon request. We also reserve the right to amend these terms and conditions and its linking policy at any time. By continuously linking to our Website, you agree to be bound to and follow these linking terms and conditions.'],
    ['Removal of links from our website', 'If you find any link on our Website that is offensive for any reason, you are free to contact and inform us at any moment. We will consider requests to remove links, but we are not obligated to do so or to respond to you directly. We do not ensure that the information on this website is correct. We do not warrant its completeness or accuracy, nor do we promise to ensure that the website remains available or that the material on the website is kept up to date.'],
    ['Disclaimer', 'To the maximum extent permitted by applicable law, we exclude all representations, warranties, and conditions relating to our website and the use of this website. Nothing in this disclaimer will: limit or exclude our or your liability for death or personal injury; limit or exclude our or your liability for fraud or fraudulent misrepresentation; limit any of our or your liabilities in any way that is not permitted under applicable law; or exclude any of our or your liabilities that may not be excluded under applicable law. The limitations and prohibitions of liability set in this Section and elsewhere in this disclaimer are subject to the preceding paragraph and govern all liabilities arising under the disclaimer, including liabilities arising in contract, in tort, and for breach of statutory duty. As long as the website and the information and services on the website are provided free of charge, we will not be liable for any loss or damage of any nature.']
  ]
};
