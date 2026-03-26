const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Product = require('./models/Product');

const seedProducts = [
  {
    title: 'Pro Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 199.99,
    discountPrice: 149.99,
    category: 'Electronics',
    stock: 50,
    rating: 4.5,
    reviewCount: 128,
    image: 'https://via.placeholder.com/300?text=Wireless+Headphones',
  },
  {
    title: '4K Smart TV 55"',
    description: 'Ultra HD 4K smart television with HDR, Dolby Vision, and built-in streaming apps.',
    price: 599.99,
    discountPrice: 499.99,
    category: 'Electronics',
    stock: 25,
    rating: 4.7,
    reviewCount: 86,
    image: 'https://via.placeholder.com/300?text=Smart+TV',
  },
  {
    title: 'Latest Smartphone',
    description: 'Flagship smartphone with 5G, triple camera system, and 120Hz display.',
    price: 999.99,
    discountPrice: 899.99,
    category: 'Electronics',
    stock: 40,
    rating: 4.6,
    reviewCount: 342,
    image: 'https://via.placeholder.com/300?text=Smartphone',
  },
  {
    title: 'Gaming Laptop',
    description: 'High-performance gaming laptop with RTX 3080, 16GB RAM, 1TB SSD.',
    price: 1799.99,
    discountPrice: 1599.99,
    category: 'Electronics',
    stock: 15,
    rating: 4.8,
    reviewCount: 204,
    image: 'https://via.placeholder.com/300?text=Gaming+Laptop',
  },
  {
    title: 'Compact Camera',
    description: 'Professional compact camera with 20MP sensor and optical zoom.',
    price: 449.99,
    discountPrice: 379.99,
    category: 'Electronics',
    stock: 30,
    rating: 4.4,
    reviewCount: 95,
    image: 'https://via.placeholder.com/300?text=Camera',
  },
  {
    title: 'Running Shoes - Blue',
    description: 'Lightweight running shoes with gel cushioning and breathable mesh.',
    price: 89.99,
    discountPrice: 69.99,
    category: 'Clothing',
    stock: 100,
    rating: 4.3,
    reviewCount: 256,
    image: 'https://via.placeholder.com/300?text=Running+Shoes',
  },
  {
    title: 'Premium Leather Jacket',
    description: 'Genuine leather jacket, water-resistant with multiple pockets.',
    price: 249.99,
    discountPrice: 189.99,
    category: 'Clothing',
    stock: 35,
    rating: 4.6,
    reviewCount: 142,
    image: 'https://via.placeholder.com/300?text=Leather+Jacket',
  },
  {
    title: 'Cotton T-Shirt Pack',
    description: 'Pack of 5 premium cotton t-shirts in various colors.',
    price: 49.99,
    discountPrice: 39.99,
    category: 'Clothing',
    stock: 150,
    rating: 4.2,
    reviewCount: 189,
    image: 'https://via.placeholder.com/300?text=T-Shirt+Pack',
  },
  {
    title: 'Yoga Pants',
    description: 'High-waisted yoga pants with pockets and moisture-wicking fabric.',
    price: 79.99,
    discountPrice: 59.99,
    category: 'Clothing',
    stock: 80,
    rating: 4.5,
    reviewCount: 178,
    image: 'https://via.placeholder.com/300?text=Yoga+Pants',
  },
  {
    title: 'Denim Jeans',
    description: 'Classic blue denim jeans with comfortable fit and durability.',
    price: 99.99,
    discountPrice: 79.99,
    category: 'Clothing',
    stock: 120,
    rating: 4.4,
    reviewCount: 267,
    image: 'https://via.placeholder.com/300?text=Denim+Jeans',
  },
  {
    title: 'JavaScript: The Good Parts',
    description: 'Essential JavaScript programming book for web developers.',
    price: 29.99,
    discountPrice: 24.99,
    category: 'Books',
    stock: 60,
    rating: 4.7,
    reviewCount: 512,
    image: 'https://via.placeholder.com/300?text=JavaScript+Book',
  },
  {
    title: 'The Clean Code',
    description: 'Guide to writing clean and maintainable code.',
    price: 39.99,
    discountPrice: 32.99,
    category: 'Books',
    stock: 45,
    rating: 4.8,
    reviewCount: 678,
    image: 'https://via.placeholder.com/300?text=Clean+Code',
  },
  {
    title: 'Web Design Book',
    description: 'Comprehensive guide to modern web design principles and techniques.',
    price: 34.99,
    discountPrice: 27.99,
    category: 'Books',
    stock: 55,
    rating: 4.5,
    reviewCount: 423,
    image: 'https://via.placeholder.com/300?text=Web+Design',
  },
  {
    title: 'React Complete Guide',
    description: 'In-depth guide to building applications with React.',
    price: 44.99,
    discountPrice: 37.99,
    category: 'Books',
    stock: 70,
    rating: 4.9,
    reviewCount: 834,
    image: 'https://via.placeholder.com/300?text=React+Guide',
  },
  {
    title: 'Node.js Mastery',
    description: 'Complete guide to backend development with Node.js.',
    price: 49.99,
    discountPrice: 41.99,
    category: 'Books',
    stock: 50,
    rating: 4.7,
    reviewCount: 567,
    image: 'https://via.placeholder.com/300?text=NodeJS+Book',
  },
  {
    title: 'Stainless Steel Water Bottle',
    description: 'Insulated water bottle keeps drinks hot/cold for 24 hours.',
    price: 24.99,
    discountPrice: 19.99,
    category: 'Home & Kitchen',
    stock: 200,
    rating: 4.6,
    reviewCount: 789,
    image: 'https://via.placeholder.com/300?text=Water+Bottle',
  },
  {
    title: 'Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe and timer.',
    price: 79.99,
    discountPrice: 64.99,
    category: 'Home & Kitchen',
    stock: 40,
    rating: 4.5,
    reviewCount: 234,
    image: 'https://via.placeholder.com/300?text=Coffee+Maker',
  },
  {
    title: 'Cookware Set',
    description: 'Non-stick cookware set with 10 pieces including lids.',
    price: 129.99,
    discountPrice: 99.99,
    category: 'Home & Kitchen',
    stock: 35,
    rating: 4.7,
    reviewCount: 456,
    image: 'https://via.placeholder.com/300?text=Cookware+Set',
  },
  {
    title: 'Bed Sheet Set',
    description: 'Luxury 100% cotton bed sheet set with deep pockets.',
    price: 59.99,
    discountPrice: 47.99,
    category: 'Home & Kitchen',
    stock: 80,
    rating: 4.4,
    reviewCount: 312,
    image: 'https://via.placeholder.com/300?text=Bed+Sheets',
  },
  {
    title: 'Vacuum Cleaner',
    description: 'Powerful cordless vacuum with HEPA filter and LED lights.',
    price: 399.99,
    discountPrice: 329.99,
    category: 'Home & Kitchen',
    stock: 25,
    rating: 4.6,
    reviewCount: 178,
    image: 'https://via.placeholder.com/300?text=Vacuum+Cleaner',
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert seed products
    const insertedProducts = await Product.insertMany(seedProducts);
    console.log(`✅ Inserted ${insertedProducts.length} products`);

    // Display summary
    console.log('\n📊 Database Seeded Successfully!');
    console.log(`Total Products: ${insertedProducts.length}`);

    // Show categories
    const categories = await Product.distinct('category');
    console.log(`\nCategories: ${categories.join(', ')}`);

    // Show product count by category
    for (const category of categories) {
      const count = await Product.countDocuments({ category });
      console.log(`  - ${category}: ${count} products`);
    }

    console.log('\n✨ Database is ready for Phase 3 testing!');

    // Close connection
    await mongoose.connection.close();
    console.log('\n✅ Connection closed');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding database:', err);
    process.exit(1);
  }
}

seedDatabase();
