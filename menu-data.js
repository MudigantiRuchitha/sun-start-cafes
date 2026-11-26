const menuData = [
  // Drinks
  { id: 1, name: "Hot Coffee", category: "Drinks", price: 40, desc: "Freshly brewed classic coffee, rich and comforting.", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80" },
  { id: 5, name: "Tea", category: "Drinks", price: 20, desc: "Classic Indian-style spiced milk tea brewed with ginger and cardamom.", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=80" },
  { id: 12, name: "Cappuccino", category: "Drinks", price: 60, desc: "Rich espresso topped with velvety steamed milk foam and cocoa dusting.", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=700&q=80" },
  { id: 13, name: "Café Latte", category: "Drinks", price: 65, desc: "Smooth, mellow espresso balanced with steamed milk and a delicate crema.", image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=700&q=80" },
  { id: 14, name: "Classic Cold Coffee", category: "Drinks", price: 70, desc: "Chilled espresso blended with thick milk, vanilla ice cream, and chocolate swirl.", image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=700&q=80" },
  { id: 15, name: "Chocolate Milkshake", category: "Drinks", price: 80, desc: "Thick, creamy chocolate milkshake topped with chocolate chips and cocoa drizzle.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=80" },
  { id: 16, name: "Fresh Lime Soda", category: "Drinks", price: 50, desc: "Refreshing chilled soda with fresh lime juice, mint leaves, and sea salt.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80" },
  { id: 17, name: "Green Tea", category: "Drinks", price: 30, desc: "Light and soothing organic whole-leaf green tea with natural antioxidants.", image: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=700&q=80" },

  // Puffs
  { id: 7, name: "Veg Puff", category: "Puffs", price: 25, desc: "Golden pastry with a savoury veg filling.", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Pastelitos_de_hojaldre_con_puerro_y_tofu_-_Vegan_leek_and_tofu_puff_pastry_%285592619766%29.jpg/500px-Pastelitos_de_hojaldre_con_puerro_y_tofu_-_Vegan_leek_and_tofu_puff_pastry_%285592619766%29.jpg", imageCredit: "Photo: Lablascovegmenu (CC BY 2.0)", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Pastelitos_de_hojaldre_con_puerro_y_tofu_-_Vegan_leek_and_tofu_puff_pastry_(5592619766).jpg" },
  { id: 6, name: "Egg Puff", category: "Puffs", price: 25, desc: "Flaky puff pastry with egg filling.", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Egg_Puff1.jpg/500px-Egg_Puff1.jpg", imageCredit: "Photo: Affaf Ali (CC BY-SA 4.0)", imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Egg_Puff1.jpg" },
  { id: 8, name: "Chicken Puff", category: "Puffs", price: 35, desc: "Crispy pastry with chicken filling.", image: "https://images.pexels.com/photos/37800262/pexels-photo-37800262/free-photo-of-close-up-of-a-delicious-savory-pastry-on-black-surface.jpeg?auto=compress&cs=tinysrgb&w=700", imageCredit: "Photo: Pexels", imageCreditUrl: "https://www.pexels.com/photo/close-up-of-a-delicious-savory-pastry-on-black-surface-37800262/" },
  { id: 18, name: "Paneer Tikka Puff", category: "Puffs", price: 30, desc: "Crisp flaky layered puff filled with spiced tandoori cottage cheese chunks.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80" },

  // Snacks (Burgers, Sandwiches, Wraps, Pizzas, Bites)
  { id: 2, name: "Veg Burger", category: "Snacks", price: 80, desc: "A tasty burger with a crispy veggie patty, crisp lettuce, and special sauce.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80" },
  { id: 19, name: "Crispy Chicken Burger", category: "Snacks", price: 110, desc: "Juicy golden fried chicken patty with melted cheese, lettuce, and smoky garlic mayo.", image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "Veg Sandwich", category: "Snacks", price: 70, desc: "Fresh vegetables in toasted bread with herb butter and tangy mint chutney.", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=700&q=80" },
  { id: 20, name: "Cheese Corn Grilled Sandwich", category: "Snacks", price: 85, desc: "Crispy golden toast stuffed with sweet corn, capsicum, and melted mozzarella.", image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=700&q=80" },
  { id: 21, name: "Chicken Club Sandwich", category: "Snacks", price: 110, desc: "Triple-layer toasted sandwich filled with shredded spiced chicken, egg, and crisp greens.", image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=700&q=80" },
  { id: 22, name: "Paneer Tikka Wrap", category: "Snacks", price: 95, desc: "Charred marinated paneer cubes rolled in a soft wrap with crunchy onions and mint sauce.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=80" },
  { id: 23, name: "Chicken Kathi Roll", category: "Snacks", price: 110, desc: "Flaky paratha wrap stuffed with succulent chicken tikka chunks and tangy pickled onions.", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=700&q=80" },
  { id: 4, name: "Veg Pizza", category: "Snacks", price: 130, desc: "Cheesy pizza topped with fresh vegetables, herbs, and mozzarella on a crispy crust.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80" },
  { id: 24, name: "Chicken BBQ Pizza", category: "Snacks", price: 160, desc: "Smoky barbecue chicken, red onions, sweet corn, and gooey mozzarella on thin crust.", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80" },
  { id: 25, name: "Cheesy Garlic Bread", category: "Snacks", price: 75, desc: "Toasted baguette slices brushed with herbed garlic butter and bubbling mozzarella cheese.", image: "https://images.unsplash.com/photo-1619895092538-128341789043?auto=format&fit=crop&w=700&q=80" },
  { id: 26, name: "Peri Peri French Fries", category: "Snacks", price: 65, desc: "Crispy golden potato fries tossed in zesty, spicy peri peri seasoning with dip.", image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=700&q=80" },
  { id: 27, name: "Cheese Masala Maggi", category: "Snacks", price: 55, desc: "Café favourite spiced masala noodles cooked with sautéed veggies and melted cheese.", image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=700&q=80" },
  { id: 28, name: "Crispy Chicken Nuggets", category: "Snacks", price: 95, desc: "Golden crumb-coated bite-sized chicken tenders fried crisp, served with honey mustard dip.", image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=80" },

  // Meals (Rice, Noodles & Pastas)
  { id: 11, name: "Veg Fried Rice", category: "Meals", price: 80, desc: "Fried rice with colourful vegetables and aromatic spices.", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80" },
  { id: 10, name: "Egg Fried Rice", category: "Meals", price: 90, desc: "Wok-tossed rice with egg and vegetables.", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80" },
  { id: 9, name: "Chicken Fried Rice", category: "Meals", price: 120, desc: "Savoury fried rice with seasoned chicken.", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80" },
  { id: 29, name: "Veg Hakka Noodles", category: "Meals", price: 85, desc: "Wok-tossed noodles with shredded carrots, cabbage, capsicum, and aromatic garlic soy sauce.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80" },
  { id: 30, name: "Chicken Hakka Noodles", category: "Meals", price: 115, desc: "Street-style stir fried noodles with tender chicken strips, crisp peppers, and savoury sauces.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80" },
  { id: 31, name: "Creamy White Sauce Pasta", category: "Meals", price: 110, desc: "Penne pasta enveloped in a rich, buttery garlic parmesan Alfredo sauce with herbs.", image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=700&q=80" },
  { id: 32, name: "Tangy Red Sauce Pasta", category: "Meals", price: 110, desc: "Penne tossed in slow-simmered spiced Italian tomato basil Arrabbiata sauce with black olives.", image: "https://images.unsplash.com/photo-1621996346565-e3d5d628120b?auto=format&fit=crop&w=700&q=80" },

  // Desserts & Bakery
  { id: 33, name: "Chocolate Brownie", category: "Desserts", price: 65, desc: "Warm, fudgy chocolate brownie packed with dark chocolate chips and rich cocoa.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80" },
  { id: 34, name: "Choco Lava Cake", category: "Desserts", price: 75, desc: "Decadent mini chocolate cake with an irresistible warm molten chocolate fudge center.", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80" },
  { id: 35, name: "Belgian Waffle with Ice Cream", category: "Desserts", price: 95, desc: "Crispy freshly baked Belgian waffle topped with chocolate drizzle and vanilla ice cream.", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=80" },
  { id: 36, name: "Butter Croissant", category: "Desserts", price: 60, desc: "Golden French flaky pastry baked with pure butter for a delicate, airy bite.", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80" },
  { id: 37, name: "Blueberry Muffin", category: "Desserts", price: 55, desc: "Moist bakery-style muffin studded with juicy sweet blueberries and vanilla aroma.", image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=700&q=80" }
];

if (typeof module === "object" && module.exports) {
  module.exports = menuData;
} else {
  globalThis.MOON_CAFE_MENU = menuData;
  globalThis.SUN_STAR_MENU = menuData;
}
