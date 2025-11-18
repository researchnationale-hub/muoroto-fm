import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create hosts
  const hosts = await Promise.all([
    prisma.host.upsert({
      where: { id: 'host-1' },
      update: {},
      create: {
        id: 'host-1',
        name: 'Wambui wa Kamande',
        bio: 'Experienced radio host with a passion for morning shows and spiritual content',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616c9c1e3c0?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-2' },
      update: {},
      create: {
        id: 'host-2',
        name: 'Henry Kissinger',
        bio: 'Dynamic presenter specializing in current affairs and entertainment',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-3' },
      update: {},
      create: {
        id: 'host-3',
        name: 'Mukuhi wa Maina',
        bio: 'Co-host of the popular morning show with expertise in social issues',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-4' },
      update: {},
      create: {
        id: 'host-4',
        name: 'Julie Wa Christopher',
        bio: 'Versatile host covering mid-morning shows and spiritual programs',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-5' },
      update: {},
      create: {
        id: 'host-5',
        name: 'Ambitious Alice',
        bio: 'Energetic afternoon host with focus on youth and entertainment',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-6' },
      update: {},
      create: {
        id: 'host-6',
        name: 'Njeri wa Kanyugi',
        bio: 'Evening drive host with expertise in lifestyle and entertainment',
        avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-7' },
      update: {},
      create: {
        id: 'host-7',
        name: 'Mugechi wa Mandevu',
        bio: 'Experienced evening presenter with deep knowledge of local culture',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-8' },
      update: {},
      create: {
        id: 'host-8',
        name: 'Kaka Davies',
        bio: 'Saturday entertainment specialist with focus on weekend programming',
        avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-9' },
      update: {},
      create: {
        id: 'host-9',
        name: 'Munyeki Sonko',
        bio: 'Weekend night show host specializing in entertainment and music',
        avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-10' },
      update: {},
      create: {
        id: 'host-10',
        name: 'Captain Kennedy Mwangi',
        bio: 'Sunday programming specialist with focus on cultural content',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-11' },
      update: {},
      create: {
        id: 'host-11',
        name: 'Julie Kamau Wa Christopher',
        bio: 'Sunday evening host with expertise in community programming',
        avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face'
      }
    }),
    prisma.host.upsert({
      where: { id: 'host-12' },
      update: {},
      create: {
        id: 'host-12',
        name: 'CowBoy Mukuhi wa Maina',
        bio: 'Country music specialist and Sunday night programming host',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face'
      }
    })
  ])

  // Create shows
  const shows = await Promise.all([
    // Weekday shows
    prisma.show.upsert({
      where: { id: 'show-1' },
      update: {},
      create: {
        id: 'show-1',
        title: 'Riruka',
        slug: 'riruka',
        description: 'Early morning spiritual and motivational content to start your day right',
        days: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
        startTime: '04:00',
        endTime: '06:00',
        coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-2' },
      update: {},
      create: {
        id: 'show-2',
        title: 'Ndama Neru (#TheDoublePivot)',
        slug: 'ndama-neru',
        description: 'Dynamic morning show with Henry Kissinger and Mukuhi wa Maina covering news, entertainment, and social issues',
        days: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
        startTime: '06:00',
        endTime: '10:00',
        coverImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-3' },
      update: {},
      create: {
        id: 'show-3',
        title: 'Kenga Kenga',
        slug: 'kenga-kenga',
        description: 'Mid-morning entertainment and lifestyle show with Julie Wa Christopher',
        days: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
        startTime: '10:00',
        endTime: '14:00',
        coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-4' },
      update: {},
      create: {
        id: 'show-4',
        title: 'Njaini Cia Jehova',
        slug: 'njaini-cia-jehova',
        description: 'Daily spiritual nourishment and religious programming',
        days: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
        startTime: '13:00',
        endTime: '14:00',
        coverImage: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a1d?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-5' },
      update: {},
      create: {
        id: 'show-5',
        title: 'Kuoya Kuoya',
        slug: 'kuoya-kuoya',
        description: 'Afternoon entertainment show with Ambitious Alice',
        days: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
        startTime: '14:00',
        endTime: '16:00',
        coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-6' },
      update: {},
      create: {
        id: 'show-6',
        title: 'Muoroto Xpress',
        slug: 'muoroto-xpress',
        description: 'Evening drive show with Njeri wa Kanyugi and Mugechi wa Mandevu',
        days: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
        startTime: '17:00',
        endTime: '21:00',
        coverImage: 'https://images.unsplash.com/photo-1485230895905-ec40ba03b92c?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-7' },
      update: {},
      create: {
        id: 'show-7',
        title: 'Githima Kia Mwihoko',
        slug: 'githima-kia-mwihoko',
        description: 'Evening spiritual programming with Wambui Wa Kamande',
        days: ['MON', 'TUE', 'WED', 'THU', 'FRI'],
        startTime: '19:00',
        endTime: '21:00',
        coverImage: 'https://images.unsplash.com/photo-1502768047081-9c8f5cd86374?w=800&h=600&fit=crop'
      }
    }),
    // Saturday shows
    prisma.show.upsert({
      where: { id: 'show-8' },
      update: {},
      create: {
        id: 'show-8',
        title: 'Hingura Ngoro',
        slug: 'hingura-ngoro',
        description: 'Saturday morning show with Henry Kissinger',
        days: ['SAT'],
        startTime: '06:00',
        endTime: '10:00',
        coverImage: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-9' },
      update: {},
      create: {
        id: 'show-9',
        title: 'Ndumo Non-Stop',
        slug: 'ndumo-non-stop',
        description: 'Non-stop music and entertainment with Mugechi wa Mandevu',
        days: ['SAT'],
        startTime: '10:00',
        endTime: '13:00',
        coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-10' },
      update: {},
      create: {
        id: 'show-10',
        title: 'Imbere Imbere',
        slug: 'imbere-imbere',
        description: 'Saturday afternoon programming with Njeri wa Kanyugi',
        days: ['SAT'],
        startTime: '12:00',
        endTime: '16:00',
        coverImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-11' },
      update: {},
      create: {
        id: 'show-11',
        title: 'Muoroto Iharoini',
        slug: 'muoroto-iharoini',
        description: 'Saturday evening entertainment with Kaka Davies',
        days: ['SAT'],
        startTime: '16:00',
        endTime: '20:00',
        coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-12' },
      update: {},
      create: {
        id: 'show-12',
        title: 'Muoroto Mugithi Night',
        slug: 'muoroto-mugithi-night',
        description: 'Saturday night entertainment with Munyeki Sonko',
        days: ['SAT'],
        startTime: '20:00',
        endTime: '23:59',
        coverImage: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop'
      }
    }),
    // Sunday shows
    prisma.show.upsert({
      where: { id: 'show-13' },
      update: {},
      create: {
        id: 'show-13',
        title: 'Kirimaini',
        slug: 'kirimaini',
        description: 'Sunday morning spiritual programming with Wambui wa Kamande',
        days: ['SUN'],
        startTime: '06:00',
        endTime: '10:00',
        coverImage: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a1d?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-14' },
      update: {},
      create: {
        id: 'show-14',
        title: 'Kinandu gia Kigooco',
        slug: 'kinandu-gia-kigooco',
        description: 'Sunday morning worship and praise with Ambitious Alice',
        days: ['SUN'],
        startTime: '10:00',
        endTime: '12:00',
        coverImage: 'https://images.unsplash.com/photo-1502768047081-9c8f5cd86374?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-15' },
      update: {},
      create: {
        id: 'show-15',
        title: 'Miruri ya tene',
        slug: 'miruri-ya-tene',
        description: 'Sunday afternoon cultural programming with Captain Kennedy Mwangi',
        days: ['SUN'],
        startTime: '12:00',
        endTime: '16:00',
        coverImage: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-16' },
      update: {},
      create: {
        id: 'show-16',
        title: 'Kwigarika Gigatorekia',
        slug: 'kwigarika-gigatorekia',
        description: 'Sunday evening community programming with Julie Kamau Wa Christopher',
        days: ['SUN'],
        startTime: '16:00',
        endTime: '20:00',
        coverImage: 'https://images.unsplash.com/photo-1485230895905-ec40ba03b92c?w=800&h=600&fit=crop'
      }
    }),
    prisma.show.upsert({
      where: { id: 'show-17' },
      update: {},
      create: {
        id: 'show-17',
        title: 'Muoroto Country',
        slug: 'muoroto-country',
        description: 'Sunday night country music with CowBoy Mukuhi wa Maina',
        days: ['SUN'],
        startTime: '21:00',
        endTime: '23:59',
        coverImage: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop'
      }
    }),
    // Friday night show
    prisma.show.upsert({
      where: { id: 'show-18' },
      update: {},
      create: {
        id: 'show-18',
        title: 'Muoroto Kigooco Night',
        slug: 'muoroto-kigooco-night',
        description: 'Friday night entertainment with Wambui Kamande',
        days: ['FRI'],
        startTime: '21:00',
        endTime: '23:59',
        coverImage: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop'
      }
    })
  ])

  // Create sample articles
  const articles = await Promise.all([
    prisma.article.upsert({
      where: { id: 'article-1' },
      update: {},
      create: {
        id: 'article-1',
        title: 'Muoroto FM Launches New Morning Show',
        slug: 'muoroto-fm-launches-new-morning-show',
        excerpt: 'Muoroto FM introduces an exciting new morning show format to better serve our listeners with quality content.',
        content: '<p>Muoroto FM is proud to announce the launch of our revamped morning show format, designed to bring you the best in news, entertainment, and spiritual content to start your day right.</p><p>Our new programming includes extended segments on current affairs, community highlights, and interactive sessions where listeners can share their thoughts and experiences.</p><p>The morning show runs from 6:00 AM to 10:00 AM every weekday, featuring our talented hosts Henry Kissinger and Mukuhi wa Maina.</p>',
        author: 'Editorial Team',
        publishedAt: new Date('2024-01-15'),
        status: 'PUBLISHED',
        coverImage: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop',
        tags: ['announcement', 'morning show', 'programming']
      }
    }),
    prisma.article.upsert({
      where: { id: 'article-2' },
      update: {},
      create: {
        id: 'article-2',
        title: 'Community Spotlight: Local Artists Featured',
        slug: 'community-spotlight-local-artists-featured',
        excerpt: 'Muoroto FM continues its commitment to supporting local talent by featuring emerging artists from our community.',
        content: '<p>This month, Muoroto FM shines a spotlight on talented local artists who are making waves in the music industry. Our programming includes special segments featuring these artists and their work.</p><p>We believe in supporting our local creative community and providing a platform for emerging talent to reach wider audiences.</p><p>Listen to our special programming throughout the week to discover amazing local artists and their stories.</p>',
        author: 'Arts Reporter',
        publishedAt: new Date('2024-01-10'),
        status: 'PUBLISHED',
        coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop',
        tags: ['community', 'artists', 'local talent']
      }
    }),
    prisma.article.upsert({
      where: { id: 'article-3' },
      update: {},
      create: {
        id: 'article-3',
        title: 'Technology and Radio: The Future of Broadcasting',
        slug: 'technology-and-radio-future-of-broadcasting',
        excerpt: 'Exploring how new technologies are shaping the future of radio broadcasting and listener experience.',
        content: '<p>The radio broadcasting industry is undergoing a significant transformation with the integration of new technologies. At Muoroto FM, we are embracing these changes to enhance our listener experience.</p><p>From digital streaming to interactive content, technology is opening up new possibilities for how we connect with our audience and deliver quality programming.</p><p>Our commitment to innovation ensures that we remain at the forefront of broadcasting technology while maintaining our core values of quality content and community service.</p>',
        author: 'Tech Editor',
        publishedAt: new Date('2024-01-05'),
        status: 'PUBLISHED',
        coverImage: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&h=600&fit=crop',
        tags: ['technology', 'broadcasting', 'innovation']
      }
    })
  ])

  // Create sample podcasts
  const podcasts = await Promise.all([
    prisma.podcast.upsert({
      where: { id: 'podcast-1' },
      update: {},
      create: {
        id: 'podcast-1',
        title: 'Muoroto FM Morning Highlights',
        youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        description: 'Weekly highlights from our popular morning shows featuring the best moments and interviews.',
        publishedAt: new Date('2024-01-12'),
        thumbnail: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop'
      }
    }),
    prisma.podcast.upsert({
      where: { id: 'podcast-2' },
      update: {},
      create: {
        id: 'podcast-2',
        title: 'Community Voices: Local Stories',
        youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        description: 'Hear from members of our community as they share their inspiring stories and experiences.',
        publishedAt: new Date('2024-01-08'),
        thumbnail: 'https://images.unsplash.com/photo-1485230895905-ec40ba03b92c?w=800&h=600&fit=crop'
      }
    })
  ])

  // Create site settings
  const settings = await Promise.all([
    prisma.siteSetting.upsert({
      where: { key: 'station_name' },
      update: {},
      create: {
        key: 'station_name',
        value: 'Muoroto FM'
      }
    }),
    prisma.siteSetting.upsert({
      where: { key: 'slogan' },
      update: {},
      create: {
        key: 'slogan',
        value: 'Mugambo Wa Ma'
      }
    }),
    prisma.siteSetting.upsert({
      where: { key: 'email' },
      update: {},
      create: {
        key: 'email',
        value: 'muorototv@gmail.com'
      }
    }),
    prisma.siteSetting.upsert({
      where: { key: 'whatsapp' },
      update: {},
      create: {
        key: 'whatsapp',
        value: '0719 303030 / +254 703 773524'
      }
    }),
    prisma.siteSetting.upsert({
      where: { key: 'about_text' },
      update: {},
      create: {
        key: 'about_text',
        value: 'Muoroto FM is a National Radio Station based in Nairobi County, Kenya. Our programs are based on the main interests of our audience, ranging from News, Human Interest discussions, Spiritual nourishment, and Entertainment among others. Our slogan is an assurance that our affirmative role in the Kenyan Society is to always produce veracious content through our Super Talented Staff.'
      }
    }),
    prisma.siteSetting.upsert({
      where: { key: 'social_links' },
      update: {},
      create: {
        key: 'social_links',
        value: {
          instagram: 'https://instagram.com/MuorotoFM',
          youtube: 'https://youtube.com/@muoroto_fm',
          facebook: 'https://www.facebook.com/share/1Cs91tmFJS/',
          x: 'https://x.com/MuorotoFM'
        }
      }
    }),
    prisma.siteSetting.upsert({
      where: { key: 'frequencies' },
      update: {},
      create: {
        key: 'frequencies',
        value: {
          'Nairobi, Kiambu': '98.1 FM',
          'Kirinyaga, Embu': '99.9 FM',
          'Nakuru, Laikipia': '107.8 FM',
          'Meru': '99.1 FM',
          'Mt. Kenya Region': '94.6 FM'
        }
      }
    })
  ])

  console.log('✅ Database seeded successfully!')
  console.log(`Created ${hosts.length} hosts`)
  console.log(`Created ${shows.length} shows`)
  console.log(`Created ${articles.length} articles`)
  console.log(`Created ${podcasts.length} podcasts`)
  console.log(`Created ${settings.length} site settings`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })