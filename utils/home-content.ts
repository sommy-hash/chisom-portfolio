// Shown when the reviews API has nothing to give (for example, local work
// without a database). Reviews saved in the admin always win.
export const fallbackReviews = [
  { id: 'emeka', name: 'Emeka C.', role: 'Founder', company: 'Konectgate', avatar: 'https://res.cloudinary.com/dxrhauaoz/image/upload/v1785619965/chisom/fa5kyg2tlqeu55vln5xg.png', text: 'Over the past two years, <b>Chisom</b> has been instrumental in shaping our product, combining exceptional UI/UX design skills with strong strategic thinking. <b>She consistently transforms complex problems into intuitive user experiences, challenges assumptions with thoughtful insights, and collaborates seamlessly across teams.</b> Her creativity, dedication, and product mindset have made a lasting impact, and I highly recommend her to any team seeking a talented and passionate product designer.' },
  { id: 'sylvester', name: 'Sylvester-Paul E.', role: 'CTO', company: 'Gray Crest', avatar: '/clients/sylvester.jpg', text: '<b>Chisom is more than a designer</b> - she\'s a strategic partner. She turns complex ideas into intuitive, high-quality designs while maintaining speed and attention to detail. Her work consistently delivers polished, scalable products that stand out. A truly valuable partner to any team!' },
  { id: 'abayomi', name: 'Abayomi A.', role: 'Founder', company: 'Larvabox', avatar: '/clients/abayomi.png', text: 'I had the pleasure of working with <b>Chisom</b> on a food delivery app and a cake company website. She showed <b>a strong understanding of product vision and user needs</b>, while remaining highly responsive and adaptable throughout. Her thoughtful, user-focused approach made the collaboration a great experience.' },
  { id: 'artus', name: 'Artus G.', role: 'Founder', company: 'Lunar Solutions', avatar: '/clients/artus.jpg', text: '<b>Chisom</b> is great to work with she\'s my go to designer, understands everything and knows exactly what I want. Very quick and fast as well. Lovely working with her. Easy, fast and uncomplicated ❤️' },
]

export const resumeFile = '/resume/chisom-chukwuemeka-eke-resume.pdf'

export const jobs: { company: string; role: string; dates: string; note: string; url?: string }[] = [
  { company: 'Semplo', role: 'product designer', dates: 'Oct 2026 to now', note: 'I lead product design for an enterprise project management platform, and I built the design system that keeps it consistent.' },
  { company: 'Gray Crest', role: 'freelance product designer', dates: 'Sep 2025 to Jun 2026', note: 'I designed for clients in fintech, SaaS and e‑commerce, and my design systems cut engineering handoff time by about 25%.' },
  { company: 'Lunar Solutions', role: 'freelance product designer', dates: 'Nov 2025 to Feb 2026', note: 'I delivered 150+ screens, prototypes and design documentation for the client projects of a team in Zurich.' },
  { company: 'Larvabox', role: 'product designer, contract', dates: 'Apr to Sep 2025', note: 'The only designer on Rambini, from the customer app to the admin portal. I also redesigned Hegai Cakes, and mobile conversions rose 45%.' },
  { company: 'Konectgate', role: 'product designer', dates: 'Sep 2024 to Dec 2025', note: 'I led design for an open banking platform of 12 products, and built a design system that 5 teams worked from.' },
]

// Quiet rows on the home page. The image shows beside the mouse.
// tone tints the white behind it, zoom closes in on the phone, side is where the picture must touch the edge.
export type Row = { name: string; what: string; to?: string; image?: string; tone?: string; zoom?: number; side?: 'right' }

// No previews here: the cards above already show each project.
export const projects: Row[] = [
  { name: 'Rambini', what: 'swipe-to-order food app', to: '/case-study/rambini' },
  { name: 'Nexo', what: 'virtual cards, fintech concept', to: '/case-study/nexo' },
  { name: 'Dubby Educators', what: 'school website', to: 'https://dubbyeducators.com/' },
  { name: 'Mediconect', what: 'telehealth concept', to: '/case-study/mediconect' },
  { name: 'Hegai Cakes', what: 'cake shop website', to: 'https://www.hegaicakes.com/' },
]

// The swipeable cards above those rows. Images live in public/cards.
export const projectCards: { name: string; line: string; to: string; kind: 'phone' | 'site'; tone: string; image: string; width: number; height: number }[] = [
  { name: 'Rambini', line: 'Order food by swiping', to: '/case-study/rambini', kind: 'phone', tone: '#7a2a26', image: 'rambini', width: 440, height: 944 },
  { name: 'Nexo', line: 'A card for every checkout', to: '/case-study/nexo', kind: 'phone', tone: '#33265f', image: 'nexo', width: 440, height: 952 },
  { name: 'Dubby Educators', line: 'Online lessons for kids', to: 'https://dubbyeducators.com/', kind: 'site', tone: '#22563f', image: 'dubby', width: 840, height: 697 },
  { name: 'Mediconect', line: 'See a doctor from home', to: '/case-study/mediconect', kind: 'phone', tone: '#2a4a7c', image: 'mediconect', width: 440, height: 952 },
  { name: 'Hegai Cakes', line: '45% more mobile conversions', to: 'https://www.hegaicakes.com/', kind: 'site', tone: '#7c3f58', image: 'hegai', width: 694, height: 576 },
]

export const explorations: Row[] = [
  { name: 'Capsule', what: 'AI stylist, mobile app', image: '/mockups/capsule.webp', tone: '#f1ebe3' },
  { name: 'Triply', what: 'travel, mobile app', image: '/mockups/travel.webp', tone: '#e3ebf5', zoom: 1.12, side: 'right' },
  { name: 'Lyst', what: 'gifting, mobile app', image: '/mockups/gifts.webp', tone: '#f5e4f1', zoom: 1.14 },
  { name: 'Wakajeje', what: 'car rental, mobile app', image: '/mockups/wakajeje.webp', tone: '#dfeaf3', zoom: 1.2 },
  { name: 'UI playground', what: 'ongoing', to: '/playground', image: '/mockups/run.webp', tone: '#e6efe2', zoom: 1.1 },
]

// The moving strip on the home page. Add a logo file to public/companies to
// replace a plain name; ratio is the logo's width divided by its height.
export const companies: { name: string; logo?: string; ratio?: number; height?: number; showName?: boolean }[] = [
  { name: 'Semplo', logo: '/companies/semplo.webp', ratio: 4.01 },
  { name: 'Konectgate', logo: '/companies/konectgate.webp', ratio: 5.76 },
  { name: 'Gray Crest', logo: '/companies/graycrest.webp', ratio: 0.93, showName: true },
  { name: 'Lunar Solutions', logo: '/companies/lunar.webp', ratio: 5.04 },
  { name: 'Dubby Educators', logo: '/companies/dubby.webp', ratio: 3.16, height: 34 },
  { name: 'Larvabox', logo: '/companies/larvabox.svg', ratio: 0.705, showName: true },
]

// Shown when the About content saved in the admin can't be reached.
export const fallbackAbout = {
  statusText: '[Status: Probably inside Figma right now.]',
  headline: 'Is this mic on?\nAlright, let\'s do this properly.',
  paragraphs: [
    'I studied Chemistry before finding my way into <b>product design</b>, which explains why I naturally obsess over systems, structure, and how things work beneath the surface.',
    'What started as curiosity quickly turned into a full-blown rabbit hole.',
    'Now, I spend my days <b>designing</b> digital products, <b>refining</b> user flows, <b>building</b> interfaces, and <b>helping</b> teams turn complex ideas into experiences people can actually enjoy using.',
  ],
  items: [
    'Products that feel intuitive from the first interaction',
    'The tiny details people don\'t consciously notice, but definitely feel',
    'Structure, spacing, and visual rhythm',
    'Why plantain tastes better when fried (remains a mystery to me)',
  ],
}

// The playground wall, for when the images saved in the admin can't be reached.
// A copy of the admin's list, in the same order: image, name, and its post on X.
export const fallbackPlayground = [
  ['invite', 'Invite & Earn', '1986056546778755192'],
  ['triply', 'Triply home screen', '2012140833810923645'],
  ['car-booking', 'Car booking', '1975166406233641407'],
  ['https://res.cloudinary.com/dxrhauaoz/image/upload/v1779911874/chisom/f7kbnuf3zvjziubx1rws.png', 'Run stats', '2054847453325566237'],
  ['nexo-home', 'Nexo home', '2017210570177499342'],
  ['delivery', 'Delivery', '1993614995461177570'],
  ['booking', 'Booking', '2042560389666214104'],
  ['lyst', 'Lyst', '2017253887963504973'],
  ['car', 'Car condition overview', '1983877529665441888'],
  ['fuel', 'Fuel', '2045086281391034443'],
  ['nexo-cards', 'Nexo cards', '1996147925592727717'],
  ['nexo-onboarding', 'Nexo onboarding', '1991446631791882429'],
  ['next-onboarding-light', 'Onboarding light', '1991780984799522824'],
  ['wakajeje', 'WakaJeje', '1974374998447174031'],
  ['subscription', 'Subscription details', '2044716685718884652'],
].map(([file, label, post]) => ({ id: file!, src: file!.startsWith('http') ? file! : `/playground/${file}.png`, label: label!, href: `https://x.com/_nanasommy_/status/${post}` as string | null }))

// The Contact page, for when what's saved in the admin can't be reached.
export const fallbackContact = [
  { id: 'email', label: 'Email', value: 'sommyeke@gmail.com', href: 'mailto:sommyeke@gmail.com', external: false, download: false },
  { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/chisom-chukwuemeka-eke', href: 'https://linkedin.com/in/chisom-chukwuemeka-eke/', external: true, download: false },
  { id: 'x', label: 'Twitter/X', value: '@_nanasommy_', href: 'https://x.com/_nanasommy_', external: true, download: false },
  { id: 'behance', label: 'Behance', value: 'behance.net/chisomeke', href: 'https://behance.net/chisomeke', external: true, download: false },
  { id: 'resume', label: 'Resume', value: 'Download PDF', href: resumeFile, external: false, download: true },
]
