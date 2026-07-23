import { FoodItem, Review, Coupon, Order } from '../types';

export const HERO_IMAGE_URL = '/src/assets/images/crisp_crust_hero_1784756500318.jpg';
export const COMBO_BANNER_URL = '/src/assets/images/crisp_crust_combo_1784756513096.jpg';

export const MENU_ITEMS: FoodItem[] = [
  // --- BURGERS ---
  {
    id: 'burger-1',
    name: 'The Crisp Smash Double',
    category: 'burgers',
    price: 480,
    rating: 4.9,
    reviewsCount: 342,
    description: 'Two grass-fed smashed beef patties, crispy caramelized edges, double aged cheddar, grilled onions, house garlic aioli, and crispy pickle ribbons on a toasted brioche bun.',
    calories: 890,
    prepTimeMinutes: 12,
    tags: ['Best Seller', 'Chef Special'],
    image: HERO_IMAGE_URL,
    isAvailable: true,
    customizationGroups: [
      {
        id: 'patty-count',
        title: 'Choose Patty Option',
        required: true,
        options: [
          { id: 'double', name: 'Double Patty (Standard)', price: 0 },
          { id: 'triple', name: 'Triple Patty Smash (+ 120 ETB)', price: 120 },
          { id: 'single', name: 'Single Patty (- 70 ETB)', price: -70 }
        ]
      },
      {
        id: 'bun-type',
        title: 'Choose Bun',
        required: true,
        options: [
          { id: 'brioche', name: 'Toasted Butter Brioche', price: 0 },
          { id: 'potato', name: 'Soft Potato Roll', price: 0 },
          { id: 'gluten-free', name: 'Gluten-Free Artisan Bun (+ 60 ETB)', price: 60 },
          { id: 'lettuce-wrap', name: 'Keto Crisp Lettuce Wrap', price: 0 }
        ]
      },
      {
        id: 'extra-toppings',
        title: 'Extra Add-ons',
        required: false,
        maxSelect: 4,
        options: [
          { id: 'applewood-bacon', name: 'Crispy Smoked Beef Bacon', price: 80 },
          { id: 'truffle-glaze', name: 'Black Truffle Glaze', price: 50 },
          { id: 'avocado', name: 'Fresh Hass Avocado Slices', price: 70 },
          { id: 'fried-egg', name: 'Sunny Side Up Egg', price: 50 },
          { id: 'jalapenos', name: 'Fire-Roasted Jalapeños', price: 30 }
        ]
      }
    ]
  },
  {
    id: 'burger-2',
    name: 'Smoked Truffle Bacon Melt',
    category: 'burgers',
    price: 520,
    rating: 4.95,
    reviewsCount: 218,
    description: 'Custom blend beef patty topped with black truffle butter, crispy smoked beef bacon, melted Swiss cheese, caramelized shallots, and wild mushroom reduction.',
    calories: 940,
    prepTimeMinutes: 15,
    tags: ['Chef Special', 'New'],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    customizationGroups: [
      {
        id: 'cheese-type',
        title: 'Cheese Selection',
        required: true,
        options: [
          { id: 'swiss', name: 'Aged Swiss Gruyere', price: 0 },
          { id: 'smoked-gouda', name: 'Smoked Dutch Gouda (+ 30 ETB)', price: 30 },
          { id: 'extra-cheddar', name: 'Double Sharp Cheddar (+ 40 ETB)', price: 40 }
        ]
      },
      {
        id: 'sauce-level',
        title: 'Truffle Sauce Level',
        required: true,
        options: [
          { id: 'normal', name: 'Standard Truffle Drizzle', price: 0 },
          { id: 'extra', name: 'Extra Truffle Lover (+ 40 ETB)', price: 40 },
          { id: 'side', name: 'Truffle Aioli on the Side (+ 20 ETB)', price: 20 }
        ]
      }
    ]
  },
  {
    id: 'burger-3',
    name: 'Spicy Honey Diablo Chicken',
    category: 'burgers',
    price: 450,
    rating: 4.8,
    reviewsCount: 189,
    description: 'Crispy buttermilk fried chicken breast drenched in habanero hot honey glaze, crunchy cucumber pickles, and creamy garlic jalapeno slaw on brioche.',
    calories: 820,
    prepTimeMinutes: 12,
    tags: ['Spicy', 'Best Seller'],
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    customizationGroups: [
      {
        id: 'spice-level',
        title: 'Select Spice Level',
        required: true,
        options: [
          { id: 'mild', name: 'Mild Hot Honey', price: 0 },
          { id: 'hot', name: 'Spicy Diablo (Popular)', price: 0 },
          { id: 'ghost', name: 'Inferno Ghost Pepper Hot (+ 20 ETB)', price: 20 }
        ]
      }
    ]
  },
  {
    id: 'burger-4',
    name: 'Plant-Power Avocado Crunch',
    category: 'burgers',
    price: 460,
    rating: 4.75,
    reviewsCount: 142,
    description: 'House-made crispy chickpea & roasted beet patty, fresh smashed avocado, crisp arugula, tomato chutney, and vegan lemon herb tahini on artisan sourdough.',
    calories: 620,
    prepTimeMinutes: 10,
    tags: ['Vegetarian', 'New'],
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    customizationGroups: [
      {
        id: 'vegan-cheese',
        title: 'Add Vegan Cheese',
        required: false,
        options: [
          { id: 'no-cheese', name: 'No Cheese', price: 0 },
          { id: 'vegan-cheddar', name: 'Melted Vegan Cheddar (+ 50 ETB)', price: 50 }
        ]
      }
    ]
  },

  // --- PIZZAS ---
  {
    id: 'pizza-1',
    name: 'Artisan Pepperoni & Hot Honey',
    category: 'pizzas',
    price: 750,
    rating: 4.96,
    reviewsCount: 512,
    description: '72-hour fermented sourdough crust, San Marzano tomato sauce, cup & char pepperoni crispy cups, fresh fior di latte mozzarella, hot honey drizzle, and fresh basil.',
    calories: 1280,
    prepTimeMinutes: 18,
    tags: ['Best Seller', 'Chef Special', 'Spicy'],
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    customizationGroups: [
      {
        id: 'pizza-size',
        title: 'Select Size',
        required: true,
        options: [
          { id: 'medium-12', name: 'Medium 12" (6 Slices)', price: 0 },
          { id: 'large-16', name: 'Large 16" (8 Slices, + 180 ETB)', price: 180 },
          { id: 'personal-10', name: 'Personal 10" (4 Slices, - 140 ETB)', price: -140 }
        ]
      },
      {
        id: 'crust-style',
        title: 'Select Crust Type',
        required: true,
        options: [
          { id: 'sourdough', name: 'Signature Wood-Fired Sourdough', price: 0 },
          { id: 'stuffed-cheese', name: 'Garlic Mozzarella Stuffed Crust (+ 120 ETB)', price: 120 },
          { id: 'gluten-free-crust', name: 'Crispy Cauliflower Gluten-Free (+ 100 ETB)', price: 100 },
          { id: 'thin-crisp', name: 'Ultra Thin & Crispy Crust', price: 0 }
        ]
      },
      {
        id: 'extra-pizza-toppings',
        title: 'Extra Pizza Toppings',
        required: false,
        options: [
          { id: 'extra-pepperoni', name: 'Extra Cup & Char Pepperoni (+ 90 ETB)', price: 90 },
          { id: 'burrata-ball', name: 'Whole Fresh Burrata Ball Center (+ 150 ETB)', price: 150 },
          { id: 'roasted-garlic', name: 'Roasted Garlic Cloves (+ 40 ETB)', price: 40 },
          { id: 'hot-honey-dip', name: 'Extra Hot Honey Dipping Cup (+ 50 ETB)', price: 50 }
        ]
      }
    ]
  },
  {
    id: 'pizza-2',
    name: 'Smoked Burrata Margherita Supreme',
    category: 'pizzas',
    price: 690,
    rating: 4.88,
    reviewsCount: 290,
    description: 'Wood-fired tomato sauce base topped with fresh smoked burrata, roasted cherry tomatoes, extra virgin Tuscan olive oil, Maldon sea salt, and tear-cut basil.',
    calories: 1050,
    prepTimeMinutes: 15,
    tags: ['Vegetarian', 'Chef Special'],
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    customizationGroups: [
      {
        id: 'pizza-size',
        title: 'Select Size',
        required: true,
        options: [
          { id: 'medium-12', name: 'Medium 12"', price: 0 },
          { id: 'large-16', name: 'Large 16" (+ 180 ETB)', price: 180 }
        ]
      },
      {
        id: 'crust-style',
        title: 'Select Crust Type',
        required: true,
        options: [
          { id: 'sourdough', name: 'Signature Wood-Fired Sourdough', price: 0 },
          { id: 'stuffed-cheese', name: 'Garlic Mozzarella Stuffed Crust (+ 120 ETB)', price: 120 }
        ]
      }
    ]
  },
  {
    id: 'pizza-3',
    name: 'The Flame Carnivore Feast',
    category: 'pizzas',
    price: 820,
    rating: 4.92,
    reviewsCount: 380,
    description: 'Packed with wood-smoked beef bacon, spicy sausage, smoked ham, pepperoni, mozzarella, and smoky barbecue tomato glaze on our crisp crust.',
    calories: 1450,
    prepTimeMinutes: 20,
    tags: ['Best Seller'],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
    customizationGroups: [
      {
        id: 'pizza-size',
        title: 'Select Size',
        required: true,
        options: [
          { id: 'medium-12', name: 'Medium 12"', price: 0 },
          { id: 'large-16', name: 'Large 16" (+ 180 ETB)', price: 180 }
        ]
      }
    ]
  },
  {
    id: 'pizza-4',
    name: 'Truffle Wild Mushroom & Goat Cheese',
    category: 'pizzas',
    price: 780,
    rating: 4.85,
    reviewsCount: 164,
    description: 'White garlic cream base, roasted wild cremini mushrooms, caramelized onions, goat cheese crumbles, white truffle oil, and baby arugula.',
    calories: 1120,
    prepTimeMinutes: 16,
    tags: ['Vegetarian', 'New'],
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    isAvailable: true
  },

  // --- COMBOS ---
  {
    id: 'combo-1',
    name: 'Crisp & Crust Ultimate Feast for 2',
    category: 'combos',
    price: 1200,
    rating: 4.98,
    reviewsCount: 420,
    description: 'Includes 1x Crisp Smash Double Burger, 1x 12" Artisan Pepperoni Pizza, 1x Truffle Parmesan Fries, and 2x Craft Sodas. Save 350 ETB!',
    calories: 2200,
    prepTimeMinutes: 20,
    tags: ['Best Seller', 'Chef Special'],
    image: COMBO_BANNER_URL,
    isAvailable: true,
    customizationGroups: [
      {
        id: 'drink-selection',
        title: 'Select 2 Drinks',
        required: true,
        options: [
          { id: 'cola-diet', name: '1x Craft Cola & 1x Diet Cola', price: 0 },
          { id: 'lemonade-2', name: '2x House Strawberry Lemonade (+ 50 ETB)', price: 50 },
          { id: 'shakes-2', name: 'Upgrade to 2x Handcrafted Milkshakes (+ 180 ETB)', price: 180 }
        ]
      }
    ]
  },
  {
    id: 'combo-2',
    name: 'Family Game Night Mega Box',
    category: 'combos',
    price: 1850,
    rating: 4.93,
    reviewsCount: 275,
    description: '2x Large 16" Pizzas of your choice, 12x Crispy Buffalo Wings, Loaded Bacon Cheese Tots, and a 2-Liter Soda bottle.',
    calories: 3800,
    prepTimeMinutes: 25,
    tags: ['Best Seller'],
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80',
    isAvailable: true
  },

  // --- SIDES ---
  {
    id: 'side-1',
    name: 'Truffle Parmesan Waffle Fries',
    category: 'sides',
    price: 280,
    rating: 4.89,
    reviewsCount: 620,
    description: 'Golden extra crisp waffle cut potatoes tossed in black truffle oil, aged Parmigiano-Reggiano, and fresh chopped parsley with garlic dip.',
    calories: 520,
    prepTimeMinutes: 8,
    tags: ['Best Seller', 'Vegetarian'],
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
    isAvailable: true
  },
  {
    id: 'side-2',
    name: 'Crispy Buffalo Chicken Tenders',
    category: 'sides',
    price: 340,
    rating: 4.82,
    reviewsCount: 310,
    description: 'Hand-breaded jumbo chicken tenders tossed in house cayenne buffalo sauce, served with blue cheese celery dipping bowl.',
    calories: 680,
    prepTimeMinutes: 10,
    tags: ['Spicy'],
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    isAvailable: true
  },
  {
    id: 'side-3',
    name: 'Garlic Butter Mozzarella Sticks',
    category: 'sides',
    price: 290,
    rating: 4.78,
    reviewsCount: 215,
    description: 'Extra stretchy mozzarella inside an herb-seasoned crispy panko crust, served with warm marinara dipping sauce.',
    calories: 590,
    prepTimeMinutes: 8,
    tags: ['Vegetarian'],
    image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?auto=format&fit=crop&w=800&q=80',
    isAvailable: true
  },

  // --- DRINKS & DESSERTS ---
  {
    id: 'drink-1',
    name: 'Salted Caramel Bourbon Milkshake',
    category: 'drinks',
    price: 220,
    rating: 4.95,
    reviewsCount: 405,
    description: 'Hand-spun Madagascar vanilla bean ice cream mixed with sea salt caramel syrup, whipped cream, and pretzel crumble (Non-alcoholic flavor).',
    calories: 580,
    prepTimeMinutes: 5,
    tags: ['Best Seller'],
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    isAvailable: true
  },
  {
    id: 'dessert-1',
    name: 'Warm Cinnamon Sugar Doughnut Bites',
    category: 'desserts',
    price: 250,
    rating: 4.91,
    reviewsCount: 198,
    description: 'Fresh fried wood-fired pizza dough puffs tossed in cinnamon brown sugar, served with warm dark chocolate and caramel dipping sauce.',
    calories: 640,
    prepTimeMinutes: 8,
    tags: ['Vegetarian', 'Chef Special'],
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80',
    isAvailable: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Marcus Vance',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '2 days ago',
    comment: 'Hands down the BEST smash burger and pizza combination in Addis Ababa! The hot honey pepperoni pizza crust is crisp perfection and delivery was under 25 minutes!',
    itemOrdered: 'Artisan Pepperoni & Hot Honey Pizza',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    author: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '1 week ago',
    comment: 'The Crisp Smash Double burger blew my mind. Juicy, caramelized smash crust, amazing truffle fries, and live order tracking was spot on down to the minute!',
    itemOrdered: 'The Crisp Smash Double',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    author: 'David Chen',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '3 days ago',
    comment: 'We ordered the Family Game Night Mega Box for football weekend in Bole. Arrived blazing hot, crust was blistered wood-fired perfection!',
    itemOrdered: 'Family Game Night Mega Box',
    verifiedPurchase: true
  }
];

export const COUPONS: Coupon[] = [
  {
    code: 'CRISP15',
    discountPercentage: 15,
    minSpend: 800,
    description: '15% Off on orders over 800 ETB'
  },
  {
    code: 'FREESHIP',
    freeDelivery: true,
    minSpend: 600,
    description: 'Free Delivery on orders over 600 ETB'
  },
  {
    code: 'FEAST100',
    fixedDiscount: 100,
    minSpend: 1200,
    description: '100 ETB Off on family combos over 1200 ETB'
  }
];

export const SEED_ORDERS: Order[] = [
  {
    id: 'CC-98421',
    customerName: 'Sarah Jenkins',
    email: 'sarah.j@example.com',
    phone: '+251945789423',
    deliveryAddress: 'Bole Atlas, House #402, Addis Ababa',
    orderType: 'delivery',
    items: [
      {
        cartId: 'c1',
        foodItem: MENU_ITEMS[0],
        quantity: 1,
        selectedCustomizations: [
          {
            groupId: 'patty-count',
            groupTitle: 'Patty Option',
            selectedOptionIds: ['double'],
            selectedOptionNames: ['Double Patty (Standard)'],
            extraCost: 0
          },
          {
            groupId: 'extra-toppings',
            groupTitle: 'Extra Add-ons',
            selectedOptionIds: ['applewood-bacon'],
            selectedOptionNames: ['Crispy Smoked Beef Bacon'],
            extraCost: 80
          }
        ],
        unitPrice: 560,
        totalPrice: 560
      },
      {
        cartId: 'c2',
        foodItem: MENU_ITEMS[8],
        quantity: 1,
        selectedCustomizations: [],
        unitPrice: 280,
        totalPrice: 280
      }
    ],
    subtotal: 840,
    discount: 126,
    deliveryFee: 150,
    tip: 100,
    tax: 107.1,
    total: 971.1,
    status: 'in_oven',
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
    estimatedDeliveryTime: '22 mins',
    paymentMethod: 'telebirr',
    paymentStatus: 'paid',
    driver: {
      name: 'Abebe Bikila',
      phone: '+251945789423',
      vehicle: 'Black Honda Civic (Lic: AA 3-98765)',
      photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      rating: 4.9
    },
    statusHistory: [
      { status: 'received', timestamp: new Date(Date.now() - 12 * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), note: 'Order sent to kitchen' },
      { status: 'preparing', timestamp: new Date(Date.now() - 9 * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), note: 'Chef prepping fresh smash patties & dough' },
      { status: 'in_oven', timestamp: new Date(Date.now() - 3 * 60 * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), note: 'Baking in 800°F wood-fired oven' }
    ]
  },
  {
    id: 'CC-98420',
    customerName: 'Robert Vance',
    email: 'robert.v@example.com',
    phone: '+251945789423',
    deliveryAddress: 'Kazanchis, Near UN Building, Addis Ababa',
    orderType: 'delivery',
    items: [
      {
        cartId: 'c3',
        foodItem: MENU_ITEMS[4],
        quantity: 1,
        selectedCustomizations: [],
        unitPrice: 750,
        totalPrice: 750
      }
    ],
    subtotal: 750,
    discount: 0,
    deliveryFee: 0,
    tip: 100,
    tax: 112.5,
    total: 962.5,
    status: 'out_for_delivery',
    createdAt: new Date(Date.now() - 28 * 60 * 1000).toISOString(),
    estimatedDeliveryTime: '8 mins',
    paymentMethod: 'cbe_birr',
    paymentStatus: 'paid',
    driver: {
      name: 'Tewodros Kassahun',
      phone: '+251945789423',
      vehicle: 'Red Motorbike (Lic: AA 2-12345)',
      photo: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
      rating: 4.95
    },
    statusHistory: [
      { status: 'received', timestamp: '1:15 PM', note: 'Order received' },
      { status: 'preparing', timestamp: '1:17 PM', note: 'Kitchen prep started' },
      { status: 'in_oven', timestamp: '1:24 PM', note: 'Pizza baking' },
      { status: 'out_for_delivery', timestamp: '1:35 PM', note: 'Driver Tewodros picked up hot order' }
    ]
  }
];

