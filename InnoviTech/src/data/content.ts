export const site = {
  name: 'InoviTech',
  tagline: 'Design. Develop. Transform.',
  email: 'hello@inovitech.com',
  phone: '+000 000 0000',
  whatsapp: 'https://wa.me/0000000000',
  address: 'Africa · Remote & On-site',
} as const

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
] as const

export const services = [
  {
    id: 'web',
    title: 'Full Stack Web Development',
    description:
      'Custom websites, e-commerce, dashboards, and APIs built for performance and scale.',
    icon: '◈',
  },
  {
    id: 'mobile',
    title: 'Mobile Applications',
    description:
      'Android, iOS, and cross-platform apps for business, education, and startups.',
    icon: '◎',
  },
  {
    id: 'animation',
    title: '3D Animation & Motion',
    description:
      'Explainer videos, product visualization, and motion graphics that tell your story.',
    icon: '◇',
  },
  {
    id: 'design',
    title: 'Graphics & Branding',
    description:
      'Logos, UI/UX, social media kits, and print design that elevate your brand.',
    icon: '◆',
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description:
      'User-centered interfaces and prototypes that convert visitors into customers.',
    icon: '▣',
  },
  {
    id: 'solutions',
    title: 'Digital Solutions',
    description:
      'Church, school, booking, and office platforms tailored to your organization.',
    icon: '⬡',
  },
  {
    id: 'billboard',
    title: '3D Billboard & Outdoor Displays',
    description:
      'Eye-catching 3D billboard designs, digital signage, and outdoor advertising creatives for maximum brand impact.',
    icon: '▭',
  },
] as const

export const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '5+', label: 'Years Experience' },
  { value: '10+', label: 'Countries Served' },
] as const

export const whyChooseUs = [
  {
    title: 'End-to-End Delivery',
    description: 'From design to deployment — one team, one vision.',
  },
  {
    title: 'Africa-Ready, Global Quality',
    description: 'Local insight with world-class standards and support.',
  },
  {
    title: 'Creative + Technical',
    description: 'Developers and designers under one roof.',
  },
  {
    title: 'Transparent Process',
    description: 'Clear milestones, regular updates, and honest timelines.',
  },
] as const

export const testimonials = [
  {
    quote:
      'InoviTech transformed our online presence. Professional, fast, and always responsive.',
    author: 'Client Partner',
    role: 'Business Owner',
  },
  {
    quote:
      'Their team delivered our app on time with a polished UI our users love.',
    author: 'Startup Founder',
    role: 'Tech Startup',
  },
  {
    quote:
      'From branding to the final website — exceptional creative and technical work.',
    author: 'Organization Lead',
    role: 'Non-Profit',
  },
] as const

export const team = [
  { name: 'Leadership', role: 'Strategy & Growth', initials: 'LG' },
  { name: 'Development', role: 'Full Stack Engineering', initials: 'DEV' },
  { name: 'Design', role: 'UI/UX & Graphics', initials: 'DSN' },
  { name: 'Creative', role: '3D & Motion', initials: 'CRT' },
] as const

export const values = [
  'Innovation',
  'Integrity',
  'Excellence',
  'Collaboration',
  'Impact',
] as const

export const serviceTypes = [
  'Web Development',
  'Mobile App',
  '3D Animation',
  '3D Billboard & Outdoor Display',
  'Graphic Design',
  'UI/UX Design',
  'Branding',
  'Custom System',
  'Other',
] as const

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
] as const

export const portfolioCategories = [
  'All',
  'Web',
  'Mobile',
  'Branding',
  'Animation',
  'UI/UX',
] as const

export const portfolioProjects = [
  {
    id: 'ecom-01',
    title: 'E-Commerce Platform',
    description:
      'Full-featured online store with product catalog, cart, payments, and admin dashboard.',
    category: 'Web',
    icon: '◈',
    color: 'rgba(6, 182, 212, 0.25)',
    tags: ['React', 'Node.js', 'Stripe'],
  },
  {
    id: 'school-01',
    title: 'School Management System',
    description:
      'Digital platform for student registration, attendance, grades, and teacher management.',
    category: 'Web',
    icon: '◎',
    color: 'rgba(30, 58, 138, 0.35)',
    tags: ['Next.js', 'PostgreSQL', 'Auth'],
  },
  {
    id: 'church-01',
    title: 'Church Management App',
    description:
      'Member directory, event scheduling, giving tracking, and sermon archives.',
    category: 'Mobile',
    icon: '◉',
    color: 'rgba(139, 92, 246, 0.25)',
    tags: ['Flutter', 'Firebase'],
  },
  {
    id: 'brand-01',
    title: 'Corporate Brand Identity',
    description:
      'Complete brand package: logo, color palette, typography, and brand guidelines.',
    category: 'Branding',
    icon: '◆',
    color: 'rgba(245, 158, 11, 0.2)',
    tags: ['Logo Design', 'Print', 'Social Kit'],
  },
  {
    id: 'anim-01',
    title: '3D Product Showcase',
    description:
      'Animated 3D product visualization for a consumer electronics launch campaign.',
    category: 'Animation',
    icon: '◇',
    color: 'rgba(16, 185, 129, 0.2)',
    tags: ['Blender', 'Motion', '3D'],
  },
  {
    id: 'uiux-01',
    title: 'FinTech Dashboard',
    description:
      'User-centered dashboard for tracking transactions, budgets, and financial insights.',
    category: 'UI/UX',
    icon: '▣',
    color: 'rgba(6, 182, 212, 0.2)',
    tags: ['Figma', 'Prototyping', 'Research'],
  },
  {
    id: 'mobile-01',
    title: 'Delivery Tracking App',
    description:
      'Real-time parcel tracking, driver assignment, and customer notifications.',
    category: 'Mobile',
    icon: '◍',
    color: 'rgba(239, 68, 68, 0.18)',
    tags: ['React Native', 'Maps API', 'Push Notifications'],
  },
  {
    id: 'brand-02',
    title: 'Startup Visual Identity',
    description:
      'Brand strategy, naming, logo design, and pitch deck for an early-stage tech startup.',
    category: 'Branding',
    icon: '⬡',
    color: 'rgba(139, 92, 246, 0.2)',
    tags: ['Strategy', 'Logo', 'Pitch Deck'],
  },
] as const

export const blogCategories = [
  'All',
  'Tech',
  'Design',
  'Business',
  'AI',
  'Startup',
] as const

export type BlogCategory = (typeof blogCategories)[number]

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: Exclude<BlogCategory, 'All'>
  author: string
  authorRole: string
  date: string
  readTime: number
  featured: boolean
  accent: string
  icon: string
  image: string
  body: string[]
  tags: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-every-business-needs-a-website-in-2025',
    title: 'Why Every Business Needs a Website in 2025',
    excerpt:
      'A strong online presence is no longer optional. Discover how a professional website drives trust, leads, and revenue for businesses of any size.',
    category: 'Business',
    author: 'InoviTech Team',
    authorRole: 'Digital Strategy',
    date: '2025-05-10',
    readTime: 5,
    featured: true,
    accent: 'rgba(6, 182, 212, 0.25)',
    icon: '◈',
    image: 'https://picsum.photos/seed/business-website/800/420',
    tags: ['Web', 'Business', 'Digital Strategy'],
    body: [
      'In 2025, your website is your most powerful sales tool. Studies consistently show that over 80% of customers research a business online before making a purchase decision. If you are not present online, you are invisible to most of your potential clients.',
      'A professional website does more than display your contact details. It builds credibility, showcases your services, answers common questions, and converts visitors into paying customers around the clock — even while you sleep.',
      'For small and medium businesses in Africa and beyond, the barrier to having a great website has never been lower. Modern frameworks like React and Next.js allow developers to build fast, secure, and beautiful websites that rank on Google and load in under two seconds even on mobile.',
      'Beyond the basics, consider your website as an investment. A well-built site typically pays for itself within months through increased inquiries, improved client trust, and reduced friction in your sales process. Whether you are a startup, a church, a school, or an established company, your digital presence defines how the world sees you.',
      'At InoviTech, we have helped dozens of organizations across Africa build websites that do not just look great but actively grow their business. If you are ready to take your digital presence seriously, we would love to help you get started.',
    ],
  },
  {
    slug: 'top-ui-design-trends-2025',
    title: 'Top UI Design Trends Shaping the Web in 2025',
    excerpt:
      'From glassmorphism to AI-generated interfaces, here are the design trends that top digital agencies are using to build stunning products.',
    category: 'Design',
    author: 'InoviTech Design',
    authorRole: 'UI/UX Team',
    date: '2025-04-22',
    readTime: 6,
    featured: false,
    accent: 'rgba(139, 92, 246, 0.25)',
    icon: '◆',
    image: 'https://picsum.photos/seed/ui-design-trends/800/420',
    tags: ['UI/UX', 'Design Trends', 'Frontend'],
    body: [
      'Design in 2025 is all about depth, motion, and personality. The era of flat, lifeless interfaces is giving way to rich visual experiences that feel almost physical. Here are the trends leading the charge.',
      'Glassmorphism 2.0 has matured beyond the blurred-card aesthetic. Designers are now combining it with layered depth, variable blur intensities, and dynamic lighting to create interfaces that feel genuinely three-dimensional. Combined with dark backgrounds and vibrant color accents, the result is a premium feel that signals quality.',
      'Micro-animations are becoming a design standard, not an extra. Every button press, page transition, and form interaction is an opportunity to delight users and reinforce the product\'s personality. Libraries like Framer Motion make this accessible even for relatively small teams.',
      'AI-assisted design is changing workflows dramatically. Tools like Figma AI can suggest layout options, generate copy variations, and auto-fill realistic placeholder content. This frees designers to focus on the strategic and creative decisions rather than repetitive production tasks.',
      'Typography is getting bolder. Oversized headline fonts, kinetic text animations, and mixed type scales are all appearing more frequently in agency work. Fonts like Sora, Cabinet Grotesk, and Clash Display are replacing the safe sans-serifs of previous years.',
      'At InoviTech, we integrate these trends thoughtfully into client projects — always ensuring that aesthetics serve usability rather than sacrificing it. Good design should be felt before it is noticed.',
    ],
  },
  {
    slug: 'react-native-vs-flutter-2025',
    title: 'React Native vs Flutter in 2025: Which Should You Choose?',
    excerpt:
      'Both are mature, production-ready frameworks. But which one is right for your next mobile project? We break down the real-world differences.',
    category: 'Tech',
    author: 'InoviTech Dev',
    authorRole: 'Mobile Engineering',
    date: '2025-04-05',
    readTime: 8,
    featured: false,
    accent: 'rgba(16, 185, 129, 0.2)',
    icon: '◎',
    image: 'https://picsum.photos/seed/mobile-development/800/420',
    tags: ['Mobile', 'React Native', 'Flutter'],
    body: [
      'Choosing a cross-platform mobile framework in 2025 is easier than it was three years ago — both React Native and Flutter have matured significantly. But they still serve different teams, budgets, and product philosophies.',
      'React Native remains the choice for web teams moving into mobile. If your team already writes React and TypeScript, the learning curve is gentle and code can often be shared between web and mobile. The Expo ecosystem has made local development, over-the-air updates, and app store submissions dramatically simpler.',
      'Flutter, backed by Google, offers a fundamentally different model. Instead of bridging to native UI components, Flutter renders every pixel itself using its own engine. The result is pixel-perfect consistency across Android, iOS, and now web and desktop. For apps that need a highly custom, branded UI or need to run on multiple platforms simultaneously, Flutter is hard to beat.',
      'Performance has largely converged. React Native\'s new architecture (Fabric + JSI) closes the gap significantly. Flutter still has a slight edge on animation-heavy UIs, but for the majority of business apps the difference is imperceptible to end users.',
      'Team composition is often the deciding factor. React Native is JavaScript; Flutter is Dart. Most African development teams have more JavaScript talent available, making React Native the lower-risk choice for projects with tight timelines or growing teams.',
      'At InoviTech, we use both — Flutter for projects that require a premium, custom-designed experience, and React Native for teams that need to move fast or share logic with a web frontend. We would be happy to advise on which suits your specific project.',
    ],
  },
  {
    slug: 'how-ai-is-changing-software-development',
    title: 'How AI Is Changing Software Development in Africa',
    excerpt:
      'AI coding tools, automated testing, and LLM-driven design are reshaping how developers work. Here is what African tech teams need to know.',
    category: 'AI',
    author: 'InoviTech Team',
    authorRole: 'Innovation Lead',
    date: '2025-03-18',
    readTime: 7,
    featured: false,
    accent: 'rgba(245, 158, 11, 0.2)',
    icon: '▣',
    image: 'https://picsum.photos/seed/artificial-intelligence/800/420',
    tags: ['AI', 'Dev Tools', 'Africa Tech'],
    body: [
      'Artificial intelligence is not replacing developers — it is making good developers dramatically more productive. For African tech teams, this is a major levelling opportunity.',
      'AI pair-programming tools like GitHub Copilot and Claude Code can generate boilerplate, suggest bug fixes, write tests, and even scaffold entire modules from a description. Developers who adopt these tools are reporting 30 to 50 percent productivity gains on routine tasks, freeing them to focus on architecture and user-facing logic.',
      'On the design side, AI tools are beginning to translate wireframes directly into code. Figma plugins powered by large language models can generate React components from a selected frame, dramatically cutting the time between design handoff and running UI.',
      'Automated testing is another area seeing rapid AI-driven improvement. Tools that analyze your codebase and generate meaningful unit and integration tests reduce QA cycles and catch regressions that would otherwise reach production.',
      'For startups and agencies in Africa, the practical implication is clear: a small, AI-augmented team can now produce output that previously required a team twice its size. This reduces costs, shortens timelines, and opens up service offerings that were previously impractical.',
      'At InoviTech, we actively integrate AI tooling into our development workflow and are building AI-assisted features for client products. The developers who thrive in the next decade will be those who learn to direct AI as a skilled collaborator rather than resist it as a threat.',
    ],
  },
  {
    slug: 'building-your-first-startup-website',
    title: 'Building Your First Startup Website: A Practical Guide',
    excerpt:
      'From picking a domain to launching in under two weeks. A no-nonsense checklist for early-stage founders who need to ship fast.',
    category: 'Startup',
    author: 'InoviTech Team',
    authorRole: 'Startup Advisor',
    date: '2025-02-27',
    readTime: 6,
    featured: false,
    accent: 'rgba(30, 58, 138, 0.3)',
    icon: '◇',
    image: 'https://picsum.photos/seed/startup-launch/800/420',
    tags: ['Startup', 'Web Dev', 'Launch'],
    body: [
      'Your startup website does not need to be perfect on day one. It needs to be live, credible, and functional enough to close your first handful of customers. Here is a practical path from zero to launch in under two weeks.',
      'Week one: nail the foundations. Buy your domain (keep it short, memorable, and ending in .com or your country TLD). Set up hosting on Vercel, Netlify, or a similar platform. Write five pages worth of core content: Home, About, Services or Products, Pricing, and Contact. Do not overthink the copy — clarity beats cleverness every time.',
      'For the design, choose a proven color palette and stick to two fonts maximum. Dark backgrounds signal tech-forward confidence; light backgrounds signal approachability. Neither is wrong — pick one and be consistent. Use a component library or template to save time on the visual layer and invest that time in writing clear, benefit-focused headlines.',
      'Week two: connect the pipes. Set up a contact form that emails you directly. Add Google Analytics or Plausible for traffic visibility from day one. Submit your sitemap to Google Search Console. Set up basic SEO: title tags, meta descriptions, and an og:image for link sharing.',
      'On launch day, post on LinkedIn, WhatsApp groups, and every community you are part of. Ask five people in your target audience to click through and give honest feedback. Iterate within the first 48 hours based on what you learn.',
      'A live, imperfect website beats a perfect website that is six months away. Get it out there and improve it in public. At InoviTech, we help startups ship fast without sacrificing quality. Reach out if you need a team behind you.',
    ],
  },
  {
    slug: '3d-animation-in-business-marketing',
    title: '3D Animation: The Secret Weapon for Modern Business Marketing',
    excerpt:
      'Video content drives 80% more engagement than static images. Discover how 3D animation is helping businesses explain, sell, and stand out.',
    category: 'Design',
    author: 'InoviTech Creative',
    authorRole: '3D & Motion Team',
    date: '2025-02-10',
    readTime: 5,
    featured: false,
    accent: 'rgba(239, 68, 68, 0.18)',
    icon: '⬡',
    image: 'https://picsum.photos/seed/3d-animation/800/420',
    tags: ['3D Animation', 'Marketing', 'Video'],
    body: [
      'Still images have limits. A product photo shows what something looks like; a 3D animation shows how it works, how it feels, and why it matters. That experiential quality is precisely why 3D animation is becoming a standard tool in forward-thinking marketing teams.',
      'Explainer animations are the most common entry point. A 60-90 second animated video that breaks down a complex product or service can replace pages of text and be repurposed across your website, social media, pitch decks, and sales emails. Done well, it becomes a core sales asset that pays dividends for years.',
      'Product visualization is transforming e-commerce and manufacturing marketing. Instead of expensive photoshoots, brands can commission a photorealistic 3D model of their product and generate unlimited renders from any angle, in any color, against any background. The cost and flexibility advantages are significant.',
      'For African brands entering regional or global markets, animation levels the playing field. A well-produced animation signals the same quality and professionalism as work produced by agencies in New York or London, but can be delivered at a fraction of the cost by a talented local team.',
      'At InoviTech, our 3D and motion team works with clients across product launches, social campaigns, and brand storytelling. If you are curious how animation could work for your business, we offer free consultations and concept discussions.',
    ],
  },
]
