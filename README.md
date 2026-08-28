# ARK 7 — Beginner-Friendly Website Structure

## Folder structure

ARK7/
│
├── index.html              -> Home page / starting page
│
├── css/
│   └── style.css            -> All visual styling
│
├── js/
│   ├── data.js              -> Products and shop data
│   └── app.js               -> Website functions / behaviour
│
├── pages/
│   ├── home.html             -> Optional second home page
│   ├── shop.html             -> Shop
│   ├── product.html          -> Product details
│   └── cart.html             -> Shopping cart
│
└── README.md                -> This guide

## How the files connect

HTML
  ↓
loads CSS
  ↓
loads data.js
  ↓
loads app.js
  ↓
website works

Example:

pages/shop.html
    ↓
../css/style.css
../js/data.js
../js/app.js

## Where to make changes

### Add a product
Edit ONLY:
js/data.js

### Change colours/fonts/layout
Edit:
css/style.css

### Change how the cart works
Edit:
js/app.js

### Change text/sections on Home
Edit:
index.html
or pages/home.html

### Add a new page
Create:
pages/about.html

Then add a link in the navigation inside:
js/app.js

## Important

This is a normal static HTML/CSS/JavaScript version.

It is NOT the Next.js version.

Open index.html with a local server for the best experience.

If you use VS Code:
1. Install the "Live Server" extension.
2. Right-click index.html.
3. Choose "Open with Live Server".

## Adding a product — example

Copy an existing product in js/data.js:

{
  id: "p7",
  name: "New Tee",
  slug: "new-tee",
  price: 50,
  images: [
    "image-url-1",
    "image-url-2"
  ],
  description: "Your product description.",
  category: "tshirt",
  sizes: SIZES,
  colors: COLORS.neutral,
  variants: makeVariants(COLORS.neutral),
  featured: false,
  newArrival: true
}

The Shop page will automatically display it.

## Future pages

This structure makes it much easier to add:

- About / Our Story
- Collections
- Wishlist
- Custom Orders
- Contact
- FAQ
- Checkout
- Login
- Admin dashboard

Each page can have its own HTML file while sharing the same CSS and JavaScript.


## Navigation

The navigation is generated in `js/app.js`. The code automatically knows whether the current page is `index.html` or inside `pages/`, so Home, Shop, Product and Cart links work from either location.

Keep the folder structure unchanged. If you move a file, its relative links may stop working. For easiest testing in VS Code, use **Live Server** and open `index.html`.
