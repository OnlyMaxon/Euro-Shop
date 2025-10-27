// Product catalog with European prices
const products = [
    {
        id: 1,
        name: "Classic Cotton T-Shirt",
        category: "men",
        price: 29.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
        description: "Premium quality cotton t-shirt with modern fit. Perfect for casual wear.",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: 2,
        name: "Elegant Summer Dress",
        category: "women",
        price: 89.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop",
        description: "Beautiful floral summer dress made from lightweight fabric. Perfect for warm days.",
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 3,
        name: "Denim Jeans",
        category: "men",
        price: 79.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
        description: "Classic denim jeans with perfect fit. Durable and comfortable for everyday wear.",
        sizes: ["28", "30", "32", "34", "36", "38"]
    },
    {
        id: 4,
        name: "Leather Handbag",
        category: "accessories",
        price: 149.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
        description: "Luxurious genuine leather handbag with spacious interior. Elegant and practical.",
        sizes: ["One Size"]
    },
    {
        id: 5,
        name: "Kids Cartoon Hoodie",
        category: "kids",
        price: 39.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=400&fit=crop",
        description: "Soft and warm hoodie with fun cartoon designs. Perfect for active kids.",
        sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"]
    },
    {
        id: 6,
        name: "Business Suit",
        category: "men",
        price: 299.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=400&fit=crop",
        description: "Premium tailored business suit. Perfect for professional occasions.",
        sizes: ["46", "48", "50", "52", "54"]
    },
    {
        id: 7,
        name: "Silk Blouse",
        category: "women",
        price: 69.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1564257577802-5f3a9fd6f7a6?w=400&h=400&fit=crop",
        description: "Elegant silk blouse perfect for office or evening wear. Luxurious feel.",
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 8,
        name: "Sports Sneakers",
        category: "accessories",
        price: 119.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
        description: "High-performance sports sneakers with superior comfort and style.",
        sizes: ["37", "38", "39", "40", "41", "42", "43", "44"]
    },
    {
        id: 9,
        name: "Winter Coat",
        category: "women",
        price: 199.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&h=400&fit=crop",
        description: "Warm and stylish winter coat with premium insulation. Stay cozy in style.",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 10,
        name: "Baseball Cap",
        category: "accessories",
        price: 24.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop",
        description: "Classic baseball cap with adjustable strap. Perfect for sunny days.",
        sizes: ["One Size"]
    },
    {
        id: 11,
        name: "Polo Shirt",
        category: "men",
        price: 49.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=400&h=400&fit=crop",
        description: "Classic polo shirt in premium cotton. Smart casual style for any occasion.",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },
    {
        id: 12,
        name: "Yoga Pants",
        category: "women",
        price: 59.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=400&fit=crop",
        description: "Comfortable yoga pants with moisture-wicking fabric. Perfect for workouts.",
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 13,
        name: "Kids School Backpack",
        category: "kids",
        price: 44.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1577655197620-704858b270ac?w=400&h=400&fit=crop",
        description: "Durable and spacious school backpack with multiple compartments.",
        sizes: ["One Size"]
    },
    {
        id: 14,
        name: "Leather Belt",
        category: "accessories",
        price: 39.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=400&h=400&fit=crop",
        description: "Classic leather belt with metal buckle. Essential accessory for any wardrobe.",
        sizes: ["85", "90", "95", "100", "105"]
    },
    {
        id: 15,
        name: "Cashmere Sweater",
        category: "women",
        price: 159.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop",
        description: "Luxurious cashmere sweater, incredibly soft and warm. Premium quality.",
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 16,
        name: "Running Shorts",
        category: "men",
        price: 34.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=400&fit=crop",
        description: "Lightweight running shorts with built-in compression. Great for active lifestyle.",
        sizes: ["S", "M", "L", "XL"]
    },
    {
        id: 17,
        name: "Summer Sandals",
        category: "accessories",
        price: 54.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=400&h=400&fit=crop",
        description: "Comfortable summer sandals with cushioned footbed. Perfect for beach days.",
        sizes: ["37", "38", "39", "40", "41", "42"]
    },
    {
        id: 18,
        name: "Kids Denim Jacket",
        category: "kids",
        price: 49.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=400&fit=crop",
        description: "Classic denim jacket for kids. Durable and stylish for everyday wear.",
        sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"]
    },
    {
        id: 19,
        name: "Evening Gown",
        category: "women",
        price: 249.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=400&fit=crop",
        description: "Stunning evening gown for special occasions. Elegant design with perfect fit.",
        sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
        id: 20,
        name: "Wool Scarf",
        category: "accessories",
        price: 44.99,
        currency: "EUR",
        image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=400&fit=crop",
        description: "Soft wool scarf in various colors. Keep warm in style during cold months.",
        sizes: ["One Size"]
    }
];
