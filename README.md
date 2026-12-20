# OZ Shopping Store

A beginner-friendly mini e-commerce website built with **HTML5, CSS3 and vanilla JavaScript**. This is a front-end portfolio/demo project. It does not process real payments or create real orders.

## Project files

```text
OZ-Shopping-Store/
├── index.html   # Page structure and interface
├── style.css    # Layout, colors, responsive design and animations
├── script.js    # Product data, search, cart and checkout logic
└── README.md    # Project documentation
```

## Features

- Premium-style homepage, navigation, hero section and footer.
- 12 sample products stored as JavaScript objects in an array.
- Product cards are created dynamically with JavaScript.
- Search products by name and filter by category.
- Add products to cart, change quantities and remove products.
- Live cart count and Indian Rupee totals.
- Slide-out cart drawer and checkout preview modal.
- Demo order confirmation with a success message.
- Cart persistence using `localStorage`.
- Responsive layouts for desktop, tablet and mobile.

## Run locally

You can open `index.html` in a modern browser. For the best development experience, use a local server:

### VS Code Live Server
1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

### Python local server
Open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Deploy using GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait for GitHub Pages to publish the site. Use the URL displayed in the Pages settings.

No build command, framework, API key or backend is required.

## Understanding the JavaScript

- `products`: the array containing the store's product objects. Each object has an ID, name, category, price, tag, rating and image URL.
- `renderProducts()`: filters and displays product cards.
- `addToCart()`: adds a product or increases its quantity.
- `changeQuantity()` and `removeFromCart()`: update cart contents.
- `updateCart()`: recalculates quantities and totals, redraws the cart and saves it.
- `showCheckout()`: creates the order preview from the current cart.
- `confirmOrder()`: clears the demo cart and displays a success message.

To add a product, add another object to the `products` array in `script.js`. Use a unique numeric `id`.

## Demo and limitations

- Prices are displayed in Indian Rupees (INR).
- Product photos are loaded from Unsplash, so an internet connection is needed to display them.
- Cart data is saved in the current browser using `localStorage`.
- Checkout is only a preview/demo. There is no payment gateway, inventory system, user account or real order submission.
