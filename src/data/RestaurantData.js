export const RESTAURANTS = [
  {
    id: 'sandwich-club',
    title: 'The Sandwich Club',
    tagline: 'Fresh subs and wraps',
    tags: 'Sandwiches, Deli',
    eta: '15-25 min',
    price: '$$',
    rating: 4.6,
    image: require('../../assets/sandwich.jpg'),
    menu: [
      {
        section: 'Sandwiches',
        contents: [
          { id: 'blt', title: 'BLT', description: 'Bacon, lettuce and tomato', price: 6.5, inStock: true, image: require('../../assets/toast.jpg') },
          { id: 'club', title: 'Club Sandwich', description: 'Triple decker classic', price: 7.5, inStock: true, image: require('../../assets/sandwich.jpg') },
          { id: 'corn', title: 'Corn on Cob', description: 'MMM Corn', price: 3.0, inStock: false, image: require('../../assets/corn.jpg') },
        ],
      },
    ],
  },
  {
    id: 'strawberry-lodge',
    title: 'Big Strawberry Lodge',
    tagline: 'Fruits and bites',
    tags: 'Dessert, Snacks',
    eta: '20-30 min',
    price: '$$$',
    rating: 4.3,
    image: require('../../assets/strawberry-restaurant.jpg'),
    menu: [
      {
        section: 'Snacks',
        contents: [
          { id: 'choc-cupcake', title: 'Chocolate Cupcake', description: 'Rich cocoa sponge', price: 3.5, inStock: true, image: require('../../assets/icee.jpg') },
          { id: 'popcorn', title: 'Popcorn', description: 'Salted, buttery', price: 2.5, inStock: true, image: require('../../assets/popcorn.jpg') },
          { id: 'redvelvet', title: 'Red Velvet Cupcake', description: 'Cream cheese frosting', price: 3.8, inStock: false, image: require('../../assets/icecream.jpg') },
        ],
      },
      {
        section: 'Drinks',
        contents: [
          { id: 'lemonade', title: 'Lemonade', description: 'Fresh squeezed', price: 2.2, inStock: true, image: require('../../assets/apple.jpg') },
          { id: 'icedtea', title: 'Iced Tea', description: 'Classic black tea', price: 2.4, inStock: true, image: require('../../assets/popsicle.jpg') },
        ],
      },
    ],
  },
  {
    id: 'different-place',
    title: 'A Different Place',
    tagline: 'Pizzas',
    tags: 'Pizza, Italian',
    eta: '25-40 min',
    price: '$$',
    rating: 4.1,
    image: require('../../assets/pumpkin.png'),
    menu: [
      {
        section: 'Snacks',
        contents: [
          { id: 'maggies-pizza', title: "Maggie's Pizza", description: 'House special', price: 9.0, inStock: true, image: require('../../assets/icee.jpg') },
          { id: 'popcorn2', title: 'Popcorn', description: 'Salted, buttery', price: 2.5, inStock: true, image: require('../../assets/popcorn.jpg') },
        ],
      },
      {
        section: 'Drinks',
        contents: [
          { id: 'lemonade2', title: 'Lemonade', description: 'Fresh squeezed', price: 2.2, inStock: true, image: require('../../assets/apple.jpg') },
        ],
      },
    ],
  },
  {
    id: 'wills-restaurant',
    title: "Will's Restaurant",
    tagline: 'Pizzas',
    tags: 'Pizza, Italian',
    eta: '25-40 min',
    price: '$$$',
    rating: 4.4,
    image: require('../../assets/wills-restaturant.jpg'),
    menu: [
      {
        section: 'Snacks',
        contents: [
          { id: 'maggies-pizza2', title: "Maggie's Pizza", description: 'House special', price: 9.0, inStock: true, image: require('../../assets/icee.jpg') },
          { id: 'icedtea2', title: 'Iced Tea', description: 'Classic black tea', price: 2.4, inStock: false, image: require('../../assets/popsicle.jpg') },
        ],
      },
    ],
  },
];