import image2 from '../assets/dishes/image2.jpg'
import espressoTonic from '../assets/dishes/espresso-tonic.jpg'
import image3 from '../assets/dishes/image3.jpg'
import image5 from '../assets/dishes/image5.jpg'
import image4 from '../assets/dishes/image4.jpg'
import image1 from '../assets/dishes/image1.jpg'

export const menuItems = [
  {
    id: 1,
    name: 'Truffle Mushroom Veloute',
    category: 'Starters',
    price: 18,
    description:
      'Silken mushroom broth with black truffle, chive oil, and toasted brioche.',
    chefSpecial: true,
    image: image1,
    alt: 'Truffle mushroom veloute in a ceramic bowl.',
    tone: 'gold',
  },
  {
    id: 2,
    name: 'Citrus Cured Scallops',
    category: 'Starters',
    price: 22,
    description:
      'Bright scallops with fennel, preserved lemon, dill, and olive emulsion.',
    chefSpecial: false,
    image: image2,
    alt: 'Citrus cured scallops arranged on a fine dining plate.',
    tone: 'sage',
  },
  {
    id: 3,
    name: 'Rosemary Lamb Rack',
    category: 'Mains',
    price: 44,
    description:
      'Lamb with black garlic jus, potato pave, baby leek, and rosemary crust.',
    chefSpecial: true,
    image: image3,
    alt: 'Rosemary lamb rack served with potato pave and jus.',
    tone: 'rose',
  },
  {
    id: 4,
    name: 'Sea Bass Meuniere',
    category: 'Mains',
    price: 39,
    description:
      'Crisp sea bass with brown butter, capers, asparagus, and herb salad.',
    chefSpecial: false,
    image: image4,
    alt: 'Sea bass meuniere plated with asparagus and herbs.',
    tone: 'sage',
  },
  {
    id: 5,
    name: 'Vanilla Panna Cotta',
    category: 'Desserts',
    price: 15,
    description:
      'Vanilla cream with poached berries, almond crumble, and orange zest.',
    chefSpecial: false,
    image: image5,
    alt: 'Vanilla panna cotta dessert with berries and crumble.',
    tone: 'rose',
  },
  {
    id: 6,
    name: 'LeZafran Espresso Tonic',
    category: 'Drinks',
    price: 11,
    description:
      'Cold espresso lifted with tonic, citrus peel, and a hint of cardamom.',
    chefSpecial: true,
    image: espressoTonic,
    alt: 'Espresso tonic in a tall glass with citrus peel.',
    tone: 'gold',
  },
]
