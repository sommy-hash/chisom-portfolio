import bcrypt from 'bcryptjs'
import { prisma } from '~/server/utils/prisma'

export default defineNitroPlugin(async () => {
  const config = useRuntimeConfig()

  try {
  // Create admin user on first boot only.
  // Refuse to seed with weak/missing credentials so a forgotten env var
  // cannot land a known password on a public deployment.
  const adminCount = await prisma.adminUser.count()
  if (adminCount === 0) {
    const email = config.adminEmail
    const password = config.adminPassword
    const name = config.adminName || 'Chisom'

    if (!email || !password || password.length < 16) {
      console.warn('[seed] Skipping admin seed: ADMIN_EMAIL and ADMIN_PASSWORD (>=16 chars) must be set')
    } else if (/^changeme/i.test(password) || /password/i.test(password)) {
      console.warn('[seed] Skipping admin seed: ADMIN_PASSWORD matches a known-weak pattern')
    } else {
      const passwordHash = await bcrypt.hash(password, 12)
      await prisma.adminUser.create({ data: { email: email.toLowerCase().trim(), passwordHash, name } })
      console.log('[seed] Admin user created')
    }
  }

  // Seed projects if none exist
  const projectCount = await prisma.project.count()
  if (projectCount === 0) {
    await prisma.project.createMany({
      data: [
        {
          image: '/projects/konectgate.png',
          name: 'Konectgate',
          tags: ['Web App', 'Website'],
          categories: ['apps', 'websites'],
          description: 'As the founding designer at Konectgate, I led the design of the open banking ecosystem, across web apps, developer tools, and internal admin platforms.',
          href: '#',
          order: 0,
          featured: true,
        },
        {
          image: '/projects/resolve.png',
          name: 'Revolve',
          tags: ['Website'],
          categories: ['websites'],
          description: 'I led the redesign of the cross-border payment platform to improve conversion and clearly communicate the product\'s value and business objectives.',
          href: '#',
          order: 1,
          featured: true,
        },
        {
          image: '/projects/dubby.png',
          name: 'Dubby Educators',
          tags: ['Website'],
          categories: ['websites'],
          description: 'Designed the website for Dubby Educators, crafting a structured digital presence for an academy offering educational programs and learning opportunities.',
          href: '#',
          order: 2,
          featured: true,
        },
        {
          image: '/projects/rambini.png',
          name: 'Rambini',
          tags: ['Mobile App'],
          categories: ['apps'],
          description: 'I designed Rambini, a Tinder-style food delivery app that allows users to discover meals through swipe-based interactions, making food selection more engaging.',
          href: '/case-study/rambini',
          order: 3,
          featured: true,
        },
        {
          image: '/projects/graycrest.png',
          name: 'Graycrest',
          tags: ['Website'],
          categories: ['websites'],
          description: 'The existing experience felt disconnected from the brand Graycrest had already become. This redesign focused on giving the company a sharper, more intentional online presence through cleaner structure and refined visuals.',
          href: '#',
          order: 4,
          featured: false,
        },
        {
          image: '/projects/hegal-cakes.png',
          name: 'Hegal Cakes',
          tags: ['Website'],
          categories: ['websites'],
          description: 'I designed the digital experience for Hegal Cakes with a focus on strong product presentation, clear structure, and an inviting browsing experience that reflects the warmth of the brand.',
          href: '#',
          order: 5,
          featured: false,
        },
      ],
    })
    console.log('[seed] Projects seeded')
  }

  // Seed reviews if none exist
  const reviewCount = await prisma.review.count()
  if (reviewCount === 0) {
    await prisma.review.createMany({
      data: [
        {
          text: '<b><span class="underline-dots">Chisom</span></b> is great to work with she\'s my go to designer, understands everything and knows exactly what I want. Very quick and fast as well. Lovely working with her. Easy, fast and uncomplicated ❤️',
          name: 'Artus G.',
          role: 'Founder',
          company: 'Lunar Solutions',
          avatar: '/clients/artus.jpg',
          col: 'left',
          order: 0,
        },
        {
          text: '<b><span class="underline-dots">Chisom is more than a designer</span></b> - she\'s a strategic partner. She turns complex ideas into intuitive, high-quality designs while maintaining speed and attention to detail. Her work consistently delivers polished, scalable products that stand out. A truly valuable partner to any team!',
          name: 'Sylvester-Paul E.',
          role: 'CTO',
          company: 'GrayCrest Technologies Limited',
          avatar: '/clients/sylvester.jpg',
          col: 'left',
          order: 1,
        },
        {
          text: 'I had the pleasure of working with <b>Chisom</b> on a food delivery app and a cake company website. She showed <b><span class="underline-dots">A Strong Understanding Of Product Vision And User Needs</span></b>, while remaining highly responsive and adaptable throughout. Her thoughtful, user-focused approach made the collaboration a great experience.',
          name: 'Abayomi A.',
          role: 'Founder',
          company: 'Larvabox',
          avatar: '/clients/abayomi.png',
          col: 'right',
          order: 2,
        },
      ],
    })
    console.log('[seed] Reviews seeded')
  }

  // Seed services if none exist
  const serviceCount = await prisma.service.count()
  if (serviceCount === 0) {
    await prisma.service.createMany({
      data: [
        {
          title: 'Mobile & Web Apps',
          description: 'End-to-end product design covering user flows, information architecture, and high-fidelity interfaces with clarity, usability, and smooth development prioritized.',
          image: '/design.png',
          order: 0,
        },
        {
          title: 'Websites & Landing Pages',
          description: 'Structured, conversion-focused designs with clear hierarchy and detailed prototypes that define how the final experience should look and perform.',
          image: '/design.png',
          order: 1,
        },
      ],
    })
    console.log('[seed] Services seeded')
  }

  // Seed FAQs if none exist
  const faqCount = await prisma.fAQ.count()
  if (faqCount === 0) {
    await prisma.fAQ.createMany({
      data: [
        {
          question: 'What types of projects do you work on?',
          answer: 'I work on mobile apps, web apps, websites, and landing pages — primarily in fintech and digital platforms. I\'m comfortable across the full product lifecycle, from early-stage concepts to polished, dev-ready designs.',
          order: 0,
        },
        {
          question: 'What\'s your typical process like?',
          answer: 'I start with understanding the problem — the users, the business goals, and the constraints. From there I move into wireframes, iterate quickly, and get to high-fidelity designs with detailed specs for handoff. I stay involved through development to make sure things land right.',
          order: 1,
        },
        {
          question: 'Do you work with developers?',
          answer: 'Yes, and I enjoy it. I design with implementation in mind — using components, clear specs, and organised Figma files. I\'m comfortable hopping into a call to walk through designs and answer questions during build.',
          order: 2,
        },
        {
          question: 'How much do you charge?',
          answer: 'It depends on the scope, timeline, and type of engagement. I work on project-based and retainer arrangements. Reach out with some details and I\'ll get back to you with a number that makes sense.',
          order: 3,
        },
      ],
    })
    console.log('[seed] FAQs seeded')
  }

  // Seed playground images if none exist
  const playgroundCount = await prisma.playgroundImage.count()
  if (playgroundCount === 0) {
    await prisma.playgroundImage.createMany({
      data: [
        { src: '/playground/invite.png', label: 'Invite & Earn', order: 0 },
        { src: '/playground/triply.png', label: 'Triply home screen', order: 1 },
        { src: '/playground/car-booking.png', label: 'Car booking', order: 2 },
        { src: '/playground/nexo-home.png', label: 'Nexo home', order: 3 },
        { src: '/playground/booking.png', label: 'Booking', order: 4 },
        { src: '/playground/delivery.png', label: 'Delivery', order: 5 },
        { src: '/playground/lyst.png', label: 'Lyst', order: 6 },
        { src: '/playground/fuel.png', label: 'Fuel', order: 7 },
        { src: '/playground/car.png', label: 'Car condition overview', order: 8 },
        { src: '/playground/nexo-cards.png', label: 'Nexo cards', order: 9 },
        { src: '/playground/nexo-onboarding.png', label: 'Nexo onboarding', order: 10 },
        { src: '/playground/next-onboarding-light.png', label: 'Onboarding light', order: 11 },
        { src: '/playground/subscription.png', label: 'Subscription details', order: 12 },
        { src: '/playground/wakajeje.png', label: 'WakaJeje', order: 13 },
      ],
    })
    console.log('[seed] Playground images seeded')
  }

  // Seed hero content if none exists
  const heroCount = await prisma.heroContent.count()
  if (heroCount === 0) {
    await prisma.heroContent.create({
      data: {
        headline: 'Good Products Become Great\nWith the right designer.',
        subheadline: 'I\'m Chisom Chukwuemeka-Eke, a product designer who sweats the details so your users never have to, and your business always benefits. I design <span class="text-[#2A2A2A]">fintech</span> and <span class="text-[#2A2A2A]">digital platforms</span> with a focus on system architecture, usability, and scalable product thinking.',
        ctaLabel: 'Book a call',
        ctaLink: '#',
        emailLabel: 'Send an email',
        email: 'sommyeke@gmail.com',
      },
    })
    console.log('[seed] Hero content seeded')
  }

  // Seed about content if none exists
  const aboutCount = await prisma.aboutContent.count()
  if (aboutCount === 0) {
    await prisma.aboutContent.create({
      data: {
        statusText: '[Status: Probably inside Figma right now.]',
        headline: 'Is This Mic On?\nAlright, let\'s do this properly.',
        paragraphs: [
          'I studied Chemistry before finding my way into <b class="text-[#2A2A2A]">product design</b> — which explains why I naturally obsess over systems, structure, and how things work beneath the surface.',
          'What started as curiosity quickly turned into a full-blown rabbit hole.',
          'Now, I spend my days <b class="text-[#2A2A2A]">designing</b> digital products, <b class="text-[#2A2A2A]">refining</b> user flows, <b class="text-[#2A2A2A]">building</b> interfaces, and <b class="text-[#2A2A2A]">helping</b> teams turn complex ideas into experiences people can actually enjoy using.',
        ],
        sectionTitle: 'Things Permanently Taking Up Space In My Head...',
        items: [
          'Products that feel intuitive from the first interaction',
          'The tiny details people don\'t consciously notice, but definitely feel',
          'Structure, spacing, and visual rhythm',
          'Why plantain tastes better when fried (Remains a mystery to me)',
        ],
      },
    })
    console.log('[seed] About content seeded')
  }

  // Seed site config if none exists
  const configCount = await prisma.siteConfig.count()
  if (configCount === 0) {
    await prisma.siteConfig.create({ data: { availableForWork: true } })
    console.log('[seed] Site config seeded')
  }

  // Seed contact links if none exist
  const contactCount = await prisma.contactLink.count()
  if (contactCount === 0) {
    await prisma.contactLink.createMany({
      data: [
        { label: 'Email', value: 'sommyeke@gmail.com', href: 'mailto:sommyeke@gmail.com', external: false, download: false, iconName: 'sms', order: 0 },
        { label: 'LinkedIn', value: 'linkedin.com/in/chisom-chukwuemeka-eke/', href: 'https://linkedin.com/in/chisom-chukwuemeka-eke/', external: true, download: false, iconName: 'linkedin', order: 1 },
        { label: 'Twitter/X', value: '@_nanasommy_', href: 'https://x.com/_nanasommy_', external: true, download: false, iconName: 'x', order: 2 },
        { label: 'Behance', value: 'behance.net/chisomeke', href: 'https://behance.net/chisomeke', external: true, download: false, iconName: 'behance', order: 3 },
        { label: 'Resume', value: 'Download PDF', href: '/resume.pdf', external: false, download: true, iconName: 'document', order: 4 },
      ],
    })
    console.log('[seed] Contact links seeded')
  }
  } catch (err: unknown) {
    const status = (err as { statusCode?: number })?.statusCode
    const msg = (err as Error)?.message ?? ''
    if (status === 503 || msg.includes('unavailable')) {
      console.warn('[seed] Skipped — database unreachable. Whitelist your IP in MongoDB Atlas Network Access.')
    } else {
      console.error('[seed] Failed:', msg)
    }
  }
})
