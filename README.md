# Shopy Luxury Gold — responsive full-page redesign

This package contains the redesigned static frontend and the supplied Express/MongoDB backend source. Existing route contracts are retained. The frontend includes home, sign in, sign up, shop, product detail, cart, checkout, wishlist, orders, order detail, account, about, contact and an admin workspace with products, orders, customers, inventory and reports.

## 1. Configure backend

1. Install Node.js 18+ and MongoDB.
2. In `Server`, copy `.env.example` to `.env` and configure `MONGO`, `JWT_SECRET_KEY`, and Cloudinary credentials (`CLOUD_NAME`, `API_KEY`, `API_SECRET`) to match `cloudinary.js` and `Database/config.js`.
3. Run `npm install` then `npm run dev`.
4. Backend health: `http://localhost:5000/`.

The original `Server.zip` included a real `.env` file and node_modules. They are intentionally excluded from this deliverable to avoid shipping credentials or bulky machine-specific dependencies.

## 2. Configure frontend

Open `shopy-frontend/assets/config.js`. Set `API_BASE_URL` to your backend, default `http://127.0.0.1:5000/api` (matches the `127.0.0.1` Live Server origin in your screenshot; if you open the frontend using `localhost`, change this URL to `http://localhost:5000/api`). Run `shopy-frontend/index.html` with VS Code Live Server. Development CORS permits localhost and 127.0.0.1 ports.

## 3. Existing API functionality

The frontend uses the supplied `/auth`, `/product`, `/cart`, `/order`, and `/user` APIs. Wishlist is browser-local because the supplied backend has no wishlist endpoints. Inventory and reports are computed from the existing product/order APIs. Contact form is a UI only because no contact/email API was supplied. UPI and Card remain recorded payment selections, not gateway payments; COD is the currently actionable payment method unless a gateway is integrated.

## 4. Important production notes

- Configure HTTPS, production CORS origins, secure cookie settings and real secrets before deployment.
- The supplied Google auth endpoint accepts browser-provided identity fields and does not verify Google ID tokens. Google login is therefore not presented as a secure active flow in this redesign. Implement server-side Google token verification before enabling it.
- Create an administrator account securely in the database; never expose admin role assignment in public signup.
- Test database connectivity, authentication, cart, stock validation, order placement and Cloudinary uploads in your own environment before production.


## 5. Fixing “Cannot connect to the backend”

The homepage can render without the API, but categories and products require the Express server and MongoDB. The browser error means it cannot establish a connection to `http://127.0.0.1:5000/api`.

On Windows:
1. Start MongoDB Community Server (or make sure your MongoDB service is running).
2. In `Server`, copy `.env.example` to `.env`. Keep `MONGODB_URL=mongodb://127.0.0.1:27017/shopy` if MongoDB is local. Set a non-empty `JWT_SECRET_KEY`.
3. Double-click `START-BACKEND-WINDOWS.bat` from the project root, or run `cd Server`, `npm install`, `npm run dev`.
4. Open `http://127.0.0.1:5000/api/health`. It must return JSON with `"ok":true`.
5. Open `http://127.0.0.1:5000/api/product`. It should return a JSON response. If `products` is empty, add products through the admin workflow / database.
6. Refresh the frontend at `http://127.0.0.1:5501/index.html`.

If the health URL does not open, the problem is backend startup or MongoDB—not the homepage design. If it opens but `/api/product` returns an error, check the terminal and product controller/database data. Do not open the frontend by double-clicking the HTML file; use Live Server.


## Latest visual and profile updates
- New, separate editorial photography on sign-in and sign-up pages.
- About page now includes two additional image-led story sections.
- Product detail page includes improved image gallery, quantity controls, stock state, wishlist state and delivery/service information.
- Account page now shows the current profile photo, previews a selected image before upload and updates the profile avatar after a successful save.
- Profile picture uploads require valid Cloudinary credentials in `Server/.env`; image files are limited to 5 MB.
