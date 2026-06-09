// Dummy data for Grocefy

export const categories = [
  { id: 1, name: "Groceries", icon: "🛒", color: "bg-primary/10 text-primary" },
  { id: 2, name: "Vegetables", icon: "🥬", color: "bg-emerald-500/10 text-emerald-600" },
  { id: 3, name: "Fruits", icon: "🍎", color: "bg-red-500/10 text-red-600" },
  { id: 4, name: "Dairy", icon: "🥛", color: "bg-blue-500/10 text-blue-600" },
  { id: 5, name: "Restaurants", icon: "🍽️", color: "bg-amber-500/10 text-amber-600" },
  { id: 6, name: "Snacks", icon: "🍪", color: "bg-orange-500/10 text-orange-600" },
  { id: 7, name: "Bakery", icon: "🥐", color: "bg-yellow-500/10 text-yellow-600" },
  { id: 8, name: "Beverages", icon: "☕", color: "bg-rose-500/10 text-rose-600" },
  { id: 9, name: "Household", icon: "🏠", color: "bg-purple-500/10 text-purple-600" },
  { id: 10, name: "Personal Care", icon: "✨", color: "bg-cyan-500/10 text-cyan-600" },
];

export const products = [
  { id: 1, name: "Organic Bananas", price: 40, originalPrice: 55, image: "🍌", rating: 4.5, reviews: 128, category: "Fruits", unit: "1 dozen", inStock: true },
  { id: 2, name: "Fresh Tomatoes", price: 30, originalPrice: 40, image: "🍅", rating: 4.3, reviews: 89, category: "Vegetables", unit: "500g", inStock: true },
  { id: 3, name: "Amul Butter", price: 56, originalPrice: 60, image: "🧈", rating: 4.8, reviews: 312, category: "Dairy", unit: "100g", inStock: true },
  { id: 4, name: "Whole Wheat Bread", price: 45, originalPrice: 50, image: "🍞", rating: 4.2, reviews: 67, category: "Bakery", unit: "400g", inStock: true },
  { id: 5, name: "Basmati Rice", price: 180, originalPrice: 220, image: "🍚", rating: 4.7, reviews: 245, category: "Groceries", unit: "1kg", inStock: true },
  { id: 6, name: "Fresh Milk", price: 28, originalPrice: 30, image: "🥛", rating: 4.6, reviews: 189, category: "Dairy", unit: "500ml", inStock: true },
  { id: 7, name: "Green Apples", price: 160, originalPrice: 200, image: "🍏", rating: 4.4, reviews: 98, category: "Fruits", unit: "1kg", inStock: false },
  { id: 8, name: "Potato Chips", price: 20, originalPrice: 25, image: "🥔", rating: 4.1, reviews: 156, category: "Snacks", unit: "100g", inStock: true },
  { id: 9, name: "Orange Juice", price: 90, originalPrice: 110, image: "🧃", rating: 4.3, reviews: 72, category: "Beverages", unit: "1L", inStock: true },
  { id: 10, name: "Eggs (Free Range)", price: 85, originalPrice: 100, image: "🥚", rating: 4.7, reviews: 201, category: "Dairy", unit: "12 pcs", inStock: true },
  { id: 11, name: "Spinach Bundle", price: 25, originalPrice: 30, image: "🥬", rating: 4.2, reviews: 45, category: "Vegetables", unit: "250g", inStock: true },
  { id: 12, name: "Dark Chocolate", price: 120, originalPrice: 150, image: "🍫", rating: 4.6, reviews: 134, category: "Snacks", unit: "100g", inStock: true },
];

export const restaurants = [
  { id: 1, name: "Spice Garden", image: "🍛", rating: 4.6, deliveryTime: "25-35 min", tags: ["Indian", "Biryani"], isVeg: false, priceRange: "₹₹" },
  { id: 2, name: "Pizza Paradise", image: "🍕", rating: 4.4, deliveryTime: "20-30 min", tags: ["Italian", "Pizza"], isVeg: false, priceRange: "₹₹₹" },
  { id: 3, name: "Green Bowl", image: "🥗", rating: 4.8, deliveryTime: "15-25 min", tags: ["Healthy", "Salads"], isVeg: true, priceRange: "₹₹" },
  { id: 4, name: "Dragon Wok", image: "🍜", rating: 4.3, deliveryTime: "30-40 min", tags: ["Chinese", "Noodles"], isVeg: false, priceRange: "₹₹" },
  { id: 5, name: "Burger Hub", image: "🍔", rating: 4.5, deliveryTime: "15-20 min", tags: ["Burgers", "Fast Food"], isVeg: false, priceRange: "₹" },
  { id: 6, name: "Dosa Factory", image: "🥘", rating: 4.7, deliveryTime: "20-30 min", tags: ["South Indian", "Dosa"], isVeg: true, priceRange: "₹" },
];

export const featuredStores = [
  { id: 1, name: "Fresh Mart", image: "🏪", distance: "0.3 km", rating: 4.8, deliveryTime: "8-12 min", categories: ["Groceries", "Dairy"] },
  { id: 2, name: "Green Valley Organics", image: "🌿", distance: "0.5 km", rating: 4.9, deliveryTime: "10-15 min", categories: ["Organic", "Vegetables"] },
  { id: 3, name: "Daily Essentials", image: "🛒", distance: "0.7 km", rating: 4.7, deliveryTime: "12-18 min", categories: ["Essentials", "Snacks"] },
  { id: 4, name: "Baker's Corner", image: "🥐", distance: "0.4 km", rating: 4.9, deliveryTime: "8-10 min", categories: ["Bakery", "Sweets"] },
];

export const promoBanners = [
  { id: 1, title: "Fresh Fruits Festival", subtitle: "Up to 40% off on seasonal fruits", color: "from-emerald-500 to-green-600", emoji: "🍎" },
  { id: 2, title: "Dairy Delights", subtitle: "Buy 2 Get 1 Free on all dairy products", color: "from-blue-500 to-cyan-600", emoji: "🥛" },
  { id: 3, title: "Free Delivery Weekend", subtitle: "No delivery charges this weekend!", color: "from-orange-500 to-amber-600", emoji: "🚚" },
];

export const savedAddresses = [
  { id: 1, type: "Home", address: "123, Green Park Colony, Sector 5, Bangalore 560001", isDefault: true },
  { id: 2, type: "Work", address: "456, Tech Hub Building, MG Road, Bangalore 560042", isDefault: false },
  { id: 3, type: "Other", address: "789, Lake View Apartments, Koramangala, Bangalore 560034", isDefault: false },
];

export const orderHistory = [
  { id: "ORD001", date: "2026-02-20", items: ["Bananas", "Milk", "Bread"], total: 113, status: "Delivered", store: "Fresh Mart" },
  { id: "ORD002", date: "2026-02-18", items: ["Rice", "Tomatoes", "Eggs"], total: 295, status: "Delivered", store: "Daily Essentials" },
  { id: "ORD003", date: "2026-02-15", items: ["Pizza", "Garlic Bread"], total: 450, status: "Delivered", store: "Pizza Paradise" },
];

export const reviews = [
  { id: 1, user: "Priya S.", rating: 5, comment: "Super fresh bananas! Delivered in 10 mins.", date: "2026-02-19" },
  { id: 2, user: "Rahul M.", rating: 4, comment: "Good quality, slightly delayed delivery.", date: "2026-02-17" },
  { id: 3, user: "Anita D.", rating: 5, comment: "Best organic products. Will order again!", date: "2026-02-15" },
];
