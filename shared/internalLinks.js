// Which pages belong together. Shown as "related" cards at the end of each page (at most six, and
// only pages that are public). Together with the menus this gives every page several links in.
const S = (slug) => `/services/${slug}`;
const [CUSTOM, WEBAPP, MOBILE, CLOUD, AI, IT] = [
  'custom-software-development',
  'web-application-development',
  'mobile-app-development',
  'cloud-devops',
  'ai-automation',
  'it-consulting-support',
].map(S);
const [FACEBOOK, INSTAGRAM, REELS, SOCIAL, SHOP, SEO, MARKETING, SAAS, MVP] = [
  'facebook-ads',
  'instagram-ads',
  'reels-production',
  'social-media-management',
  'ecommerce-development',
  'seo-services',
  'digital-marketing',
  'saas-development',
  'mvp-development',
].map(S);
const COST = '/how-much-does-a-website-cost';
const TIME = '/how-long-does-it-take-to-build-a-website';
const PREPARE = '/what-to-prepare-before-hiring-a-web-developer';
const HIRE = '/how-to-hire-a-remote-web-developer';
const NEED = '/does-my-business-need-a-website';
const BUILDER = '/website-builder-vs-custom-website';
const AI_BUILDER = '/ai-website-builder-vs-custom-website';
const REDESIGN = '/signs-your-website-needs-a-redesign';
const PLAN_SHOP = '/how-to-plan-an-ecommerce-website';
const CLOUD_GUIDE = '/cloud-solutions-for-growing-businesses';
const APP_GUIDE = '/why-your-business-needs-a-custom-web-app';
const SCALE = '/building-scalable-web-applications';
const MAINTAIN = '/website-maintenance-checklist';
const RANK = '/how-to-rank-your-website-on-google';
const CONSOLE = '/google-search-console-guide';
const CHATGPT = '/how-to-use-chatgpt-for-business';
const ADS_GUIDE = '/facebook-and-instagram-ads-guide';
const RESTAURANT = '/restaurant-website-design';
const SALON = '/salon-spa-website-design';
const SCHOOL = '/education-website-development';
const STORE = '/ecommerce-website-development';
const CLINIC = '/healthcare-clinic-website-design';
const PROPERTY = '/real-estate-website-design';
const STARTUP = '/startup-saas-website-design';
const SMALL = '/small-business-website-design';
const LAW = '/professional-services-website-design';
const GYM = '/fitness-gym-website-design';
const HOTEL = '/hotel-travel-website-design';
const CHARITY = '/nonprofit-website-design';
const PERSONAL = '/portfolio-personal-brand-website';
const FINTECH = '/fintech-software-development';
const FACTORY = '/manufacturing-website-development';
const UZENGU = '/portfolio/uzengu-english-learning';
const LERNEDE = '/portfolio/lernede';
const VEKZORS = '/portfolio/vekzors-custom-sportswear';
const HS = '/portfolio/hs-industry';
const IQRA = '/portfolio/iqra-signature-salon';

export const RELATED_LIMIT = 6;

export const RELATED_PAGES = {
  // Main pages
  '/solutions': ['/custom-solutions', '/industries', '/packages', '/process', '/challenges', '/portfolio'],
  '/custom-solutions': [CUSTOM, WEBAPP, AI, APP_GUIDE, '/process', '/challenges'],
  '/challenges': ['/free-website-audit', SEO, REDESIGN, AI, NEED, '/solutions'],
  '/process': ['/technology', '/packages', TIME, PREPARE, '/portfolio', '/who-we-are'],
  '/technology': ['/expertise', '/process', SCALE, WEBAPP, CLOUD, '/portfolio'],
  '/expertise': ['/technology', '/solutions', '/industries', '/process', '/who-we-are', CUSTOM],
  '/packages': [COST, BUILDER, '/process', SMALL, SHOP, '/free-consultation'],
  '/about': ['/who-we-are', '/process', '/technology', '/portfolio', '/expertise', '/industries'],
  '/who-we-are': ['/about', '/process', '/portfolio', '/expertise', HIRE, '/solutions'],
  '/contact': [COST, PREPARE, '/process'],
  '/free-consultation': [PREPARE, COST, '/packages'],
  '/free-website-audit': [SEO, REDESIGN, RANK, MAINTAIN, '/challenges', CONSOLE, IT],
  '/industries': ['/solutions', '/custom-solutions', '/packages', '/portfolio', NEED, '/expertise'],
  '/portfolio': ['/industries', '/process', '/technology', '/packages', '/who-we-are', WEBAPP],
  '/guides': ['/solutions', '/packages', '/industries', '/free-website-audit', '/process', '/challenges'],
  '/blog': ['/solutions', '/packages', '/industries', '/free-website-audit', '/custom-solutions', '/challenges'],

  // Services
  [CUSTOM]: ['/custom-solutions', APP_GUIDE, WEBAPP, FACTORY, FINTECH, '/process'],
  [WEBAPP]: [APP_GUIDE, SCALE, SHOP, SCHOOL, UZENGU, '/technology'],
  [MOBILE]: [WEBAPP, MVP, GYM, SCHOOL, SCALE, FINTECH],
  [CLOUD]: [CLOUD_GUIDE, SCALE, IT, STARTUP, MAINTAIN, '/technology'],
  [AI]: ['/custom-solutions', CHATGPT, CUSTOM, FACTORY, '/challenges', AI_BUILDER],
  [IT]: [MAINTAIN, CLOUD, REDESIGN, SMALL, '/free-website-audit', PREPARE],
  [FACEBOOK]: [ADS_GUIDE, INSTAGRAM, REELS, MARKETING, STORE, NEED],
  [INSTAGRAM]: [ADS_GUIDE, FACEBOOK, REELS, SOCIAL, SALON, STORE],
  [REELS]: [INSTAGRAM, SOCIAL, ADS_GUIDE, GYM, SALON, PERSONAL],
  [SOCIAL]: [REELS, MARKETING, RESTAURANT, CHATGPT, ADS_GUIDE, CHARITY],
  [SHOP]: [STORE, PLAN_SHOP, VEKZORS, COST, MARKETING, '/packages'],
  [SEO]: [RANK, CONSOLE, REDESIGN, '/free-website-audit', MARKETING, SMALL, NEED],
  [MARKETING]: [SEO, FACEBOOK, INSTAGRAM, SOCIAL, ADS_GUIDE, SMALL],
  [SAAS]: [STARTUP, MVP, SCALE, CLOUD, FINTECH, APP_GUIDE],
  [MVP]: [STARTUP, SAAS, MOBILE, TIME, PREPARE, HIRE],

  // Industries
  [RESTAURANT]: [HOTEL, SALON, NEED, COST, '/packages', SOCIAL],
  [SALON]: [IQRA, GYM, RESTAURANT, COST, INSTAGRAM, '/packages'],
  [SCHOOL]: [UZENGU, LERNEDE, CHARITY, TIME, APP_GUIDE, WEBAPP],
  [STORE]: [PLAN_SHOP, VEKZORS, FACTORY, BUILDER, SHOP, '/packages'],
  [CLINIC]: [LAW, GYM, TIME, PREPARE, '/free-website-audit', WEBAPP],
  [PROPERTY]: [LAW, HOTEL, PERSONAL, BUILDER, COST, WEBAPP],
  [STARTUP]: [MVP, SAAS, FINTECH, SCALE, CLOUD_GUIDE, HIRE],
  [SMALL]: [NEED, COST, '/packages', LAW, RESTAURANT, SEO],
  [LAW]: [SMALL, CLINIC, PROPERTY, REDESIGN, PREPARE, PERSONAL],
  [GYM]: [SALON, CLINIC, NEED, COST, MOBILE, REELS],
  [HOTEL]: [RESTAURANT, PROPERTY, PLAN_SHOP, TIME, '/packages', SEO],
  [CHARITY]: [SCHOOL, SMALL, BUILDER, PREPARE, '/packages', SOCIAL],
  [PERSONAL]: [LAW, CHARITY, AI_BUILDER, BUILDER, '/portfolio', REELS],
  [FINTECH]: [STARTUP, STORE, SCALE, CLOUD_GUIDE, SAAS, CUSTOM],
  [FACTORY]: [HS, VEKZORS, STORE, APP_GUIDE, '/custom-solutions', CUSTOM],

  // Guides and articles
  [PREPARE]: ['/process', '/packages', WEBAPP, SMALL, '/free-consultation', CLINIC],
  [BUILDER]: ['/packages', WEBAPP, SMALL, '/custom-solutions', '/portfolio', PROPERTY],
  [REDESIGN]: ['/free-website-audit', SEO, '/challenges', '/packages', '/portfolio', LAW],
  [HIRE]: ['/who-we-are', '/about', '/process', '/portfolio', CUSTOM, STARTUP],
  [PLAN_SHOP]: [SHOP, STORE, '/packages', MARKETING, VEKZORS, HOTEL],
  [AI_BUILDER]: [AI, CHATGPT, '/packages', WEBAPP, PERSONAL, '/custom-solutions'],
  [NEED]: [SMALL, RESTAURANT, GYM, SEO, '/packages', '/industries'],
  [TIME]: ['/process', '/packages', MVP, STARTUP, CLINIC, '/free-consultation'],
  [COST]: ['/packages', WEBAPP, SHOP, SMALL, HOTEL, '/free-consultation'],
  [CLOUD_GUIDE]: [CLOUD, IT, STARTUP, FINTECH, '/technology', SCALE],
  [APP_GUIDE]: [CUSTOM, '/custom-solutions', WEBAPP, FACTORY, '/challenges', '/process'],
  [SCALE]: [WEBAPP, SAAS, CLOUD, '/technology', FINTECH, '/expertise'],
  [MAINTAIN]: [IT, '/free-website-audit', CLOUD, SMALL, '/packages', '/expertise'],
  [RANK]: [SEO, '/free-website-audit', CONSOLE, MARKETING, SMALL, '/challenges'],
  [CONSOLE]: [SEO, RANK, '/free-website-audit', MARKETING, IT, '/challenges'],
  [CHATGPT]: [AI, '/custom-solutions', CUSTOM, SOCIAL, SMALL, '/challenges'],
  [ADS_GUIDE]: [FACEBOOK, INSTAGRAM, REELS, SOCIAL, STORE, SALON],

  // Portfolio projects
  [IQRA]: [SALON, WEBAPP, UZENGU, '/technology', CUSTOM],
  [UZENGU]: [SCHOOL, WEBAPP, LERNEDE, IQRA, APP_GUIDE],
  [LERNEDE]: [SCHOOL, WEBAPP, UZENGU, '/technology', SAAS],
  [VEKZORS]: [FACTORY, STORE, SHOP, HS, WEBAPP],
  [HS]: [FACTORY, STORE, VEKZORS, IQRA, '/technology'],
};

// Clearer link texts for pages whose own title is only one or two words.
export const LINK_LABELS = {
  '/solutions': 'All web, software and marketing services',
  '/custom-solutions': 'Customized software for your business',
  '/challenges': 'Business challenges we solve',
  '/process': 'Our development process',
  '/technology': 'Our technology stack',
  '/expertise': 'Our expertise and platforms',
  '/packages': 'Website packages',
  '/about': 'About TopTechSolutions',
  '/who-we-are': 'Meet our team',
  '/industries': 'Websites and software by industry',
  '/portfolio': 'Our work and case studies',
  '/free-consultation': 'Free consultation for your project',
  '/free-website-audit': 'Free website audit',
};

// Words in article and service texts that become a link to the matching page, most specific first.
export const TEXT_LINKS = [
  [/\bwebsite maintenance checklist\b/i, MAINTAIN],
  [/\bGoogle Search Console\b/, CONSOLE],
  [/\b(?:custom|customi[sz]ed|bespoke) software(?: development)?\b/i, CUSTOM],
  [/\b(?:custom )?web app(?:lication)? development\b|\bcustom web app(?:lication)?s?\b/i, WEBAPP],
  [/\bmobile apps?(?: development)?\b/i, MOBILE],
  [/\be-?commerce (?:development|solutions?)\b/i, SHOP],
  [/\b(?:online stores?|e-?commerce (?:web)?sites?|online shops?)\b/i, STORE],
  [/\b(?:technical SEO|SEO services?|search engine optimi[sz]ation)\b/i, SEO],
  [/\bcloud (?:hosting|infrastructure|services?|solutions?)\b/i, CLOUD],
  [/\b(?:business process automation|AI automation|workflow automation|automated workflows?)\b/i, AI],
  [/\bFacebook ads?\b/i, FACEBOOK],
  [/\bInstagram ads?\b/i, INSTAGRAM],
  [/\bsocial media (?:management|content|posts?|pages?)\b/i, SOCIAL],
  [/\bdigital marketing\b/i, MARKETING],
  [/\bSaaS (?:products?|development|platforms?)\b/i, SAAS],
  [/\b(?:MVP|minimum viable product)\b/, MVP],
  [/\bwebsite packages?\b/i, '/packages'],
  [/\bfree website audit\b/i, '/free-website-audit'],
  [/\b(?:development process|our process)\b/i, '/process'],
  [/\bwebsite builders?\b/i, BUILDER],
  [/\bwebsite redesign\b|\bredesign(?:ing)? (?:your|the|a|an old) website\b/i, REDESIGN],
  [/\bremote (?:web )?developers?\b/i, HIRE],
  [/\b(?:website costs?|cost of a website)\b/i, COST],
  [/\bsmall business(?:es)?\b/i, SMALL],
  [/\bstart-?ups?\b/i, STARTUP],
  [/\brestaurants?\b/i, RESTAURANT],
  [/\bmanufactur(?:ers?|ing)\b/i, FACTORY],
  [/\bSEO\b/, SEO],
];
