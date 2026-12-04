/* BridalGlow — frontend-only demo data and interactions */
"use strict";

const STORAGE_KEYS = { users: "bridalglow_users", currentUser: "bridalglow_current_user", bookings: "bridalglow_bookings", favorites: "bridalglow_favorites", reviews: "bridalglow_reviews", theme: "bridalglow_theme" };

const artists = [
  {id:1,name:"Priya Makeup Studio",category:"Makeup",location:"Mumbai",rating:4.9,price_range:"₹5,000 - ₹25,000",minPrice:5000,experience:"8 years",image:"https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900&q=85",description:"Professional bridal makeup artist with a passion for natural beauty, timeless looks and thoughtful skin preparation.",portfolio:["https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600","https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600","https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600"],services:["Bridal Makeup","Party Makeup","Airbrush Makeup","HD Makeup"],packages:[{name:"Classic Bridal",price:12000,description:"Makeup, lashes and a personalised look consultation"},{name:"Signature Bridal",price:18000,description:"Premium makeup, lashes and touch-up kit"},{name:"Wedding Weekend",price:25000,description:"Bridal look plus one family/party makeup"}]},
  {id:2,name:"Mehndi Magic by Anjali",category:"Mehndi",location:"Delhi",rating:4.8,price_range:"₹3,000 - ₹15,000",minPrice:3000,experience:"6 years",image:"https://images.unsplash.com/photo-1606800052052-a08af7148866?w=900&q=85",description:"Expert bridal mehndi artist creating intricate, personalised designs inspired by traditional and contemporary patterns.",portfolio:["https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600","https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600","https://images.unsplash.com/photo-1519741497674-611481863552?w=600"],services:["Bridal Mehndi","Arabic Mehndi","Indian Mehndi","Glitter Mehndi"],packages:[{name:"Classic Hands",price:5000,description:"Traditional bridal front and back hand designs"},{name:"Full Bridal",price:9000,description:"Hands and feet with detailed bridal motifs"},{name:"Premium Story Design",price:15000,description:"Personalised story elements and full bridal coverage"}]},
  {id:3,name:"Lens & Love Photography",category:"Photography",location:"Kolkata",rating:4.9,price_range:"₹12,000 - ₹60,000",minPrice:12000,experience:"9 years",image:"https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=85",description:"A warm, candid-first photography team capturing real emotions, thoughtful details and joyful wedding stories.",portfolio:["https://images.unsplash.com/photo-1519741497674-611481863552?w=600","https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600","https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=600"],services:["Pre-wedding Shoot","Wedding Photography","Candid Photography","Video Coverage"],packages:[{name:"Pre-wedding",price:12000,description:"Two-hour couple shoot and edited digital gallery"},{name:"Wedding Story",price:35000,description:"Candid photography for one event"},{name:"Complete Celebration",price:60000,description:"Photography and highlight film across two events"}]},
  {id:4,name:"The Bridal Edit",category:"Bridal Wear",location:"Jaipur",rating:4.7,price_range:"₹8,000 - ₹45,000",minPrice:8000,experience:"7 years",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900&q=85",description:"A curated bridal styling studio for lehengas, sarees, accessories and draping that celebrates your personal style.",portfolio:["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600","https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600","https://images.unsplash.com/photo-1583391733956-6c78276477e8?w=600"],services:["Lehengas & Sarees","Bridal Accessories","Hairstyling","Draping"],packages:[{name:"Styling Session",price:8000,description:"Personal styling consultation and outfit coordination"},{name:"Bridal Look",price:22000,description:"Outfit styling, accessories and draping"},{name:"Wedding Wardrobe",price:45000,description:"Styling support for three wedding occasions"}]},
  {id:5,name:"Glow & Grace Skin Studio",category:"Skincare",location:"Bengaluru",rating:4.8,price_range:"₹2,500 - ₹18,000",minPrice:2500,experience:"5 years",image:"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85",description:"Gentle, personalised pre-bridal skincare plans focused on healthy routines and a fresh, comfortable glow.",portfolio:["https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600","https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600","https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600"],services:["Pre-bridal Facial","Skin Consultation","Glow Treatment","Routine Planning"],packages:[{name:"Glow Consultation",price:2500,description:"Skin consultation and personalised routine"},{name:"Bridal Prep",price:9000,description:"Three-session pre-bridal care plan"},{name:"Radiance Journey",price:18000,description:"Six-session care plan and follow-up consultation"}]},
  {id:6,name:"Tress & Tradition",category:"Hair Styling",location:"Chennai",rating:4.6,price_range:"₹3,500 - ₹16,000",minPrice:3500,experience:"6 years",image:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=85",description:"Bridal hairstyling with classic buns, soft waves and traditional accessories, designed to complement your outfit.",portfolio:["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600","https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=600","https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600"],services:["Bridal Bun","Soft Waves","Traditional Styling","Hair Accessories"],packages:[{name:"Single Look",price:3500,description:"One bridal hairstyle with pin-up"},{name:"Signature Styling",price:8500,description:"Trial and wedding-day hairstyle"},{name:"Wedding Events",price:16000,description:"Three hairstyles across wedding events"}]}
];

const categories = [
  {name:"Makeup & Cosmetics",key:"Makeup",icon:"fa-wand-magic-sparkles",description:"Bridal, party, airbrush and HD makeup.",items:["Bridal Makeup","Party Makeup","Airbrush Makeup","HD Makeup"]},
  {name:"Mehndi & Art",key:"Mehndi",icon:"fa-hand-sparkles",description:"Traditional, Arabic and modern mehndi art.",items:["Bridal Mehndi","Arabic Mehndi","Indian Mehndi","Glitter Mehndi"]},
  {name:"Photography",key:"Photography",icon:"fa-camera-retro",description:"Pre-wedding, candid and wedding photography.",items:["Pre-wedding Shoot","Wedding Photography","Candid Photography","Video Coverage"]},
  {name:"Bridal Wear & Styling",key:"Bridal Wear",icon:"fa-shirt",description:"Lehengas, sarees, accessories and draping.",items:["Lehengas & Sarees","Bridal Accessories","Hairstyling","Draping"]},
  {name:"Hair Styling",key:"Hair Styling",icon:"fa-scissors",description:"Beautiful hairstyles for every celebration.",items:["Bridal Bun","Soft Waves","Traditional Styling","Hair Accessories"]},
  {name:"Skincare",key:"Skincare",icon:"fa-spa",description:"Pre-bridal skincare and glow treatments.",items:["Pre-bridal Facial","Skin Consultation","Glow Treatment","Routine Planning"]}
];

const portfolioItems = [
  {title:"The modern bride",image:"https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=85"},
  {title:"Intricate details",image:"https://images.unsplash.com/photo-1606800052052-a08af7148866?w=700&q=85"},
  {title:"A timeless look",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700&q=85"},
  {title:"Moments to remember",image:"https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=700&q=85"},
  {title:"Soft bridal glow",image:"https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=700&q=85"}
];

const defaultReviews = [
  {id:1,artist_id:1,user_name:"Aditi",rating:5,comment:"Priya understood exactly the soft, natural look I wanted. The whole experience felt calm and personal.",timestamp:"2026-08-14"},
  {id:2,artist_id:2,user_name:"Meera",rating:5,comment:"The mehndi details were beautiful and the design felt so personal. I loved every little detail.",timestamp:"2026-07-29"},
  {id:3,artist_id:3,user_name:"Riya",rating:5,comment:"They captured the little in-between moments so beautifully. Looking through the photos brings it all back.",timestamp:"2026-06-18"}
];

let bookings = readStore(STORAGE_KEYS.bookings, []);
let favorites = readStore(STORAGE_KEYS.favorites, []);
let users = readStore(STORAGE_KEYS.users, []);
let reviews = readStore(STORAGE_KEYS.reviews, defaultReviews);
let currentUser = readStore(STORAGE_KEYS.currentUser, null);
let selectedArtistId = null;

function readStore(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch (error) { console.warn("Could not read local data:", key, error); return fallback; }
}
function saveStore(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function escapeHTML(value) { return String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char])); }
function money(value) { return "₹" + Number(value).toLocaleString("en-IN"); }
function toast(message, icon="fa-circle-check") {
  const region=document.getElementById("toastRegion"); const item=document.createElement("div");
  item.className="toast"; item.innerHTML=`<i class="fa-solid ${icon}"></i>${escapeHTML(message)}`; region.appendChild(item);
  setTimeout(()=>item.remove(),3400);
}
function artistById(id) { return artists.find(artist=>artist.id===Number(id)); }
function renderCategories() {
  const grid=document.getElementById("categoryGrid");
  grid.innerHTML=categories.map(category=>`<article class="category-card" tabindex="0" role="button" data-category="${escapeHTML(category.key)}" aria-label="Browse ${escapeHTML(category.name)}"><div class="category-icon"><i class="fa-solid ${category.icon}"></i></div><div><h3>${escapeHTML(category.name)}</h3><p>${escapeHTML(category.description)}</p><small>${category.items.length} services <i class="fa-solid fa-arrow-right"></i></small></div></article>`).join("");
  grid.querySelectorAll(".category-card").forEach(card=>{
    const choose=()=>{document.getElementById("categoryFilter").value=card.dataset.category;renderArtists();document.getElementById("artists").scrollIntoView({behavior:"smooth"});};
    card.addEventListener("click",choose);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();choose();}});
  });
}
function setupFilters() {
  const category=document.getElementById("categoryFilter"),location=document.getElementById("locationFilter");
  categories.forEach(c=>category.add(new Option(c.key,c.key)));
  [...new Set(artists.map(a=>a.location))].sort().forEach(city=>location.add(new Option(city,city)));
  ["artistSearch","categoryFilter","locationFilter","priceFilter","sortFilter"].forEach(id=>document.getElementById(id).addEventListener(id==="artistSearch"?"input":"change",renderArtists));
  document.getElementById("clearFilters").addEventListener("click",()=>{["artistSearch","categoryFilter","locationFilter","priceFilter"].forEach(id=>document.getElementById(id).value=id==="artistSearch"?"":"All");document.getElementById("sortFilter").value="recommended";renderArtists();});
}
function renderArtists() {
  const query=document.getElementById("artistSearch").value.trim().toLowerCase(),category=document.getElementById("categoryFilter").value,location=document.getElementById("locationFilter").value,price=document.getElementById("priceFilter").value,sort=document.getElementById("sortFilter").value;
  let filtered=artists.filter(a=>(category==="All"||a.category===category)&&(location==="All"||a.location===location)&&(!query||`${a.name} ${a.category} ${a.location} ${a.description} ${a.services.join(" ")}`.toLowerCase().includes(query)));
  filtered=filtered.filter(a=>price==="All"||(price==="under5000"&&a.minPrice<5000)||(price==="5000-15000"&&a.minPrice>=5000&&a.minPrice<=15000)||(price==="15000plus"&&a.minPrice>15000));
  if(sort==="rating")filtered.sort((a,b)=>b.rating-a.rating);if(sort==="price-low")filtered.sort((a,b)=>a.minPrice-b.minPrice);
  document.getElementById("resultCount").textContent=`${filtered.length} professional${filtered.length===1?"":"s"}`;
  document.getElementById("emptyArtists").classList.toggle("hidden",filtered.length!==0);
  document.getElementById("artistGrid").innerHTML=filtered.map(a=>`<article class="artist-card">
    <div class="artist-photo"><img src="${a.image}" alt="${escapeHTML(a.name)}" loading="lazy"><span class="artist-category">${escapeHTML(a.category)}</span><button class="favorite-btn ${favorites.includes(a.id)?"active":""}" data-favorite="${a.id}" aria-label="Toggle ${escapeHTML(a.name)} favorite"><i class="${favorites.includes(a.id)?"fa-solid":"fa-regular"} fa-heart"></i></button></div>
    <div class="artist-info"><div class="artist-topline"><div><h3>${escapeHTML(a.name)}</h3><span class="artist-location"><i class="fa-solid fa-location-dot"></i> ${escapeHTML(a.location)}</span></div><span class="artist-rating"><i class="fa-solid fa-star"></i> ${a.rating.toFixed(1)}</span></div>
    <p class="artist-description">${escapeHTML(a.description)}</p><div class="artist-meta"><span>Experience<strong>${escapeHTML(a.experience)}</strong></span><span>Starting from<strong>${money(a.minPrice)}</strong></span></div>
    <div class="artist-card-actions"><button class="btn btn-outline" data-details="${a.id}">View profile</button><button class="btn btn-primary" data-book="${a.id}">Book now</button></div></div></article>`).join("");
  document.querySelectorAll("[data-favorite]").forEach(btn=>btn.addEventListener("click",()=>toggleFavorite(Number(btn.dataset.favorite))));
  document.querySelectorAll("[data-details]").forEach(btn=>btn.addEventListener("click",()=>openArtist(Number(btn.dataset.details))));
  document.querySelectorAll("[data-book]").forEach(btn=>btn.addEventListener("click",()=>openBooking(Number(btn.dataset.book))));
}
function toggleFavorite(id) {
  if(!currentUser){toast("Sign in to save your favourite artists.","fa-heart");openAuth("login");return;}
  favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];saveStore(STORAGE_KEYS.favorites,favorites);renderArtists();renderDashboard();toast(favorites.includes(id)?"Added to your favourites":"Removed from favourites","fa-heart");
}
function openModal(content) { document.getElementById("modalBody").innerHTML=content;document.getElementById("modalBackdrop").classList.remove("hidden");document.body.style.overflow="hidden"; }
function closeModal() { document.getElementById("modalBackdrop").classList.add("hidden");document.body.style.overflow=""; }
function openArtist(id) {
  const a=artistById(id);if(!a)return;selectedArtistId=id;
  openModal(`<span class="eyebrow">MEET YOUR PROFESSIONAL</span><div class="detail-hero"><img src="${a.image}" alt="${escapeHTML(a.name)}"><div><h2 id="modalTitle">${escapeHTML(a.name)}</h2><p><i class="fa-solid fa-location-dot"></i> ${escapeHTML(a.location)} · ${escapeHTML(a.category)}</p><p class="artist-rating"><i class="fa-solid fa-star"></i> ${a.rating.toFixed(1)} · ${escapeHTML(a.experience)} experience</p><div class="detail-price">${escapeHTML(a.price_range)}</div></div></div>
  <div class="detail-section"><h3>About the artist</h3><p>${escapeHTML(a.description)}</p></div><div class="detail-section"><h3>Services offered</h3><p>${a.services.map(escapeHTML).join(" · ")}</p></div>
  <div class="detail-section"><h3>Portfolio</h3><div class="detail-gallery">${a.portfolio.map((src,i)=>`<img src="${src}" alt="${escapeHTML(a.name)} portfolio image ${i+1}" loading="lazy">`).join("")}</div></div>
  <div class="detail-section"><h3>Packages</h3><div class="package-options">${a.packages.map((p,i)=>`<label class="package-option"><span><input type="radio" name="profilePackage" value="${i}" ${i===0?"checked":""}> ${escapeHTML(p.name)}<br><small>${escapeHTML(p.description)}</small></span><strong>${money(p.price)}</strong></label>`).join("")}</div></div>
  <div class="detail-section"><h3>Client reviews</h3>${reviews.filter(r=>r.artist_id===id).map(r=>`<p>★ ${r.rating}/5 — “${escapeHTML(r.comment)}” <small> · ${escapeHTML(r.user_name)}</small></p>`).join("")||'<p>No reviews yet. Be the first to share your experience.</p>'}</div>
  <div class="detail-actions"><button class="btn btn-outline" id="detailFavorite"><i class="fa-regular fa-heart"></i> Save</button><button class="btn btn-primary" id="detailBook">Book this artist</button></div>`);
  document.getElementById("detailFavorite").addEventListener("click",()=>toggleFavorite(id));
  document.getElementById("detailBook").addEventListener("click",()=>openBooking(id,Number(document.querySelector('input[name="profilePackage"]:checked')?.value||0)));
}
function openBooking(id,packageIndex=0) {
  if(!currentUser){toast("Please sign in before making a booking.","fa-user");openAuth("login");return;}
  const a=artistById(id);if(!a)return;
  const minDate=new Date();minDate.setDate(minDate.getDate()+1);const dateValue=minDate.toISOString().slice(0,10);
  openModal(`<span class="eyebrow">LET'S PLAN YOUR LOOK</span><h2 id="modalTitle">Book ${escapeHTML(a.name)}</h2><p class="modal-intro">Choose a service, package and preferred appointment time.</p>
  <form class="modal-form" id="bookingForm"><label>Service<select name="service" required>${a.services.map(s=>`<option>${escapeHTML(s)}</option>`).join("")}</select></label><label>Package<div class="package-options">${a.packages.map((p,i)=>`<label class="package-option"><span><input type="radio" name="packageIndex" value="${i}" ${i===packageIndex?"checked":""}> ${escapeHTML(p.name)}</span><strong>${money(p.price)}</strong></label>`).join("")}</div></label><div class="form-row"><label>Preferred date<input type="date" name="date" min="${dateValue}" required></label><label>Preferred time<select name="time" required><option>09:00 AM</option><option>10:00 AM</option><option>11:00 AM</option><option>12:00 PM</option><option>02:00 PM</option><option>03:00 PM</option><option>04:00 PM</option></select></label></div><label>Notes (optional)<textarea name="notes" rows="2" placeholder="Share any preferences..."></textarea></label><button class="btn btn-primary" type="submit">Confirm booking request <i class="fa-solid fa-arrow-right"></i></button></form>`);
  document.getElementById("bookingForm").addEventListener("submit",e=>{
    e.preventDefault();const fd=new FormData(e.currentTarget),pkg=a.packages[Number(fd.get("packageIndex"))];
    const booking={id:Date.now(),artist_id:id,user_id:currentUser.id,service:fd.get("service"),package:pkg.name,amount:pkg.price,date:fd.get("date"),time:fd.get("time"),notes:fd.get("notes"),status:"Confirmed"};
    bookings.push(booking);saveStore(STORAGE_KEYS.bookings,bookings);closeModal();renderDashboard();
    openModal(`<div class="confirmation"><div class="welcome-icon" style="margin:auto;width:62px;height:62px;font-size:1.5rem"><i class="fa-solid fa-check"></i></div><span class="eyebrow" style="justify-content:center;margin-top:16px">BOOKING REQUEST SAVED</span><h2 id="modalTitle" style="text-align:center">You're one step closer!</h2><p class="modal-intro" style="text-align:center">Your ${escapeHTML(fd.get("service"))} appointment with ${escapeHTML(a.name)} has been added to your dashboard.</p><div class="detail-section"><p><strong>Date:</strong> ${escapeHTML(booking.date)} · ${escapeHTML(booking.time)}<br><strong>Package:</strong> ${escapeHTML(pkg.name)}<br><strong>Amount:</strong> ${money(pkg.price)}<br><strong>Reference:</strong> BG-${booking.id.toString().slice(-6)}</p></div><button class="btn btn-primary" style="width:100%;margin-top:18px" id="confirmationDone">View my dashboard</button></div>`);
    document.getElementById("confirmationDone").addEventListener("click",()=>{closeModal();document.getElementById("dashboard").scrollIntoView({behavior:"smooth"});});toast("Your booking has been saved.");
  });
}
function openAuth(mode="login") {
  const isLogin=mode==="login";
  openModal(`<span class="eyebrow">WELCOME TO BRIDALGLOW</span><h2 id="modalTitle">${isLogin?"Welcome back":"Create your account"}</h2><p class="modal-intro">${isLogin?"Sign in to manage your bridal plans and saved artists.":"Join BridalGlow to save artists and manage appointments."}</p>
  <form class="modal-form" id="authForm">${!isLogin?'<label>Full name<input name="name" required placeholder="Your name"></label>':""}<label>Email address<input name="email" type="email" required placeholder="you@example.com"></label><label>Password<input name="password" type="password" minlength="4" required placeholder="At least 4 characters"></label><button class="btn btn-primary" type="submit">${isLogin?"Sign in":"Create account"} <i class="fa-solid fa-arrow-right"></i></button></form>
  <p class="modal-switch">${isLogin?"New to BridalGlow?":"Already have an account?"} <button id="authSwitch">${isLogin?"Create an account":"Sign in"}</button></p><p class="form-note">Demo authentication only. Do not use a real or reused password.</p>`);
  document.getElementById("authSwitch").addEventListener("click",()=>openAuth(isLogin?"register":"login"));
  document.getElementById("authForm").addEventListener("submit",e=>{
    e.preventDefault();const fd=new FormData(e.currentTarget),email=String(fd.get("email")).trim().toLowerCase(),password=String(fd.get("password"));
    if(isLogin){const user=users.find(u=>u.email===email&&u.password===password);if(!user){toast("Email or password is incorrect.","fa-circle-exclamation");return;}currentUser={id:user.id,name:user.name,email:user.email};}
    else{if(users.some(u=>u.email===email)){toast("An account with this email already exists.","fa-circle-exclamation");return;}const user={id:Date.now(),name:String(fd.get("name")).trim(),email,password};users.push(user);saveStore(STORAGE_KEYS.users,users);currentUser={id:user.id,name:user.name,email:user.email};}
    saveStore(STORAGE_KEYS.currentUser,currentUser);closeModal();renderDashboard();renderArtists();toast(isLogin?"You are signed in.":"Your account has been created.");document.getElementById("dashboardWelcome").scrollIntoView({behavior:"smooth",block:"center"});
  });
}
function renderDashboard() {
  const signedIn=!!currentUser;document.getElementById("dashboardWelcome").innerHTML=signedIn?`<div class="welcome-icon"><i class="fa-regular fa-face-smile"></i></div><div><strong>Welcome, ${escapeHTML(currentUser.name)}!</strong><p>Your bridal planning space is ready. Keep track of your saved professionals and appointment requests.</p></div><button class="btn btn-outline btn-small" id="signOutBtn" style="margin-left:auto">Sign out</button>`:`<div class="welcome-icon"><i class="fa-regular fa-calendar-check"></i></div><div><strong>Welcome to your planning space</strong><p>Sign in to see your bookings and saved favourites. You can explore artists without an account.</p></div>`;
  const signOut=document.getElementById("signOutBtn");if(signOut)signOut.addEventListener("click",()=>{currentUser=null;saveStore(STORAGE_KEYS.currentUser,null);renderDashboard();renderArtists();toast("You have signed out.");});
  const myBookings=signedIn?bookings.filter(b=>b.user_id===currentUser.id):[];
  document.getElementById("bookingCount").textContent=myBookings.length;document.getElementById("favoriteCount").textContent=signedIn?favorites.length:0;
  document.getElementById("dashboardBookings").innerHTML=myBookings.length?myBookings.slice().reverse().map(b=>{const a=artistById(b.artist_id);return `<div class="dashboard-row"><span><strong>${escapeHTML(a?.name||"Artist")}</strong><small>${escapeHTML(b.service)} · ${escapeHTML(b.date)} at ${escapeHTML(b.time)}</small></span><span class="status">${escapeHTML(b.status)}</span></div>`;}).join(""):'<p class="muted">No bookings yet. Explore artists and book your first appointment.</p>';
  const myFavorites=signedIn?favorites.map(artistById).filter(Boolean):[];
  document.getElementById("dashboardFavorites").innerHTML=myFavorites.length?myFavorites.map(a=>`<div class="dashboard-row"><span><strong>${escapeHTML(a.name)}</strong><small>${escapeHTML(a.category)} · ${escapeHTML(a.location)}</small></span><button class="text-link" data-open-fav="${a.id}">View</button></div>`).join(""):'<p class="muted">No saved artists yet. Use the heart icon on an artist card.</p>';
  document.querySelectorAll("[data-open-fav]").forEach(btn=>btn.addEventListener("click",()=>openArtist(Number(btn.dataset.openFav))));
  document.getElementById("dashboardProfile").innerHTML=signedIn?`<p><strong>${escapeHTML(currentUser.name)}</strong></p><p class="muted">${escapeHTML(currentUser.email)}</p>`:'<p class="muted">Sign in to view your profile details.</p>';
  document.getElementById("dashboardSignIn").textContent=signedIn?"Account active":"Sign in / Register";
}
function renderPortfolio(){document.getElementById("portfolioGrid").innerHTML=portfolioItems.map(item=>`<div class="portfolio-item"><img src="${item.image}" alt="${escapeHTML(item.title)}" loading="lazy"><div class="portfolio-caption">${escapeHTML(item.title)}</div></div>`).join("");}
function renderReviews(){document.getElementById("reviewGrid").innerHTML=reviews.slice(-6).reverse().map(r=>`<article class="review-card"><div class="review-stars">${"★".repeat(Math.max(0,Math.min(5,Number(r.rating))))}${"☆".repeat(5-Math.max(0,Math.min(5,Number(r.rating))))}</div><blockquote>“${escapeHTML(r.comment)}”</blockquote><div class="review-author"><div class="review-avatar">${escapeHTML(String(r.user_name||"B").charAt(0).toUpperCase())}</div><div><strong>${escapeHTML(r.user_name)}</strong><small>${escapeHTML(artistById(r.artist_id)?.name||"BridalGlow customer")}</small></div></div></article>`).join("");}
function openReviewForm(){if(!currentUser){toast("Please sign in to write a review.","fa-user");openAuth("login");return;}openModal(`<span class="eyebrow">SHARE YOUR EXPERIENCE</span><h2 id="modalTitle">Write a review</h2><p class="modal-intro">Your feedback can help another bride find the right professional.</p><form class="modal-form" id="reviewForm"><label>Artist<select name="artist_id">${artists.map(a=>`<option value="${a.id}">${escapeHTML(a.name)}</option>`).join("")}</select></label><label>Rating<select name="rating"><option value="5">★★★★★ — Excellent</option><option value="4">★★★★ — Very good</option><option value="3">★★★ — Good</option><option value="2">★★ — Fair</option><option value="1">★ — Needs improvement</option></select></label><label>Your review<textarea name="comment" rows="4" required minlength="8" placeholder="Share a few details about your experience..."></textarea></label><button class="btn btn-primary" type="submit">Submit review</button></form>`);document.getElementById("reviewForm").addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(e.currentTarget);reviews.push({id:Date.now(),artist_id:Number(fd.get("artist_id")),user_name:currentUser.name,rating:Number(fd.get("rating")),comment:fd.get("comment").trim(),timestamp:new Date().toISOString()});saveStore(STORAGE_KEYS.reviews,reviews);closeModal();renderReviews();toast("Thank you for sharing your review.");});}
function bindEvents(){
  document.getElementById("modalClose").addEventListener("click",closeModal);document.getElementById("modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal();});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
  document.getElementById("loginNav").addEventListener("click",()=>openAuth("login"));document.getElementById("dashboardNav").addEventListener("click",()=>document.getElementById("dashboard").scrollIntoView({behavior:"smooth"}));document.getElementById("dashboardSignIn").addEventListener("click",()=>openAuth(currentUser?"login":"register"));document.getElementById("editProfileBtn").addEventListener("click",()=>currentUser?openModal(`<span class="eyebrow">YOUR ACCOUNT</span><h2 id="modalTitle">Profile details</h2><p class="modal-intro">Your current demo account details.</p><p><strong>Name:</strong> ${escapeHTML(currentUser.name)}<br><strong>Email:</strong> ${escapeHTML(currentUser.email)}</p><button class="btn btn-outline" id="profileClose">Close</button>`):openAuth("login"));document.getElementById("writeReviewBtn").addEventListener("click",openReviewForm);
  document.getElementById("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");const dark=document.body.classList.contains("dark");saveStore(STORAGE_KEYS.theme,dark?"dark":"light");document.querySelector("#themeToggle i").className=dark?"fa-solid fa-sun":"fa-regular fa-moon";});
  document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("navLinks").classList.toggle("open"));document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{document.getElementById("navLinks").classList.remove("open");document.querySelectorAll(".nav-link").forEach(x=>x.classList.remove("active"));link.classList.add("active");}));
  document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();e.currentTarget.reset();toast("Thanks! Your demo message has been recorded in this session.");});
}
function init(){document.getElementById("year").textContent=new Date().getFullYear();if(readStore(STORAGE_KEYS.theme,"light")==="dark"){document.body.classList.add("dark");document.querySelector("#themeToggle i").className="fa-solid fa-sun";}renderCategories();setupFilters();renderArtists();renderPortfolio();renderReviews();renderDashboard();bindEvents();}
document.addEventListener("DOMContentLoaded",init);
