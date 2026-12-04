# BridalGlow — Bridal Services Platform

A responsive, frontend-only bridal services discovery and booking demo created for the DataAlcott Systems Web Development Internship task (WD-MAT-003).

## Features

### Core features
- Home page with hero banner and responsive navigation
- Service categories: Makeup, Mehndi, Photography, Bridal Wear, Hair Styling and Skincare
- Artist/service-provider listings
- Search and category, location, price-range and rating/price sorting filters
- Artist detail profiles with services, portfolio, ratings, reviews and packages
- Booking form with service, package, date, time and booking confirmation
- Reviews and ratings (demo submissions)
- User dashboard with bookings, favourites and profile details
- Simulated login and registration

### Bonus features
- Wishlist/favorites
- Price range filter
- Date availability selection (date input; demo appointment requests)
- Booking confirmation
- Service packages
- Dark mode toggle

## Technology
- HTML5
- CSS3 (responsive media queries)
- Vanilla JavaScript (ES6+)
- JavaScript arrays and objects for demo data
- Browser LocalStorage for persistence
- Font Awesome icons and Google Fonts

No database or backend is used, as specified in the task brief.

## Run locally
1. Extract the ZIP file.
2. Open the `BridalGlow` folder in VS Code.
3. Open `index.html` with the VS Code Live Server extension, or open the file directly in a modern browser.
4. Internet access is required for Google Fonts, Font Awesome CDN and remote Unsplash images.

## Files
- `index.html` — page structure and sections
- `style.css` — visual design and responsive layout
- `script.js` — sample data, filtering, booking, login, reviews, favorites and dashboard

## Demo notes / limitations
This is a frontend-only educational demonstration:
- Login/register is simulated in the browser. Passwords are stored in LocalStorage for demonstration only. Never use real passwords or deploy this as production authentication.
- Bookings and reviews are stored locally in the current browser and are not shared between devices or users.
- Booking status is a local demo confirmation, not a real provider-confirmed appointment.
- The contact form shows a local confirmation; it does not send email.
- Artist profiles, prices, ratings and portfolio entries are illustrative sample content, not verified service-provider listings.
- Images are loaded from Unsplash URLs and require internet access.

## Suggested submission checklist
- [ ] Test all sections and interactions
- [ ] Test desktop, tablet and mobile layouts
- [ ] Capture at least 7 screenshots
- [ ] Create a public GitHub repository and push the project
- [ ] Deploy using GitHub Pages or Netlify
- [ ] Record a demo walkthrough
- [ ] Upload the demo video to YouTube and share the links
- [ ] Prepare the internship project report
