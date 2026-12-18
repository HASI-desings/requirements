// ─────────────────────────────────────────────────────────────
//  Edit these three values in one place.
// ─────────────────────────────────────────────────────────────
export const RESTAURANT_NAME = "Your Restaurant";
export const BRAND_NAME = "HASI Designs";
export const WHATSAPP_NUMBER = "923141481275";

// ─────────────────────────────────────────────────────────────
//  The four products, in the order the client sees them.
// ─────────────────────────────────────────────────────────────
export const APPS = [
  {
    key: "customer",
    prefix: "c",
    name: "Customer App",
    platform: "Android and iPhone",
    frame: "phone",
    intro: "These features are for your Customer App",
    blurb: "The app your customers download to browse, order, pay and track their food.",
  },
  {
    key: "rider",
    prefix: "r",
    name: "Rider App",
    platform: "Android",
    frame: "android",
    intro: "Now, the features for your Rider App",
    blurb: "The app your delivery riders use to take orders, find the customer and record cash.",
  },
  {
    key: "website",
    prefix: "w",
    name: "Website",
    platform: "Phones and computers",
    frame: "browser",
    intro: "Now, the features for your Website",
    blurb: "Your restaurant's home on the internet, where people find you, see the menu and get in touch.",
  },
  {
    key: "control",
    prefix: "s",
    name: "Control System",
    platform: "Windows software",
    frame: "desktop",
    intro: "Last one: your Control System",
    blurb: "The Windows software in your restaurant that runs everything: orders, menu, riders and money.",
  },
];

const E = "essential";
const U = "upgrade";

// [id, tier, name, definition]
const RAW = [
  // ── Customer App ──────────────────────────────────────────
  ["c01", E, "Phone Login with OTP", "Customers sign in with their phone number and a code sent by SMS. They can also browse the menu without signing in."],
  ["c02", E, "Digital Menu", "Your full menu with photos, prices, categories and search. Finished items are marked sold out."],
  ["c03", E, "Customize Your Item", "Customers choose size, spice level and add-ons, or write a special request."],
  ["c04", E, "Cart and Checkout", "The customer sees the full bill before ordering: items, delivery, tax and discount."],
  ["c05", E, "GPS Location", "The app finds the customer's location, or they drop a pin on the map."],
  ["c06", E, "Saved Addresses", "Customers save places like Home, Hostel and Office and pick one in a tap."],
  ["c07", E, "Delivery Zone Check", "The app only accepts orders from areas you deliver to."],
  ["c08", E, "Payments", "Customers pay by cash, JazzCash, Easypaisa, or debit and credit card."],
  ["c09", E, "Order Status", "Customers see each step, from order received to delivered."],
  ["c10", E, "Live Rider Tracking", "Customers watch the rider move on a map with the arrival time."],
  ["c11", E, "Push Notifications", "Messages appear on the customer's phone about their order and your new deals."],
  ["c12", E, "Deals and Promo Codes", "Customers apply discount codes and see your special offers."],
  ["c13", E, "Order History and Reorder", "Customers see their past orders and repeat one with a single tap."],
  ["c14", E, "Cancel Order", "Customers can cancel an order within a time limit you set."],
  ["c15", E, "Ratings and Reviews", "Customers rate the food and the rider after delivery."],
  ["c16", E, "Contact Options", "One tap to call or WhatsApp the restaurant or the rider."],
  ["c17", E, "Account Deletion", "Customers can delete their account. The app stores require this."],
  ["c18", U, "Pickup and Dine-in", "Customers choose delivery, collecting the food themselves, or eating at the restaurant."],
  ["c19", U, "Scheduled Orders", "Customers order now and choose a later time for the food."],
  ["c20", U, "Loyalty Points", "Customers earn points on every order and swap them for free food."],
  ["c21", U, "Referral Rewards", "A customer invites a friend and both of them get a discount."],
  ["c22", U, "In-App Wallet", "Customers keep a balance in the app for refunds and cashback."],
  ["c23", U, "Favourites", "Customers save the dishes they love for quick ordering."],
  ["c24", U, "Rider Tips", "Customers can add a tip for the rider."],
  ["c25", U, "In-App Chat", "Customers message the rider or your support team inside the app."],
  ["c26", U, "Urdu and English", "Customers switch the whole app between Urdu and English."],
  ["c27", U, "Smart Upsell", "The app suggests one extra item before checkout, so each order is worth more."],
  ["c28", U, "Table Booking", "Customers reserve a table by date, time and number of guests."],
  ["c29", U, "Complaints and Refunds", "Customers report a problem with a photo and follow their refund."],
  ["c30", U, "AI Suggestions", "The app recommends dishes based on past orders, the time of day and the weather."],
  ["c31", U, "AI Chat Ordering", "Customers type what they feel like eating and the app finds it."],
  ["c32", U, "iPhone Special Features", "Order tracking on the lock screen and the Dynamic Island, plus Face ID sign-in."],
  ["c33", U, "Android Special Features", "A home screen widget for quick reorders, plus fingerprint sign-in."],

  // ── Rider App ─────────────────────────────────────────────
  ["r01", E, "Secure Rider Login", "Only riders you add can sign in. Nobody can register on their own."],
  ["r02", E, "Online and Offline Switch", "Riders show when they are ready to take orders."],
  ["r03", E, "New Order Alert", "A loud alert rings for each new order, and the rider accepts or rejects it."],
  ["r04", E, "Order Details", "The rider sees the items, the address and the amount to collect."],
  ["r05", E, "Map Navigation", "One tap opens the route to the customer in Google Maps."],
  ["r06", E, "Background GPS", "Tracking keeps working even when the rider's phone is locked."],
  ["r07", E, "Delivery Status Buttons", "The rider taps Picked up, Arrived and Delivered, and everyone is updated."],
  ["r08", E, "Call Customer", "The rider calls the customer with one tap."],
  ["r09", E, "Cash Collection Record", "The app tracks how much of your cash each rider is holding."],
  ["r10", E, "Delivery History and Earnings", "Riders see their completed deliveries and what they earned."],
  ["r11", U, "Proof of Delivery", "A customer code or a photo proves the order was delivered."],
  ["r12", U, "Multiple Orders per Trip", "A rider carries several orders and the app picks the best route."],
  ["r13", U, "Failed Delivery Reasons", "The rider records why a delivery could not be completed."],
  ["r14", U, "Shift and Attendance", "Riders clock in and out, so you know who worked and for how long."],
  ["r15", U, "End-of-Day Cash Settlement", "The rider hands over the day's cash and the app confirms the amount matches."],
  ["r16", U, "Offline Mode", "The app keeps working without signal and updates when the signal returns."],
  ["r17", U, "Ratings and Performance", "See each rider's rating, speed and number of completed deliveries."],

  // ── Website ───────────────────────────────────────────────
  ["w01", E, "Home Page", "A striking first page with your best sellers and current deals."],
  ["w02", E, "Full Online Menu", "Your full menu online. Change it once in your control system and the website updates too."],
  ["w03", E, "About, Gallery and Contact", "Pages with your story, your photos and your contact details."],
  ["w04", E, "Location and Opening Hours", "Customers see where you are and whether you are open right now."],
  ["w05", E, "App Download Buttons", "Visitors download your app with a button or by scanning a QR code."],
  ["w06", E, "WhatsApp Button", "A floating button starts a WhatsApp chat with you."],
  ["w07", E, "Works on Every Device", "The site looks right on phones and computers, loads fast and can be found on Google."],
  ["w08", E, "Privacy Policy and Terms", "The legal pages that the app stores and payment companies ask for."],
  ["w09", U, "Online Ordering and Tracking", "Customers order and track from the website without installing the app."],
  ["w10", U, "Table Reservation", "Visitors book a table from the website."],
  ["w11", U, "Catering and Event Inquiries", "Customers request food for weddings, parties and offices."],
  ["w12", U, "Customer Reviews", "Show real customer reviews to build trust."],
  ["w13", U, "Cinematic Scroll", "A burger builds itself layer by layer as the visitor scrolls."],
  ["w14", U, "3D Interactive Dishes", "Visitors turn a dish around to see it from every side."],
  ["w15", U, "QR Table Ordering", "Guests scan a code on the table, then order and pay from their phone."],
  ["w16", U, "Live Kitchen Counter", "The site shows how many burgers you have served today, counted from real orders."],
  ["w17", U, "AI Chatbot", "An assistant answers questions about your menu, hours and delivery, at any time of day or night."],
  ["w18", U, "Seasonal Themes", "The website changes its look for Ramadan, Eid and 14 August."],

  // ── Control System ────────────────────────────────────────
  ["s01", E, "Live Order Screen", "New orders arrive with a sound. Your staff accept or reject them and set the cooking time."],
  ["s02", E, "Menu Management", "Add, edit or remove dishes, photos and prices yourself."],
  ["s03", E, "Sold-Out Switch", "Mark a dish as finished and it updates in the app and on the website immediately."],
  ["s04", E, "Deals and Promo Codes", "Create offers that start and end on the dates you choose."],
  ["s05", E, "Rider Management", "Add riders, assign orders to them and see them all on a live map."],
  ["s06", E, "Receipt Printing", "Print the customer's bill and the kitchen ticket."],
  ["s07", E, "Order History and Search", "Find any past order by name, number or date."],
  ["s08", E, "Payment Records", "Every cash, wallet, card and refund record in one place."],
  ["s09", E, "Sales Reports", "See daily, weekly and monthly sales and your best-selling items."],
  ["s10", E, "Staff Roles", "Decide what the owner, the manager and the cashier can see and change."],
  ["s11", E, "Restaurant Settings", "Control your opening hours, delivery areas, delivery fees and tax."],
  ["s12", E, "Emergency Close Button", "Stop new orders immediately when the kitchen is too busy."],
];

const APP_BY_PREFIX = Object.fromEntries(APPS.map((a) => [a.prefix, a.key]));

export const FEATURES = Object.freeze(
  RAW.map(([id, tier, name, definition]) =>
    Object.freeze({ id, app: APP_BY_PREFIX[id[0]], tier, name, definition })
  )
);

export const FEATURE_BY_ID = Object.freeze(Object.fromEntries(FEATURES.map((f) => [f.id, f])));
export const FEATURE_IDS = Object.freeze(FEATURES.map((f) => f.id));

export const featuresOf = (appKey) => FEATURES.filter((f) => f.app === appKey);
export const appOf = (appKey) => APPS.find((a) => a.key === appKey);

export const TIER_LABEL = { essential: "Essential", upgrade: "Upgrade" };
