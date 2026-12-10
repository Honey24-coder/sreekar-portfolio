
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
    id: 'model-shoots',
    number: '07',
    title: 'MODEL & FASHION',
    type: 'PHOTOGRAPHY',
    year: '2025–2026',
    category: 'FASHION PHOTOGRAPHY',
    layout: 'fashion-3d',
    image: '/images/photography/fashion/cover.jpg',
    description:
      'An exploration of style, personality, composition and visual expression.',
    
shoots: [
  {
    id: 'shoot-01',
    title: 'MODEL 01',
    category: 'FASHION EDITORIAL',
    cover: '/images/photography/fashion/shoots/shoot-01/cover.jpg',
    photos: [
      '/images/photography/fashion/shoots/shoot-01/photo-01.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-02.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-03.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-04.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-05.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-06.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-07.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-08.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-09.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-10.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-11.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-12.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-13.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-14.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-15.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-16.jpg',
      '/images/photography/fashion/shoots/shoot-01/photo-17.jpg',
     

    ],
  },
  {
    id: 'shoot-02',
    title: 'MODEL 02',
    category: 'FASHION EDITORIAL',
    cover: '/images/photography/fashion/shoots/shoot-02/cover.jpg',
    photos: [
      
    ],
  },
  {
    id: 'shoot-03',
    title: 'MODEL 03',
    category: 'FASHION EDITORIAL',
    cover: '/images/photography/fashion/shoots/shoot-03/cover.jpg',
    photos: [
      '/images/photography/fashion/shoots/shoot-03/photo-01.jpg',
      '/images/photography/fashion/shoots/shoot-03/photo-02.jpg',
      '/images/photography/fashion/shoots/shoot-03/photo-03.jpg',
      '/images/photography/fashion/shoots/shoot-03/photo-04.jpg',
    ],
  },
  {
    id: 'shoot-04',
    title: 'MODEL 04',
    category: 'FASHION EDITORIAL',
    cover: '/images/photography/fashion/shoots/shoot-04/cover.jpg',
    photos: [
      '/images/photography/fashion/shoots/shoot-04/photo-01.jpg',
      '/images/photography/fashion/shoots/shoot-04/photo-02.jpg',
      '/images/photography/fashion/shoots/shoot-04/photo-03.jpg',
      '/images/photography/fashion/shoots/shoot-04/photo-04.jpg',
    ],
  },
  
],

   
    videos: []
  },
  {
    id: 'wish',
    number: '03',
    title: 'WISH',
    type: 'CINEMATOGRAPHY',
    year: '2025',
    category: 'EVENT COVERAGE',
    layout: 'event-story',
    image: '/images/events/WISH/cover.jpg',
    description:
      'A visual collection of event moments, people and experiences.',
    photos: [
      '/images/events/WISH/photo-01.jpg',
      '/images/events/WISH/photo-02.jpg',
      '/images/events/WISH/photo-03.jpg',
      '/images/events/WISH/photo-04.jpg',
      '/images/events/WISH/photo-05.jpg',
      '/images/events/WISH/photo-06.jpg',
      '/images/events/WISH/photo-07.jpg',
      '/images/events/WISH/photo-08.jpg',
      '/images/events/WISH/photo-09.jpg',
      '/images/events/WISH/photo-10.jpg',
      '/images/events/WISH/photo-11.jpg',
      '/images/events/WISH/photo-12.jpg',
      '/images/events/WISH/photo-13.jpg',
      '/images/events/WISH/photo-14.jpg',
      '/images/events/WISH/photo-15.jpg',
      '/images/events/WISH/photo-16.jpg'
      
    ],
   
  },

  {
    id: 'raghu-dixit',
    number: '04',
    title: 'Raghu Dixit',
    type: 'FILM',
    year: '2025',
    category: 'LIVE PERFORMANCE',
    layout: 'concert',
    image: '/images/events/Raghu Dixit/cover.jpg',
    description:
      'The energy, music and atmosphere of a live Raghu Dixit performance.',
    photos: [
      '/images/events/Raghu Dixit/photo-01.jpg',
      '/images/events/Raghu Dixit/photo-02.jpg',
      '/images/events/Raghu Dixit/photo-03.jpg',
      '/images/events/Raghu Dixit/photo-04.jpg',
      '/images/events/Raghu Dixit/photo-05.jpg',
      '/images/events/Raghu Dixit/photo-06.jpg',
      '/images/events/Raghu Dixit/photo-07.jpg',
      '/images/events/Raghu Dixit/photo-08.jpg',
     
    ],
   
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
      '/images/photography/portraits/photo-04.jpg',
      '/images/photography/portraits/photo-05.jpg',
      '/images/photography/portraits/photo-06.jpg',
      '/images/photography/portraits/photo-07.jpg',
      '/images/photography/portraits/photo-08.jpg',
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
