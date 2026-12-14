import pastry1a from './images/pastry1.jpg';
import pastry1b from './images/pastry1a.jpg';
import pastry2a from './images/pastry2.jpg';
import pastry2b from './images/pastry2a.jpg';
import pastry3a from './images/pastry3.jpg';
import pastry3b from './images/pastry3a.jpg';
import pastry4a from './images/pastry4.jpg';
import pastry4b from './images/pastry4a.jpg';


import eclair1 from './images/eclair1.jpg';
import eclair1a from './images/eclair1a.jpg';
import eclair2 from './images/eclair2.jpg';
import eclair2a from './images/eclair2a.jpg';

import cheesecake1 from './images/cheesecake1.jpg';
import cheesecake1a from './images/cheesecake1a.jpg';


const productsData = {
  Pastries: [
    {
      name: "Cassata Pastry",
      images: [pastry1a, pastry1b],
      reviews: "47 reviews",
      price: "Rs. 499",
      colors: ["#ff0000", "#f99"],
      tag: "Bestseller"
    },
    {
      name: "Orange Truffle Pastry",
      images: [pastry2a, pastry2b],
      reviews: "No reviews",
      price: "Rs. 399",
      colors: ["#f66", "#faa"],
      tag: "New"
    },
    {
      name: "KitKat Pastry",
      images: [pastry3a, pastry3b],
      reviews: "22 reviews",
      price: "Rs. 450",
      colors: ["#800000", "#c33"]
    },
    {
      name: "RasMalai Pastry",
      images: [pastry4a, pastry4b],
      reviews: "13 reviews",
      price: "Rs. 420",
      colors: ["#ff77aa", "#ff99cc"]
    },
    
  ],

  Eclairs: [
    {
      name: "Lash Drama Mascara",
      images: [eclair1, eclair1a],
      reviews: "47 reviews",
      price: "Rs. 470",
      colors: ["#000000", "#222222"],
      tag: "Bestseller"
    },
    {
      name: "Smoky Nights Palette",
      images: [eclair2, eclair2a],
      reviews: "No reviews",
      price: "Rs. 499",
      colors: ["#444", "#888"],
      tag: "Bestseller"
    },

  ],

  Cakes: [
    {
      name: "Radiant Foundation",
      images: [cheesecake1, cheesecake1a],
      reviews: "47 reviews",
      price: "Rs. 799",
      colors: ["#e0b097", "#f1c8a7"]
    },

    
  ],

  Tools: [],
  Combos: []
};

export default productsData;
