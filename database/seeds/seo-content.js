// Search titles, descriptions and keywords for every public page, and picture descriptions (ALT
// texts). They are written into empty fields once (see upgrades.js), so texts edited in the admin
// stay. Only facts that are visible on the page itself.

// slug: [title, description, picture description, keywords]
export const SERVICE_SEO = {
  'custom-software-development': [
    'Custom Software Development Services | TopTechSolutions',
    'Custom software built around your workflows: requirements, backend, API integrations, testing and deployment. Tell us how your team works and get a quote.',
    'Custom business workspace with projects and approvals beside backend code, an example of custom software development for companies',
    ['custom software development services', 'bespoke business software', 'customized software solutions', 'API integration', 'business systems'],
  ],
  'web-application-development': [
    'Web Application Development Services | TopTechSolutions',
    'Responsive websites and web applications built for your business and your customers, with React interfaces, server-side development and content management.',
    'Project management web application on a desktop browser and a phone, an example of custom web application development',
    ['web application development', 'web app development company', 'custom website development', 'responsive website', 'React development'],
  ],
  'mobile-app-development': [
    'Mobile App Development Services | TopTechSolutions',
    'Android and iOS app development for your business, from the first design to testing and launch, so customers can book, buy or manage things on their phone.',
    'Appointment booking app on three phone screens with calendar and confirmation, an example of mobile app development for service businesses',
    ['mobile app development services', 'Android app development', 'iOS app development', 'business mobile app', 'booking app'],
  ],
  'cloud-devops': [
    'Cloud & DevOps Consulting Services | TopTechSolutions',
    'Cloud hosting, deployment pipelines, backups and monitoring for web applications, so your software stays online and new versions go live with less risk.',
    'Deployment dashboard with build, test and deploy steps and a live release, showing cloud and DevOps services for business software',
    ['DevOps consulting services', 'cloud hosting', 'deployment pipeline', 'cloud solutions for business', 'monitoring and backups'],
  ],
  'ai-automation': [
    'AI & Business Automation Services | TopTechSolutions',
    'Automate repetitive tasks and add AI features where they really help: new leads, summaries, follow-ups and connected tools, planned around your workflows.',
    'Workflow builder that turns a new lead into an AI summary and a task, showing AI automation services for businesses',
    ['AI automation services', 'business process automation', 'workflow automation', 'AI for business', 'customized automation'],
  ],
  'it-consulting-support': [
    'IT Consulting & Support for Small Business | TopTechSolutions',
    'Clear technology advice and support for small businesses: system reviews, bug fixes, maintenance and a practical plan for what to improve or build next.',
    'Support board with a resolved login issue and the code change beside it, showing IT consulting and support for small businesses',
    ['IT consulting for small business', 'IT support services', 'software maintenance', 'technology consulting', 'website support'],
  ],
  'facebook-ads': [
    'Facebook Ads Management Services | TopTechSolutions',
    'Facebook ads planned and managed for your business: audience targeting, ad creatives, budgets and clear reports, built to bring in enquiries and sales.',
    'Facebook ads campaign manager with audience settings, ad preview and a rising results chart, showing ads management for businesses',
    ['Facebook ads management services', 'Facebook advertising', 'Meta ads', 'lead generation ads', 'ads for small business'],
  ],
  'instagram-ads': [
    'Instagram Ads Management Services | TopTechSolutions',
    'Instagram ads for Feed, Stories and Reels: creatives, targeting, testing and reports, managed around your goals, your customers and your budget.',
    'Instagram ad creatives on screen beside an engagement chart, showing Instagram ads management for brands and businesses',
    ['Instagram ads agency', 'Instagram ads management', 'Instagram advertising', 'Stories and Reels ads', 'ads for brands'],
  ],
  'reels-production': [
    'Reels & Short-Form Video Production | TopTechSolutions',
    'Short vertical videos for Reels, Stories and ads: ideas, scripts, editing and captions that show customers what makes your business different.',
    'Video editor with a vertical clip, timeline and colour controls, showing Reels and short video production for businesses',
    ['short form video production services', 'Reels production', 'social media videos', 'video editing for business', 'vertical video ads'],
  ],
  'social-media-management': [
    'Social Media Management Services | TopTechSolutions',
    'Social media management with a content calendar and consistent, on-brand posts, so your business pages stay active and useful between campaigns.',
    'Weekly content planner with scheduled posts and a post preview, showing social media management services for businesses',
    ['social media management services', 'content calendar', 'social media posts', 'content creation for business', 'Facebook and Instagram pages'],
  ],
  'ecommerce-development': [
    'Custom E-commerce Development Services | TopTechSolutions',
    'Custom online stores with product pages, a clear basket and secure checkout, built around your catalogue, your payments and the way you deliver orders.',
    'Online store with a product collection and a secure checkout window, an example of custom e-commerce development for shops',
    ['custom ecommerce development', 'online store development', 'e-commerce solutions', 'secure checkout', 'sell products online'],
  ],
  'seo-services': [
    'Technical SEO & Website Speed Services | TopTechSolutions',
    'Technical SEO services: indexing checks, page speed, titles, structure and internal links, so more customers can find your website in Google Search.',
    'Search performance dashboard with organic traffic and a site health score, showing technical SEO and website speed services',
    ['technical SEO services', 'website speed optimization', 'SEO audit', 'search engine optimization', 'rank on Google'],
  ],
  'digital-marketing': [
    'Digital Marketing for Small Business | TopTechSolutions',
    'Digital marketing planned around your goals: search, social media, email and paid ads, with clear reports so your budget goes where it works best.',
    'Marketing dashboard with a campaign overview and a funnel for search, social and email, showing digital marketing services for small businesses',
    ['digital marketing agency for small business', 'digital marketing services', 'online marketing', 'paid ads', 'campaign reporting'],
  ],
  'saas-development': [
    'SaaS Development Company | TopTechSolutions',
    'SaaS product development with user accounts, permissions, subscription plans and dashboards, from architecture and design to launch and new versions.',
    'SaaS team workspace with members, usage chart and an upgrade plan, an example of SaaS product development for startups',
    ['SaaS development company', 'SaaS product development', 'subscription software', 'multi-user web app', 'startup software'],
  ],
  'mvp-development': [
    'MVP Development for Startups | TopTechSolutions',
    'Build a focused first version of your product. We define the core features, design and develop the MVP, and help you test it with your first users.',
    'Product preview growing from a wireframe to a finished screen with build, test and launch steps, showing MVP development for startups',
    ['MVP development for startups', 'minimum viable product', 'startup app development', 'product prototype', 'launch a product'],
  ],
};

// slug: [title, description ('' keeps the current one), keywords]
export const PAGE_SEO = {
  home: [
    '',
    'Custom websites, web apps and software for businesses worldwide: development, UI/UX design, online stores, SEO and digital marketing. Get a free quote.',
    ['custom software development company', 'custom website development', 'web application development', 'customized business solutions', 'web development company'],
  ],
  about: ['About TopTechSolutions: Web & Software Development Team', '', ['about TopTechSolutions', 'web development team', 'software development company']],
  'who-we-are': [
    'Who We Are: Our Web Development Team | TopTechSolutions',
    'Meet TopTechSolutions: our mission, the people behind your project, and how we combine traditional programming with modern AI-assisted development.',
    ['TopTechSolutions team', 'web developers', 'AI-assisted development', 'custom software developers'],
  ],
  contact: [
    'Contact Us for a Free Website Quote | TopTechSolutions',
    'Request a free quote for your website, web app or software project. Tell us what you need by form or WhatsApp and we’ll reply with a tailored proposal.',
    ['website quote', 'software quote', 'contact web developer', 'hire a web developer'],
  ],
  solutions: [
    'Software, Web & Digital Marketing Services | TopTechSolutions',
    'All our services in one place: custom software, web and mobile apps, e-commerce, cloud, AI automation, SEO and digital marketing, tailored to your business.',
    ['web development services', 'software development services', 'digital marketing services', 'customized solutions for business'],
  ],
  'custom-solutions': [
    'Customized Software Solutions for Business | TopTechSolutions',
    'Customized software for your business: ERP, CRM, inventory, booking, learning and customer platforms built around your workflows, not a one-size-fits-all tool.',
    ['customized software solutions', 'custom CRM', 'custom ERP system', 'inventory management software', 'booking system'],
  ],
  portfolio: [
    'Our Work: Website & Software Projects | TopTechSolutions',
    'Websites and web apps we designed and built: language learning platforms, sportswear manufacturers, a bridal salon and more, with case studies and live links.',
    ['web development portfolio', 'website examples', 'case studies', 'custom website projects'],
  ],
  challenges: [
    'Website & Business Problems We Solve | TopTechSolutions',
    'No customers from your website, not ranking on Google, a slow old site or too much manual work? Choose your problem and see how we can help you fix it.',
    ['website not generating customers', 'website not ranking on Google', 'slow website', 'inefficient processes', 'business software'],
  ],
  expertise: [
    'Our Expertise: Platforms & Technologies | TopTechSolutions',
    'The languages, frameworks, databases and platforms we use to build websites, web apps and business software for our customers, from React to MySQL.',
    ['web development expertise', 'React developers', 'Node.js developers', 'full-stack development'],
  ],
  process: [
    'Our Website & Software Development Process | TopTechSolutions',
    'How we plan, design, build, test and launch websites and software: clear steps from the first conversation to launch, so you always know what comes next.',
    ['website development process', 'software development process', 'project steps', 'how we work'],
  ],
  technology: [
    'Technology Stack for Web Development | TopTechSolutions',
    'The full-stack technology behind our projects: frontend, backend, databases, hosting and deployment, chosen to keep your software fast and easy to maintain.',
    ['technology stack', 'full-stack web development', 'React and Node.js', 'web application architecture'],
  ],
  packages: [
    '',
    'Website packages for every business: static landing pages and business websites, or dynamic CMS, e-commerce and custom web apps. Get a custom quote.',
    ['website packages', 'website price', 'static website', 'dynamic website', 'business website package'],
  ],
  industries: [
    'Website Design & Development by Industry | TopTechSolutions',
    '',
    ['website design by industry', 'industry software', 'business website design', 'customized websites'],
  ],
  guides: ['', '', ['website guides', 'website advice for business owners', 'website planning']],
  blog: [
    'Blog: Websites, Software & Marketing Tips | TopTechSolutions',
    'Practical articles on websites, web apps, e-commerce, AI, SEO and cloud hosting, written for business owners who want clear answers before they build.',
    ['web development blog', 'website tips', 'software articles', 'SEO tips', 'business technology'],
  ],
  'free-consultation': [
    'Free Website & Software Consultation | TopTechSolutions',
    '',
    ['free website consultation', 'software consultation', 'web development consultation', 'digital marketing consultation'],
  ],
  'free-website-audit': ['Free Website Audit: Speed, SEO & Security | TopTechSolutions', '', ['free website audit', 'website speed test', 'SEO check', 'website security check']],

  'restaurant-website-design': [
    'Restaurant & Cafe Website Design | TopTechSolutions',
    '',
    ['restaurant website design', 'cafe website', 'menu website', 'online ordering website'],
  ],
  'salon-spa-website-design': ['Salon & Spa Website Design with Booking | TopTechSolutions', '', ['salon website design', 'spa website', 'beauty salon website', 'online booking']],
  'education-website-development': [
    'School & Academy Website Development | TopTechSolutions',
    '',
    ['school website design', 'academy website', 'online course website', 'e-learning website development'],
  ],
  'ecommerce-website-development': [
    'E-commerce Websites for Online Stores | TopTechSolutions',
    '',
    ['ecommerce website development', 'online store website', 'custom ecommerce website', 'sell products online'],
  ],
  'healthcare-clinic-website-design': [
    'Clinic & Healthcare Website Design | TopTechSolutions',
    '',
    ['clinic website design', 'doctor website', 'dental website design', 'healthcare website development'],
  ],
  'real-estate-website-design': [
    'Real Estate Website Design & Listings | TopTechSolutions',
    '',
    ['real estate website design', 'property listing website', 'realtor website', 'estate agency website'],
  ],
  'startup-saas-website-design': [
    'SaaS & Startup Website Design | TopTechSolutions',
    '',
    ['saas website design', 'startup website development', 'product website', 'landing page for app'],
  ],
  'small-business-website-design': [
    'Small Business Website Design Services | TopTechSolutions',
    '',
    ['small business website design', 'website for small business', 'local business website', 'affordable business website'],
  ],
  'professional-services-website-design': [
    'Law Firm & Consultant Website Design | TopTechSolutions',
    '',
    ['law firm website design', 'accountant website', 'consultant website design', 'professional services website'],
  ],
  'fitness-gym-website-design': [
    'Gym & Fitness Studio Website Design | TopTechSolutions',
    '',
    ['gym website design', 'fitness website', 'personal trainer website', 'yoga studio website'],
  ],
  'hotel-travel-website-design': [
    'Hotel & Travel Agency Website Design | TopTechSolutions',
    '',
    ['hotel website design', 'travel agency website', 'tour booking website', 'guest house website'],
  ],
  'nonprofit-website-design': ['Nonprofit & Charity Website Design | TopTechSolutions', '', ['nonprofit website design', 'charity website', 'ngo website', 'donation website']],
  'portfolio-personal-brand-website': [
    'Portfolio & Personal Brand Website Design | TopTechSolutions',
    '',
    ['portfolio website design', 'personal brand website', 'creator website', 'freelancer website'],
  ],
  'fintech-software-development': [
    'Fintech Software & Website Development | TopTechSolutions',
    '',
    ['fintech software development', 'fintech website', 'financial software', 'customer portal'],
  ],
  'manufacturing-website-development': [
    'Manufacturing Website & Software Services | TopTechSolutions',
    '',
    ['manufacturing website development', 'manufacturer website', 'product catalogue website', 'factory software'],
  ],

  'building-scalable-web-applications': [
    'Building Scalable Web Applications: A Guide | TopTechSolutions',
    'How to build a web application that keeps working as your business grows: architecture, database, caching, hosting and testing explained in plain words.',
    ['scalable web applications', 'web application architecture', 'web app performance'],
  ],
  'why-your-business-needs-a-custom-web-app': [
    'Why Your Business Needs a Custom Web App | TopTechSolutions',
    'When does a custom web app pay off? Signs you have outgrown spreadsheets and ready-made tools, what a custom app can do, and how to plan the first version.',
    ['custom web app', 'custom web application for business', 'replace spreadsheets', 'business web app'],
  ],
  'cloud-solutions-for-growing-businesses': [
    'Cloud Solutions for Growing Businesses | TopTechSolutions',
    'A plain guide to cloud solutions for growing businesses: hosting options, backups, security, costs and the steps to move your website or software safely.',
    ['cloud solutions for business', 'cloud hosting', 'move to the cloud', 'cloud backups'],
  ],
};

// Portfolio projects. slug: [title, description, picture description]
export const PROJECT_SEO = {
  'uzengu-english-learning': [
    'UzEngu English Learning Platform: Case Study | TopTechSolutions',
    'Case study: an English-learning platform where Uzbek students study daily lessons, practise speaking and vocabulary, and teachers review their progress.',
    'UzEngu English learning website homepage, a custom e-learning platform with courses and daily lessons',
  ],
  lernede: [
    'Lernede German Learning Website: Case Study | TopTechSolutions',
    'Case study: a bilingual German course that guides English- and Urdu-speaking learners through a 90-day A1–B1 programme with lessons, audio and speaking.',
    'Lernede German learning website homepage, a custom online course for English and Urdu speakers',
  ],
  'vekzors-custom-sportswear': [
    'Vekzors Sportswear Website: Case Study | TopTechSolutions',
    'Case study: a factory-direct website for a custom sportswear manufacturer in Sialkot, with a product catalogue, wholesale prices and quote requests.',
    'Vekzors website homepage with custom sportswear on a rail, a catalogue website for a clothing manufacturer',
  ],
  'hs-industry': [
    'HS Industry Sportswear Website: Case Study | TopTechSolutions',
    'Case study: a website for a custom sportswear manufacturer where brands and wholesalers browse products, choose fabrics and send a quote request.',
    'HS Industry website homepage with an orange compression top, a custom website for a sportswear manufacturer',
  ],
  'iqra-signature-salon': [
    'Iqra Signature Salon Website: Case Study | TopTechSolutions',
    'Case study: a bridal studio and spa website with a rate card of eight service groups, bridal prices, a 360° view of the salon and appointment requests.',
    '',
  ],
};

// Pictures by a part of their file name: what they show, and for which service or customer.
export const MEDIA_ALTS = {
  'articles-what-to-prepare-before-hiring-a-web-developer':
    'Folder with a photo, website wireframe, brand colours and USB stick, the things to prepare before hiring a web developer',
  'articles-website-builder-vs-custom-website': 'Drag-and-drop website builder beside a code window with a spanner, comparing a website builder with a custom website',
  'articles-signs-your-website-needs-a-redesign': 'Old grey website with a warning sign behind a new blue website, showing when a business website needs a redesign',
  'articles-how-to-hire-a-remote-web-developer': 'Business owner on a video call with a remote web developer, with code on a second screen',
  'articles-how-to-plan-an-ecommerce-website': 'Hands sketching an online shoe store on paper beside a sneaker and a small shopping cart, planning an e-commerce website',
  'articles-ai-website-builder-vs-custom-website': 'AI-generated web page beside a custom website design drawn on a tablet, comparing AI builders with custom websites',
  'articles-does-my-business-need-a-website': 'Shop owner in an apron looking at his lamp store website on a laptop with a map pin above it',
  'articles-how-long-does-it-take-to-build-a-website': 'Calendar and stopwatch in front of a finished web page, showing how long it takes to build a website',
  'articles-how-much-does-a-website-cost': 'Laptop with a furniture store website beside a calculator, price tag and coins, showing what a website costs',
  'articles-facebook-and-instagram-ads-guide': 'Megaphone with Facebook and Instagram icons in front of a small shop, showing social media ads for local businesses',
  'articles-google-search-console-guide': 'Google Search Console report with clicks and impressions beside a toolbox, showing SEO tools for a business website',
  'articles-how-to-rank-your-website-on-google': 'Magnifying glass over search results beside a rising bar chart, showing how a website ranks higher on Google',
  'articles-how-to-use-chatgpt-for-business': 'Woman working on a laptop with ChatGPT, email and growth icons, showing how a business can use AI',
  'articles-website-maintenance-checklist': 'Gear and spanner in front of a web page with a ticked checklist, showing website maintenance',
  '-ai-website-builder-vs-a-custom-website': 'AI-generated web page beside a custom website design drawn on a tablet, comparing AI builders with custom websites',
  '-does-my-business-need-a-website-': 'Shop owner in an apron looking at his lamp store website on a laptop with a map pin above it',
  '-restaurants-cafes': 'Tablet with a table booking plan beside coffee and food, showing websites and booking systems for restaurants and cafes',
  '-salons-spas-beauty': 'Phone with an online booking page beside a hairbrush and scissors, showing websites for salons and spas',
  '-real-estate-property': 'Laptop with property listings and a map beside house keys, showing websites for real estate agencies',
  '-startups-saas-ai-products': 'Founder looking at an AI automation builder on a wide screen, showing software for startups and SaaS products',
  '-small-businesses-local-services': 'Tradesperson with a toolbox and a phone showing a route map, showing websites for small and local businesses',
  '-law-accounting-consulting': 'Consultant and client with documents beside a client document portal on a laptop, showing websites for law and accounting firms',
  '-gyms-fitness-wellness': 'Class timetable on a wall tablet beside kettlebells, showing websites and booking for gyms and fitness studios',
  '-nonprofits-charities': 'Volunteers packing food boxes beside a donation page on a tablet, showing websites for nonprofits and charities',
  '-personal-brands-creators': 'Photographer looking at a portfolio website on a laptop beside a camera, showing websites for personal brands',
  '-about-team': 'Monitor with a customer dashboard and a laptop with code on an office desk, showing customized business software',
  '-website-design-presentation': 'Designer presenting a property website on a large screen to a client in a meeting room',
  '-hero-icons-clean': 'Web developer at a desk with a laptop and code on two monitors',
  '-services-find-the-right-service': 'Overview of web, software and marketing services to help customers find the right one',
};
