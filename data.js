/* =====================================================================
   YOUR WORK, TOOLS AND APPS (this is the only file you need to edit)

   HOW TO ADD YOUR WORK
   1. Upload the image to the "images" folder (PNG, JPG, WebP or GIF).
   2. Find the piece in WORK below and set img: "images/your-file.png".
      For a flow, put one image per email in steps: [{label, img}, ...].
   3. Optional: brand ("SMM", "FDS", "FDS Wholesale", "Whitchurch", or a list
      like ["SMM", "FDS"] for shared work; FDS Wholesale counts as FDS),
      year (e.g. "2025") and note (one line shown when it's opened).
   A piece with no img shows a "Coming soon" placeholder, so fill them in any order.
   Copy a line to add more pieces; delete a line to remove one.

   EASIER: AUTO-ADD (works on the live GitHub Pages site)
   - Any .gif you upload (anywhere in the repo) shows up in GIFs by itself.
   - Upload into a category folder and it lands in that category:
       images/emails/  images/flows/  images/popups/  images/gifs/  images/web/
       images/banners/  images/stories/  images/products/  images/logos/
     Optional sub-folder for the filter, e.g. images/emails/black-friday/
   - The file name becomes the title: "bf-early-access.png" -> "Bf early access".
   - Brand: put smm, fds or whitchurch in the file or folder name
       (e.g. "smm-bf-countdown.gif" or images/gifs/whitchurch/xmas.gif).
   - Once a category has real work, its grey placeholders are hidden.
   ===================================================================== */
const EMAIL = "renatonavalkerr@gmail.com";

const BRANDS = { "SMM": "Sweet Mouthful Mixes", "FDS": "Freeze Dried Sweets", "FDS Wholesale": "FDS Wholesale", "Whitchurch": "Whitchurch Sweets" };

const CATEGORIES = [
  { id: "emails",   label: "Emails", shape: "email",
    blurb: "The weekly calendar (Sweets of the Week on Monday, new sweets on Thursday, a Sunday promo) plus the big seasonal pushes.",
    subs: ["Promotional", "Product launch", "Holidays", "Black Friday", "Cyber Monday"] },
  { id: "flows",    label: "Flows", shape: "email",
    blurb: "Automated series that bring in orders every day. Open one to see every email in it.",
    subs: ["Welcome series", "Abandoned cart", "Post-purchase", "Win-back"] },
  { id: "popups",   label: "Pop-ups", shape: "popup", blurb: "Sign-up pop-ups and forms that grow the list.", subs: [] },
  { id: "gifs",     label: "GIFs", shape: "gif", blurb: "Animated heroes, countdowns and product spins for email.", subs: [] },
  { id: "web",      label: "Website", shape: "web", blurb: "Homepage takeovers and landing pages for the big moments of the year.",
    subs: ["Black Friday", "Christmas", "Landing pages"] },
  { id: "banners",  label: "Banners", shape: "banner", blurb: "Homepage slideshows, collection banners and promo strips.", subs: [] },
  { id: "stories",  label: "Stories", shape: "story", blurb: "Instagram stories for launches, flash sales and delivery cut-offs.", subs: [] },
  { id: "products", label: "Product design", shape: "product", blurb: "Product images, packaging and labels.", subs: [] },
  { id: "logos",    label: "Logos", shape: "product", blurb: "Logos and brand marks for shops, product ranges and campaigns.", subs: [] },
];

const WORK = [
  // ---- Emails
  { cat: "emails", sub: "Black Friday", title: "Black Friday early access", img: "", brand: "", year: "", note: "" },
  { cat: "emails", sub: "Black Friday", title: "Black Friday: final hours", img: "", brand: "", year: "", note: "" },
  { cat: "emails", sub: "Cyber Monday", title: "Cyber Monday last chance", img: "", brand: "", year: "", note: "" },
  { cat: "emails", sub: "Holidays", title: "Christmas gift guide", img: "", brand: "", year: "", note: "" },
  { cat: "emails", sub: "Holidays", title: "Christmas delivery cut-off", img: "", brand: "", year: "", note: "" },
  { cat: "emails", sub: "Holidays", title: "Halloween pick 'n' mix", img: "", brand: "", year: "", note: "" },
  { cat: "emails", sub: "Promotional", title: "Sunday flash sale", img: "", brand: "", year: "", note: "" },
  { cat: "emails", sub: "Product launch", title: "New sweets Thursday", img: "", brand: "", year: "", note: "" },
  { cat: "emails", sub: "Product launch", title: "Sweets of the Week", img: "", brand: "", year: "", note: "" },
  // ---- Flows (one image per email in steps)
  { cat: "flows", sub: "Welcome series", title: "Welcome series", brand: "", year: "", note: "",
    steps: [{ label: "Welcome + discount", img: "" }, { label: "Bestsellers", img: "" }, { label: "Build your mix", img: "" }] },
  { cat: "flows", sub: "Abandoned cart", title: "Abandoned cart", brand: "", year: "", note: "",
    steps: [{ label: "Still thinking?", img: "" }, { label: "Last call", img: "" }] },
  { cat: "flows", sub: "Post-purchase", title: "Post-purchase thank you", brand: "", year: "", note: "",
    steps: [{ label: "Thank you", img: "" }, { label: "Review request", img: "" }] },
  { cat: "flows", sub: "Win-back", title: "Win-back", brand: "", year: "", note: "",
    steps: [{ label: "We miss you", img: "" }] },
  // ---- Pop-ups
  { cat: "popups", title: "Welcome discount pop-up", img: "", brand: "", year: "", note: "" },
  { cat: "popups", title: "Black Friday early-access sign-up", img: "", brand: "", year: "", note: "" },
  { cat: "popups", title: "Exit-intent offer", img: "", brand: "", year: "", note: "" },
  // ---- GIFs
  { cat: "gifs", title: "Animated email hero", img: "", brand: "", year: "", note: "" },
  { cat: "gifs", title: "Sale countdown", img: "", brand: "", year: "", note: "" },
  // ---- Website
  { cat: "web", sub: "Black Friday", title: "Black Friday homepage takeover", img: "", brand: "", year: "", note: "" },
  { cat: "web", sub: "Christmas", title: "Christmas homepage", img: "", brand: "", year: "", note: "" },
  { cat: "web", sub: "Landing pages", title: "Campaign landing page", img: "", brand: "", year: "", note: "" },
  // ---- Banners
  { cat: "banners", title: "Homepage slideshow", img: "", brand: "", year: "", note: "" },
  { cat: "banners", title: "Collection banners", img: "", brand: "", year: "", note: "" },
  { cat: "banners", title: "Wholesale banners", img: "", brand: "", year: "", note: "" },
  // ---- Stories
  { cat: "stories", title: "Flash sale story", img: "", brand: "", year: "", note: "" },
  { cat: "stories", title: "New sweets story", img: "", brand: "", year: "", note: "" },
  { cat: "stories", title: "Christmas cut-off story", img: "", brand: "", year: "", note: "" },
  { cat: "stories", title: "Black Friday story", img: "", brand: "", year: "", note: "" },
  // ---- Product design
  { cat: "products", title: "Product images with dietary badges", img: "", brand: "", year: "", note: "" },
  { cat: "products", title: "Pick 'n' mix bag design", img: "", brand: "", year: "", note: "" },
  { cat: "products", title: "Wholesale back-of-bag label", img: "", brand: "", year: "", note: "" },
  // ---- Logos
  { cat: "logos", title: "Brand logo", img: "", brand: "", year: "", note: "" },
  { cat: "logos", title: "Product range mark", img: "", brand: "", year: "", note: "" },
];

const TOOLS = [
  { title: "Stockroom", tech: "Python · Shopify Admin API", link: "https://github.com/renznavalkerr-bit/stockroom",
    note: "Turns the warehouse's sold-out and back-in-stock list into Shopify updates, with a preview and one-click undo." },
  { title: "Stamp", tech: "JavaScript · Canvas", link: "https://github.com/renznavalkerr-bit/stamp",
    note: "Batch-adds the watermark and dietary badges to product photos, ready for Shopify." },
  { title: "Labelmaker", tech: "Python · PDF", link: "https://github.com/renznavalkerr-bit/labelmaker",
    note: "Print-ready label sheets with barcodes, nutrition tables and bold allergens for wholesale bags." },
  { title: "Mixreel", tech: "Python · ffmpeg · Whisper", link: "https://github.com/renznavalkerr-bit/mixreel",
    note: "A local video editor for promo reels: trim, join, captions, auto subtitles and music." },
];

// Apps I use: the icon is each app's own site icon, looked up from its domain.
const APPS = [
  ["Shopify", "shopify.com"], ["Klaviyo", "klaviyo.com"], ["Spoks", "spoks.com"], ["EmailOctopus", "emailoctopus.com"],
  ["Canva", "canva.com"], ["Photoshop", "adobe.com"], ["Meta Business", "meta.com"], ["TikTok Shop", "tiktok.com"],
  ["Etsy", "etsy.com"], ["Faire", "faire.com"], ["Recharge", "rechargepayments.com"], ["ShipStation", "shipstation.com"],
  ["Airtable", "airtable.com"], ["Trello", "trello.com"], ["Google Workspace", "workspace.google.com"], ["Python", "python.org"],
  ["Claude", "claude.ai"], ["ChatGPT", "chatgpt.com"],
];
const SKILLS = ["Flows & segmentation", "Pop-ups & forms", "A/B testing", "Liquid & theme edits", "HTML & CSS"];

// Kind words: copied word for word from my LinkedIn recommendations.
const LINKEDIN_RECS = "https://www.linkedin.com/in/renznavalkerr/details/recommendations/";
const TESTIMONIALS = [
  { name: "Katrina Haldane", photo: "images/people/katrina.svg", role: "Former CEO, Sweet Mouthful Mixes & Freeze Dried Sweets", note: "Managed Renz directly · September 2026",
    quote: [
      "I had the pleasure of working with Renz across both Sweet Mouthful Mixes and Freeze Dried Sweets, and I genuinely cannot recommend him highly enough.",
      "He was an absolutely invaluable part of the businesses and someone we could always rely on. Deadlines were consistently met, tasks were completed to a high standard, and he was the kind of person who would often identify important work that needed doing and take care of it before we even had to ask.",
      "Renz supported us across ecommerce operations, Klaviyo, Shopify, customer service, product management, fulfilment workflows and a wide range of day-to-day operational tasks. He was dependable, proactive, organised and incredibly easy to work with.",
      "As the businesses grew, his support became a huge part of our operation, and I genuinely do not think we would have reached the level we did without his contribution.",
      "Anyone looking for someone who can be trusted to take ownership, meet deadlines and genuinely care about the work they are doing would be very lucky to have him on their team.",
      "I would happily work with Renz again in the future and would recommend him without hesitation.",
    ] },
  { name: "Oliwia Andrzejewska", photo: "images/people/oliwia.svg", role: "Brand Growth Strategist & Content Director", note: "Worked with Renz at Sweet Mouthful Mixes & Freeze Dried Sweets · September 2026",
    quote: [
      "I worked with Renz across Sweet Mouthful Mixes and Freeze Dried Sweets and always found him really reliable, thoughtful and easy to work with. He has a strong understanding of ecommerce and email marketing, brings good judgement to campaigns and works well across different areas of the business. He’s someone who adds real value to a team and would be a great asset in any ecommerce or marketing role.",
    ] },
];
