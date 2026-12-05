
export const projects = [
  {
    id: 'manipal',
    number: '01',
    title: 'MANIPAL INSTITUTIONS',
    type: 'CINEMATOGRAPHY',
    year: '2025–2026',
    category: 'COLLEGE EVENTS',
    layout: 'college-events',
    image: '/images/events/manipal/cover.jpg',
    description:
      'A collection of moments, celebrations, performances and experiences captured across Manipal Institutions.',
    location: 'Manipal, India',

    events: [
  {
    id: 'event-01',
    title: 'EVENT 01',
    photos: Array.from({ length: 5 }, (_, i) =>
      `/images/events/manipal/event-01/photo-${String(i + 1).padStart(2, '0')}.jpg`
    ),
  },
  {
    id: 'event-02',
    title: 'EVENT 02',
    photos: Array.from({ length: 15 }, (_, i) =>
      `/images/events/manipal/event-02/photo-${String(i + 1).padStart(2, '0')}.jpg`
    ),
  },
  {
    id: 'event-03',
    title: 'EVENT 03',
    photos: Array.from({ length: 9 }, (_, i) =>
      `/images/events/manipal/event-03/photo-${String(i + 1).padStart(2, '0')}.jpg`
    ),
  },
  {
    id: 'event-04',
    title: 'EVENT 04',
    photos: Array.from({ length: 9 }, (_, i) =>
      `/images/events/manipal/event-04/photo-${String(i + 1).padStart(2, '0')}.jpg`
    ),
  },
],
  },

  {
    id: 'nagarjuna',
    number: '02',
    title: 'NAGARJUNA INSTITUTIONS',
    type: 'CINEMATOGRAPHY',
    year: '2025–2026',
    category: 'COLLEGE EVENTS',
    layout: 'photo-trail',
    image: '/images/events/nagarjuna/cover.jpg',
    description:
      'A visual collection of campus celebrations, college events and unforgettable experiences.',

    events: [
      {
        id: 'nagarjuna-event-01',
        title: 'COLLEGE FEST',
        description:
          'A visual collection of the energy, celebrations and experiences.',
        photos: Array.from({ length: 38 }, (_, i) =>
  `/images/events/nagarjuna/event-01/photo-${String(i + 1).padStart(2, '0')}.jpg`
),
        reels: [],
        videos: []
      }
    ]
  },

{
  id: 'small-events',
  number: '09',
  title: 'SMALL EVENTS',
  type: 'PHOTOGRAPHY',
  year: '2025–2026',
  category: 'EVENT PHOTOGRAPHY',
  layout: 'small-events-gallery',
  image: '/images/events/small-events/cover.jpg',
  description:
    'A collection of celebrations, gatherings and beautiful moments.',

  events: Array.from({ length: 6 }, (_, eventIndex) => ({
    id: `small-event-${eventIndex + 1}`,
    title: `EVENT ${String(eventIndex + 1).padStart(2, '0')}`,
    photos: Array.from({ length: 5 }, (_, photoIndex) =>
      `/images/events/small-events/event-${String(eventIndex + 1).padStart(2, '0')}/photo-${String(photoIndex + 1).padStart(2, '0')}.jpg`
    ),
  })),
},

  
  {
    id: 'wish',
    number: '03',
    title: 'WISH',
    type: 'CINEMATOGRAPHY',
    year: '2025',
    category: 'EVENT COVERAGE',
    layout: 'event-story',
    image: '/images/events/wish/cover.jpg',
    description:
      'A visual collection of event moments, people and experiences.',
    photos: [
      '/images/events/wish/photo-01.jpg',
      '/images/events/wish/photo-02.jpg',
      '/images/events/wish/photo-03.jpg'
    ],
    reels: [
      {
        title: 'WISH Highlights',
        src: '/videos/wish/reel-01.mp4',
        thumbnail: '/images/events/wish/reel-cover.jpg'
      }
    ],
    videos: []
  },

  {
    id: 'raghu-dixit',
    number: '04',
    title: 'RAGHU DIXIT LIVE',
    type: 'FILM',
    year: '2025',
    category: 'LIVE PERFORMANCE',
    layout: 'concert',
    image: '/images/events/performances/raghu-dixit-cover.jpg',
    description:
      'The energy, music and atmosphere of a live Raghu Dixit performance.',
    photos: [
      '/images/events/performances/raghu-dixit/photo-01.jpg',
      '/images/events/performances/raghu-dixit/photo-02.jpg',
      '/images/events/performances/raghu-dixit/photo-03.jpg'
    ],
    reels: [
      {
        title: 'Live Performance Reel',
        src: '/videos/performances/raghu-dixit-reel.mp4',
        thumbnail: '/images/events/performances/raghu-dixit-reel-cover.jpg'
      }
    ],
    videos: [
      {
        title: 'Live Performance Film',
        src: '/videos/performances/raghu-dixit-film.mp4',
        thumbnail: '/images/events/performances/raghu-dixit-video-cover.jpg'
      }
    ]
  },

  {
    id: 'dj-fiktitious',
    number: '05',
    title: 'DJ FIKTITIOUS',
    type: 'FILM',
    year: '2025',
    category: 'LIVE PERFORMANCE',
    layout: 'concert',
    image: '/images/events/performances/dj-fiktitious-cover.jpg',
    description:
      'Lights, music and the atmosphere of a live DJ performance.',
    photos: [
      '/images/events/performances/dj-fiktitious/photo-01.jpg',
      '/images/events/performances/dj-fiktitious/photo-02.jpg'
    ],
    reels: [
      {
        title: 'Performance Highlights',
        src: '/videos/performances/dj-fiktitious-reel.mp4',
        thumbnail: '/images/events/performances/dj-fiktitious-reel-cover.jpg'
      }
    ],
    videos: []
  },

  {
    id: 'portraits',
    number: '06',
    title: 'PORTRAITS & PEOPLE',
    type: 'PHOTOGRAPHY',
    year: '2025–2026',
    category: 'PORTRAIT PHOTOGRAPHY',
    layout: 'editorial',
    image: '/images/photography/portraits/cover.jpg',
    description:
      'People, expressions and stories captured through portrait photography.',
    photos: [
      '/images/photography/portraits/photo-01.jpg',
      '/images/photography/portraits/photo-02.jpg',
      '/images/photography/portraits/photo-03.jpg',
      '/images/photography/portraits/photo-04.jpg'
    ],
    reels: [
  {
    title: 'Portrait Film 01',
    src: '/videos/portraits/portrait-01.mp4',
    thumbnail: '/images/photography/portraits/reel-cover-01.jpg'
  },
  {
    title: 'Behind The Scenes',
    src: '/videos/portraits/portrait-02.mp4',
    thumbnail: '/images/photography/portraits/reel-cover-02.jpg'
  },
  {
    title: 'Portrait Film 02',
    src: '/videos/portraits/portrait-03.mp4',
    thumbnail: '/images/photography/portraits/reel-cover-03.jpg'
  }
],
    videos: []
  },

  {
    id: 'model-shoots',
    number: '07',
    title: 'MODEL & FASHION',
    type: 'PHOTOGRAPHY',
    year: '2025–2026',
    category: 'FASHION PHOTOGRAPHY',
    layout: 'editorial',
    image: '/images/photography/fashion/cover.jpg',
    description:
      'An exploration of style, personality, composition and visual expression.',
    photos: [
      '/images/photography/fashion/photo-01.jpg',
      '/images/photography/fashion/photo-02.jpg',
      '/images/photography/fashion/photo-03.jpg'
    ],
    reels: [
  {
    title: 'Portrait Film 01',
    src: '/videos/portraits/portrait-01.mp4',
    thumbnail: '/images/photography/portraits/reel-cover-01.jpg'
  },
  {
    title: 'Portrait Film 02',
    src: '/videos/portraits/portrait-02.mp4',
    thumbnail: '/images/photography/portraits/reel-cover-02.jpg'
  },
  {
    title: 'Portrait Film 03',
    src: '/videos/portraits/portrait-03.mp4',
    thumbnail: '/images/photography/portraits/reel-cover-03.jpg'
  }
],
    videos: []
  },

  {
    id: 'nature',
    number: '08',
    title: 'OUTSIDE THE FRAME',
    type: 'PHOTOGRAPHY',
    year: '2025–2026',
    category: 'NATURE & LIFESTYLE',
    layout: 'visual-journal',
    image: '/images/photography/nature/cover.jpg',
    description:
      'A personal visual journal of nature, landscapes and everyday moments.',
    photos: [
      '/images/photography/nature/photo-01.jpg',
      '/images/photography/nature/photo-02.jpg',
      '/images/photography/nature/photo-03.jpg'
    ],
    reels: [],
    videos: []
  },
  
  

];


export const services = [
  {
    n: '01',
    title: 'Photography',
    desc: 'Portraits, fashion, lifestyle, events and brand imagery.'
  },
  {
    n: '02',
    title: 'Videography',
    desc: 'Cinematic films, campaigns, events and visual stories.'
  },
  {
    n: '03',
    title: 'Editing',
    desc: 'Thoughtful colour, pacing and post-production finishing.'
  }
];
