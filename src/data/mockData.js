// Mock data for food delivery app

export const restaurants = [
  {
    id: 1,
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.5,
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
    description: "Authentic Italian pizzas made with fresh ingredients",
    categories: ["Pizza", "Pasta", "Salads"]
  },
  {
    id: 2,
    name: "Burger Barn",
    cuisine: "American",
    rating: 4.2,
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    description: "Juicy burgers and classic American comfort food",
    categories: ["Burgers", "Fries", "Drinks"]
  },
  {
    id: 3,
    name: "Sushi Spot",
    cuisine: "Japanese",
    rating: 4.7,
    deliveryTime: "30-40 min",
    deliveryFee: 3.99,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400",
    description: "Fresh sushi and Japanese specialties",
    categories: ["Sushi", "Ramen", "Tempura"]
  },
  {
    id: 4,
    name: "Taco Town",
    cuisine: "Mexican",
    rating: 4.3,
    deliveryTime: "15-25 min",
    deliveryFee: 2.49,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400",
    description: "Authentic Mexican tacos and fresh ingredients",
    categories: ["Tacos", "Burritos", "Quesadillas"]
  }
];

export const menuItems = {
  1: [ // Pizza Palace
    {
      id: 101,
      name: "Margherita Pizza",
      description: "Fresh mozzarella, tomato sauce, basil",
      price: 12.99,
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=300",
      category: "Pizza",
      options: ["Small", "Medium", "Large"]
    },
    {
      id: 102,
      name: "Pepperoni Pizza",
      description: "Pepperoni, mozzarella, tomato sauce",
      price: 14.99,
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300",
      category: "Pizza",
      options: ["Small", "Medium", "Large"]
    },
    {
      id: 103,
      name: "Spaghetti Carbonara",
      description: "Creamy pasta with pancetta and parmesan",
      price: 13.99,
      image: "https://images.unsplash.com/photo-1551892376-c73a4c9d5e4c?w=300",
      category: "Pasta"
    },
    {
      id: 104,
      name: "Caesar Salad",
      description: "Romaine lettuce, croutons, parmesan, caesar dressing",
      price: 8.99,
      image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300",
      category: "Salads"
    }
  ],
  2: [ // Burger Barn
    {
      id: 201,
      name: "Classic Cheeseburger",
      description: "Beef patty, cheddar cheese, lettuce, tomato, onion",
      price: 9.99,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300",
      category: "Burgers"
    },
    {
      id: 202,
      name: "Bacon Burger",
      description: "Beef patty, bacon, cheddar, BBQ sauce",
      price: 11.99,
      image: "https://images.unsplash.com/photo-1551782450-17144efb5723?w=300",
      category: "Burgers"
    },
    {
      id: 203,
      name: "French Fries",
      description: "Crispy golden fries",
      price: 4.99,
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300",
      category: "Fries"
    },
    {
      id: 204,
      name: "Soda",
      description: "Coke, Sprite, or Orange",
      price: 2.49,
      image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=300",
      category: "Drinks"
    }
  ],
  3: [ // Sushi Spot
    {
      id: 301,
      name: "California Roll",
      description: "Crab, avocado, cucumber",
      price: 8.99,
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300",
      category: "Sushi"
    },
    {
      id: 302,
      name: "Salmon Nigiri",
      description: "Fresh salmon over rice",
      price: 6.99,
      image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=300",
      category: "Sushi"
    },
    {
      id: 303,
      name: "Tonkotsu Ramen",
      description: "Rich pork broth with noodles",
      price: 12.99,
      image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=300",
      category: "Ramen"
    },
    {
      id: 304,
      name: "Vegetable Tempura",
      description: "Crispy fried vegetables",
      price: 9.99,
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300",
      category: "Tempura"
    }
  ],
  4: [ // Taco Town
    {
      id: 401,
      name: "Chicken Taco",
      description: "Grilled chicken, lettuce, cheese, salsa",
      price: 3.99,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300",
      category: "Tacos"
    },
    {
      id: 402,
      name: "Beef Burrito",
      description: "Ground beef, rice, beans, cheese, sour cream",
      price: 8.99,
      image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300",
      category: "Burritos"
    },
    {
      id: 403,
      name: "Cheese Quesadilla",
      description: "Melted cheese in a flour tortilla",
      price: 6.99,
      image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=300",
      category: "Quesadillas"
    },
    {
      id: 404,
      name: "Chips and Salsa",
      description: "Tortilla chips with fresh salsa",
      price: 4.99,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300",
      category: "Appetizers"
    }
  ]
};

export const categories = [
  "Pizza", "Pasta", "Salads", "Burgers", "Fries", "Drinks",
  "Sushi", "Ramen", "Tempura", "Tacos", "Burritos", "Quesadillas"
];