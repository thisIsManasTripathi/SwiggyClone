const img = (query) =>
  `https://picsum.photos/200/200?random=${query.length}`;

export const menu = {
  r1: [
    { id: "r1m1", name: "Whopper", price: 199, image: img("burger") },
    { id: "r1m2", name: "Veg Whopper", price: 179, image: img("veg burger") },
    { id: "r1m3", name: "Chicken Fries", price: 149, image: img("fried chicken") },
    { id: "r1m4", name: "French Fries", price: 99, image: img("french fries") },
    { id: "r1m5", name: "Coke", price: 49, image: img("soft drink") },
  ],

  r2: [
    { id: "r2m1", name: "Margherita Pizza", price: 249, image: img("margherita pizza") },
    { id: "r2m2", name: "Veggie Supreme", price: 399, image: img("vegetable pizza") },
    { id: "r2m3", name: "Garlic Bread", price: 149, image: img("garlic bread") },
    { id: "r2m4", name: "Cheese Garlic Bread", price: 179, image: img("cheesy garlic bread") },
    { id: "r2m5", name: "Pepsi", price: 49, image: img("pepsi can") },
  ],

  r3: [
    { id: "r3m1", name: "Chicken Bucket", price: 599, image: img("fried chicken bucket") },
    { id: "r3m2", name: "Zinger Burger", price: 199, image: img("chicken burger") },
    { id: "r3m3", name: "Popcorn Chicken", price: 199, image: img("popcorn chicken") },
    { id: "r3m4", name: "French Fries", price: 109, image: img("fries") },
    { id: "r3m5", name: "Krushers", price: 99, image: img("milkshake") },
  ],

  r4: [
    { id: "r4m1", name: "Farmhouse Pizza", price: 329, image: img("farmhouse pizza") },
    { id: "r4m2", name: "Paneer Makhani Pizza", price: 379, image: img("paneer pizza") },
    { id: "r4m3", name: "Stuffed Garlic Bread", price: 179, image: img("stuffed garlic bread") },
    { id: "r4m4", name: "Taco Mexicana", price: 129, image: img("taco") },
    { id: "r4m5", name: "Choco Lava Cake", price: 109, image: img("lava cake") },
  ],

  r5: [
    { id: "r5m1", name: "Veggie Delight", price: 189, image: img("vegetable sandwich") },
    { id: "r5m2", name: "Paneer Tikka Sub", price: 229, image: img("paneer sandwich") },
    { id: "r5m3", name: "Chicken Teriyaki", price: 269, image: img("teriyaki sandwich") },
    { id: "r5m4", name: "Cookie", price: 49, image: img("cookie") },
    { id: "r5m5", name: "Cold Coffee", price: 99, image: img("cold coffee") },
  ],

  r6: [
    { id: "r6m1", name: "Chicken Biryani", price: 299, image: img("chicken biryani") },
    { id: "r6m2", name: "Mutton Biryani", price: 399, image: img("mutton biryani") },
    { id: "r6m3", name: "Paneer Biryani", price: 249, image: img("paneer biryani") },
    { id: "r6m4", name: "Raita", price: 39, image: img("raita") },
    { id: "r6m5", name: "Gulab Jamun", price: 79, image: img("gulab jamun") },
  ],

  r7: [
    { id: "r7m1", name: "Royal Chicken Biryani", price: 349, image: img("royal biryani") },
    { id: "r7m2", name: "Dum Gosht Biryani", price: 449, image: img("dum biryani") },
    { id: "r7m3", name: "Veg Biryani", price: 259, image: img("veg biryani") },
    { id: "r7m4", name: "Firni", price: 99, image: img("firni dessert") },
    { id: "r7m5", name: "Kebab Platter", price: 299, image: img("kebab platter") },
  ],

  r8: [
    { id: "r8m1", name: "McAloo Tikki", price: 69, image: img("aloo burger") },
    { id: "r8m2", name: "McSpicy Paneer", price: 199, image: img("paneer burger") },
    { id: "r8m3", name: "McChicken", price: 189, image: img("chicken burger") },
    { id: "r8m4", name: "Fries", price: 109, image: img("french fries") },
    { id: "r8m5", name: "McFlurry", price: 99, image: img("ice cream sundae") },
  ],

  r9: [
    { id: "r9m1", name: "Raj Kachori", price: 129, image: img("raj kachori") },
    { id: "r9m2", name: "Chole Bhature", price: 159, image: img("chole bhature") },
    { id: "r9m3", name: "Masala Dosa", price: 169, image: img("masala dosa") },
    { id: "r9m4", name: "Rasmalai", price: 89, image: img("rasmalai") },
    { id: "r9m5", name: "Lassi", price: 79, image: img("lassi") },
  ],

  r10: [
    { id: "r10m1", name: "Chicken Tikka", price: 349, image: img("chicken tikka") },
    { id: "r10m2", name: "Paneer Tikka", price: 299, image: img("paneer tikka") },
    { id: "r10m3", name: "Seekh Kebab", price: 329, image: img("seekh kebab") },
    { id: "r10m4", name: "Butter Naan", price: 49, image: img("butter naan") },
    { id: "r10m5", name: "Brownie", price: 119, image: img("brownie dessert") },
  ],
};