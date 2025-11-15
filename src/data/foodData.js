export const categories = [
  { id: 'all', name: 'All', emoji: '🍽️' },
  { id: 'pizza', name: 'Pizza', emoji: '🍕' },
  { id: 'burger', name: 'Burgers', emoji: '🍔' },
  { id: 'sushi', name: 'Sushi', emoji: '🍣' },
  { id: 'asian', name: 'Asian', emoji: '🍜' },
  { id: 'mexican', name: 'Mexican', emoji: '🌮' },
  { id: 'dessert', name: 'Desserts', emoji: '🍰' },
  { id: 'healthy', name: 'Healthy', emoji: '🥗' },
];

export const restaurants = [
  {
    id: 1,
    name: "Pizza Paradise",
    category: 'pizza',
    rating: 4.8,
    deliveryTime: "25-35",
    deliveryFee: 2.99,
    minOrder: 15,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop",
    cuisine: "Italian, Pizza",
    popular: true,
    menu: [
      {
        id: 101,
        name: "Margherita Pizza",
        description: "Classic tomato sauce, fresh mozzarella, basil",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
        category: "pizza"
      },
      {
        id: 102,
        name: "Pepperoni Deluxe",
        description: "Double pepperoni, extra cheese, Italian herbs",
        price: 15.99,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
        category: "pizza"
      },
      {
        id: 103,
        name: "Veggie Supreme",
        description: "Bell peppers, mushrooms, olives, onions, tomatoes",
        price: 13.99,
        image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=400&h=300&fit=crop",
        category: "pizza"
      },
      {
        id: 104,
        name: "BBQ Chicken Pizza",
        description: "Grilled chicken, BBQ sauce, red onions, cilantro",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
        category: "pizza"
      }
    ]
  },
  {
    id: 2,
    name: "Burger House",
    category: 'burger',
    rating: 4.6,
    deliveryTime: "20-30",
    deliveryFee: 1.99,
    minOrder: 10,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
    cuisine: "American, Burgers",
    popular: true,
    menu: [
      {
        id: 201,
        name: "Classic Cheeseburger",
        description: "Beef patty, cheddar cheese, lettuce, tomato, pickles",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        category: "burger"
      },
      {
        id: 202,
        name: "Bacon Burger",
        description: "Double beef, crispy bacon, cheese, special sauce",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop",
        category: "burger"
      },
      {
        id: 203,
        name: "Veggie Burger",
        description: "Plant-based patty, avocado, sprouts, chipotle mayo",
        price: 10.99,
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop",
        category: "burger"
      },
      {
        id: 204,
        name: "Loaded Fries",
        description: "Crispy fries, cheese sauce, bacon bits, green onions",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop",
        category: "burger"
      }
    ]
  },
  {
    id: 3,
    name: "Sushi Master",
    category: 'sushi',
    rating: 4.9,
    deliveryTime: "30-40",
    deliveryFee: 3.99,
    minOrder: 20,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop",
    cuisine: "Japanese, Sushi",
    popular: true,
    menu: [
      {
        id: 301,
        name: "California Roll",
        description: "Crab, avocado, cucumber, sesame seeds",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
        category: "sushi"
      },
      {
        id: 302,
        name: "Spicy Tuna Roll",
        description: "Fresh tuna, spicy mayo, cucumber, scallions",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=300&fit=crop",
        category: "sushi"
      },
      {
        id: 303,
        name: "Dragon Roll",
        description: "Eel, cucumber, avocado, eel sauce",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?w=400&h=300&fit=crop",
        category: "sushi"
      },
      {
        id: 304,
        name: "Sashimi Platter",
        description: "Assorted fresh fish, 12 pieces",
        price: 18.99,
        image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=400&h=300&fit=crop",
        category: "sushi"
      }
    ]
  },
  {
    id: 4,
    name: "Noodle Bar",
    category: 'asian',
    rating: 4.7,
    deliveryTime: "25-35",
    deliveryFee: 2.49,
    minOrder: 12,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop",
    cuisine: "Asian, Noodles",
    popular: false,
    menu: [
      {
        id: 401,
        name: "Pad Thai",
        description: "Rice noodles, shrimp, peanuts, bean sprouts, lime",
        price: 13.99,
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop",
        category: "asian"
      },
      {
        id: 402,
        name: "Ramen Bowl",
        description: "Pork broth, noodles, egg, pork belly, scallions",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
        category: "asian"
      },
      {
        id: 403,
        name: "Lo Mein",
        description: "Stir-fried noodles, vegetables, choice of protein",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop",
        category: "asian"
      },
      {
        id: 404,
        name: "Spring Rolls",
        description: "Crispy vegetable rolls with sweet chili sauce",
        price: 5.99,
        image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=400&h=300&fit=crop",
        category: "asian"
      }
    ]
  },
  {
    id: 5,
    name: "Taco Fiesta",
    category: 'mexican',
    rating: 4.5,
    deliveryTime: "20-30",
    deliveryFee: 1.99,
    minOrder: 10,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=600&fit=crop",
    cuisine: "Mexican, Tacos",
    popular: false,
    menu: [
      {
        id: 501,
        name: "Beef Tacos",
        description: "Seasoned beef, lettuce, cheese, salsa, sour cream",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
        category: "mexican"
      },
      {
        id: 502,
        name: "Chicken Burrito",
        description: "Grilled chicken, rice, beans, cheese, guacamole",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop",
        category: "mexican"
      },
      {
        id: 503,
        name: "Quesadilla",
        description: "Cheese, peppers, onions, served with salsa",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=400&h=300&fit=crop",
        category: "mexican"
      },
      {
        id: 504,
        name: "Nachos Supreme",
        description: "Tortilla chips, cheese, jalapeños, beans, sour cream",
        price: 10.99,
        image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop",
        category: "mexican"
      }
    ]
  },
  {
    id: 6,
    name: "Sweet Treats",
    category: 'dessert',
    rating: 4.8,
    deliveryTime: "15-25",
    deliveryFee: 2.99,
    minOrder: 8,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
    cuisine: "Desserts, Bakery",
    popular: false,
    menu: [
      {
        id: 601,
        name: "Chocolate Cake",
        description: "Rich chocolate layers with ganache frosting",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        category: "dessert"
      },
      {
        id: 602,
        name: "Cheesecake",
        description: "New York style with berry compote",
        price: 7.99,
        image: "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=400&h=300&fit=crop",
        category: "dessert"
      },
      {
        id: 603,
        name: "Ice Cream Sundae",
        description: "Three scoops, hot fudge, whipped cream, cherry",
        price: 5.99,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
        category: "dessert"
      },
      {
        id: 604,
        name: "Tiramisu",
        description: "Classic Italian coffee-flavored dessert",
        price: 8.99,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
        category: "dessert"
      }
    ]
  },
  {
    id: 7,
    name: "Green Bowl",
    category: 'healthy',
    rating: 4.7,
    deliveryTime: "20-30",
    deliveryFee: 2.49,
    minOrder: 12,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop",
    cuisine: "Healthy, Salads",
    popular: false,
    menu: [
      {
        id: 701,
        name: "Caesar Salad",
        description: "Romaine, parmesan, croutons, Caesar dressing",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop",
        category: "healthy"
      },
      {
        id: 702,
        name: "Buddha Bowl",
        description: "Quinoa, roasted vegetables, tahini dressing",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
        category: "healthy"
      },
      {
        id: 703,
        name: "Poke Bowl",
        description: "Tuna, rice, edamame, avocado, sesame dressing",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        category: "healthy"
      },
      {
        id: 704,
        name: "Green Smoothie",
        description: "Spinach, banana, mango, almond milk",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop",
        category: "healthy"
      }
    ]
  },
  {
    id: 8,
    name: "Pasta Palace",
    category: 'pizza',
    rating: 4.6,
    deliveryTime: "30-40",
    deliveryFee: 2.99,
    minOrder: 15,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop",
    cuisine: "Italian, Pasta",
    popular: false,
    menu: [
      {
        id: 801,
        name: "Spaghetti Carbonara",
        description: "Creamy sauce, bacon, parmesan, black pepper",
        price: 13.99,
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop",
        category: "pizza"
      },
      {
        id: 802,
        name: "Fettuccine Alfredo",
        description: "Rich cream sauce, butter, parmesan cheese",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop",
        category: "pizza"
      },
      {
        id: 803,
        name: "Penne Arrabbiata",
        description: "Spicy tomato sauce, garlic, red chili flakes",
        price: 11.99,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
        category: "pizza"
      },
      {
        id: 804,
        name: "Lasagna",
        description: "Layers of pasta, meat sauce, ricotta, mozzarella",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop",
        category: "pizza"
      }
    ]
  }
];
