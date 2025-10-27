# Euro-Shop - Premium Fashion E-commerce Platform

## Overview
Euro-Shop is a modern, fully-featured e-commerce website for selling premium clothing with automatic multi-currency conversion and multi-language support. The platform automatically detects user location and applies appropriate currency conversion with country-specific markups.

## Features

### 🌍 Multi-Language Support
- Supports 10 languages: English, Russian, Azerbaijani, German, French, Spanish, Italian, Turkish, Arabic, and Chinese
- Automatic language detection based on user's country
- Easy language switching via dropdown

### 💱 Multi-Currency Support
- Supports 7 currencies: EUR, USD, GBP, AZN, RUB, TRY, CNY
- Real-time currency conversion
- Country-specific pricing markup (e.g., 15% for Azerbaijan)
- Display of both local and original European prices

### 🛍️ Shopping Features
- **Product Catalog**: 20+ premium clothing items across categories
- **Categories**: Men, Women, Kids, Accessories
- **Shopping Cart**: Full cart management with quantity controls
- **Favorites/Wishlist**: Save products for later
- **Product Search**: Real-time search functionality
- **Product Details**: Modal view with size selection

### 👤 User System
- User registration and login
- Profile management
- Order history tracking
- Persistent sessions via localStorage

### 💳 Payment System
- Multiple payment methods: Credit Card, PayPal, Cryptocurrency
- Secure checkout process
- Shipping information collection
- Free shipping on orders over €100

### 🎨 Design
- Modern, responsive design
- Mobile-friendly interface
- Smooth animations and transitions
- Professional color scheme
- Font Awesome icons

## Technology Stack
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript**: Vanilla JS (no framework dependencies)
- **LocalStorage**: Client-side data persistence
- **IP Geolocation API**: Automatic country detection

## Project Structure
```
Euro-Shop/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling
├── app.js              # Main application logic
├── products.js         # Product catalog data
├── translations.js     # Multi-language translations
├── .gitignore         # Git ignore rules
└── README.md          # This file
```

## Installation & Usage

### Quick Start
1. Clone the repository:
   ```bash
   git clone https://github.com/OnlyMaxon/Euro-Shop.git
   cd Euro-Shop
   ```

2. Open `index.html` in your web browser:
   ```bash
   # On macOS
   open index.html
   
   # On Linux
   xdg-open index.html
   
   # On Windows
   start index.html
   ```

### Using a Local Server (Recommended)
For better testing of all features, use a local web server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open http://localhost:8000 in your browser.

## Key Features Explained

### Geolocation-Based Pricing
The system automatically detects the user's country using the IP Geolocation API and applies:
- Automatic currency selection
- Country-specific markup percentages
- Display of both converted and original prices

Example markups:
- Azerbaijan (AZ): 15%
- Russia (RU): 12%
- Turkey (TR): 10%
- China (CN): 8%
- Default: 5%

### Data Persistence
All user data is saved to browser's localStorage:
- Shopping cart contents
- Favorite items
- Language preference
- Currency preference
- User login state

### Responsive Design
The website is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Different screen orientations

## Customization

### Adding Products
Edit `products.js` to add new products:

```javascript
{
    id: 21,
    name: "Product Name",
    category: "men|women|kids|accessories",
    price: 99.99, // Base price in EUR
    currency: "EUR",
    image: "image-url",
    description: "Product description",
    sizes: ["S", "M", "L", "XL"]
}
```

### Adding Languages
Edit `translations.js` to add new language support:

```javascript
translations.newlang = {
    siteName: "Translation",
    navAll: "Translation",
    // ... add all translation keys
}
```

### Modifying Exchange Rates
Edit the `exchangeRates` object in `app.js`:

```javascript
exchangeRates: {
    EUR: 1,
    USD: 1.10,
    // ... add or modify rates
}
```

### Adjusting Country Markups
Edit the `countryMarkup` object in `app.js`:

```javascript
countryMarkup: {
    AZ: 0.15,  // 15% markup for Azerbaijan
    RU: 0.12,  // 12% markup for Russia
    // ... add or modify markups
}
```

## Browser Compatibility
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Opera: Full support
- IE11: Basic support (some features may not work)

## Future Enhancements
Potential features for future versions:
- Backend integration for real user authentication
- Real payment gateway integration
- Admin panel for product management
- Order tracking system
- Product reviews and ratings
- Advanced filtering and sorting
- Wishlist sharing
- Social media integration

## Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## License
This project is open source and available under the MIT License.

## Contact
For questions or support, please open an issue on GitHub.

---

Built with ❤️ for fashion enthusiasts worldwide