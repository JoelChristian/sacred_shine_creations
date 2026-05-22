export interface Product {
  name: string;
  image: string;
  originalPrice: string;
  sellingPrice: string;
  soldOut: boolean;
}

export const products: Product[] = [
  {
    name: 'Rose Bloom Earrings',
    image: '/holder_sample.jpeg',
    originalPrice: '₹1,299',
    sellingPrice: '₹799',
    soldOut: false,
  },
  {
    name: 'Long Hanging Earrings',
    image: '/holder_sample.jpeg',
    originalPrice: '₹2,599',
    sellingPrice: '₹999',
    soldOut: false,
  },
  {
    name: 'Golden Leaf Hoops',
    image: '/holder_sample.jpeg',
    originalPrice: '₹1,499',
    sellingPrice: '₹949',
    soldOut: false,
  },
  {
    name: 'Pearl Drops',
    image: '/holder_sample.jpeg',
    originalPrice: '₹1,099',
    sellingPrice: '₹699',
    soldOut: true,
  },
  {
    name: 'Crystal Petal Studs',
    image: '/holder_sample.jpeg',
    originalPrice: '₹1,199',
    sellingPrice: '₹849',
    soldOut: false,
  },
];
