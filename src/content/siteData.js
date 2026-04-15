const pomegranateSwap = new URL('../../images/pomo swap.png', import.meta.url).href
const orangeSwap = new URL('../../images/orange swap.png', import.meta.url).href
const berrySwap = new URL('../../images/berry swap.png', import.meta.url).href
const heroOne = new URL('../../images/hero 1.png', import.meta.url).href
const locationVisit = new URL('../../images/location and visit.png', import.meta.url).href

export const directionsUrl =
  'https://www.google.com/maps/search/?api=1&query=Dilsukhnagar%2C+beside+Vijaya+Diagnostic+Centre'

export const lummiImages = {
  heroBottle: {
    src: 'https://assets.lummi.ai/assets/Qme9R28LvWBPmapMcsgC5U2FEcft5r2ZT1t13NTX1YQiwC?auto=format&w=1600',
    alt: 'Minimalist juice bottles on a soft-toned background',
    credit: 'Lummi - Minimalist Juice Bottles',
    page: 'https://www.lummi.ai/photo/minimalist-juice-bottles-lqm0a',
  },
  freshBottle: {
    src: 'https://assets.lummi.ai/assets/QmfXrJXiiF8pDahVgQjjAr7ZP3jKDsU6FgAVuJBvhPkwyy?auto=format&w=1600',
    alt: 'Fresh fruits arranged around a juice bottle',
    credit: 'Lummi - Fresh Fruits and Bottle',
    page: 'https://www.lummi.ai/photo/fresh-fruits-and-bottle-3ahfs',
  },
  tropicalJuice: {
    src: 'https://assets.lummi.ai/assets/QmVDSLM8CJjEgJNUnDbNzNxvaa7UmyEXu7wxsmZEYDvZ7A?auto=format&w=1200',
    alt: 'Orange juice bottle with passion fruit and mango',
    credit: 'Lummi - Tropical Juice Display',
    page: 'https://www.lummi.ai',
  },
  tropicalFruit: {
    src: 'https://assets.lummi.ai/assets/QmZpUD2EWg7momW19NctRynywBvk5gb61sgVLftjPQS5Hb?auto=format&w=1200',
    alt: 'Tropical fruit arrangement around a bright juice bottle',
    credit: 'Lummi - Tropical Fruit Display',
    page: 'https://www.lummi.ai',
  },
  heroOne: {
    src: heroOne,
    alt: 'FruitOra hero bottle image',
  },
  locationVisit: {
    src: locationVisit,
    alt: 'FruitOra location and visit image',
  },
}

export const products = [
  {
    name: 'Pomegranate Blast',
    benefit: 'A bright, clean pour that feels bold and steady.',
    price: '₹140',
    image: {
      src: pomegranateSwap,
      alt: 'Pomegranate Blast juice bottle',
    },
  },
  {
    name: 'Citrus Orange',
    benefit: 'A fresh, sunlit glass for a lighter daily reset.',
    price: '₹100',
    image: {
      src: orangeSwap,
      alt: 'Citrus Orange juice bottle',
    },
  },
  {
    name: 'Mixed Berry',
    benefit: 'A softer, fuller blend with a calm fruit finish.',
    price: '₹150',
    image: {
      src: berrySwap,
      alt: 'Mixed Berry juice bottle',
    },
  },
]
