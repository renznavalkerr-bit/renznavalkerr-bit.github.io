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
     Optional sub-folder for the filter, e.g. images/emails/bfcm-2026/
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
    subs: ["Case studies", "Promotional", "Product launch", "Holidays", "BFCM 2026"] },
  { id: "flows",    label: "Flows", shape: "email",
    blurb: "Automated series that bring in orders every day. Open one to see every email in it.",
    subs: ["Welcome series", "Abandoned cart", "Post-purchase", "Win-back"] },
  { id: "popups",   label: "Pop-ups", shape: "popup", blurb: "Sign-up pop-ups and forms that grow the list.", subs: [] },
  { id: "gifs",     label: "GIFs", shape: "gif", blurb: "Animated heroes, countdowns and product spins for email.", subs: [] },
  { id: "web",      label: "Website", shape: "web", blurb: "Homepage takeovers and landing pages for the big moments of the year.",
    subs: ["Black Friday", "Christmas", "Landing pages"] },
  { id: "banners",  label: "Banners", shape: "banner", blurb: "Homepage slideshows, collection banners and promo strips.", subs: [] },
  { id: "stories",  label: "Stories", shape: "story", blurb: "Instagram stories for launches, flash sales and delivery cut-offs.", subs: [] },
  { id: "products", label: "Product Design", shape: "product", blurb: "Product images, packaging and labels.", subs: [] },
  { id: "logos",    label: "Logos", shape: "product", blurb: "Logos and brand marks for shops, product ranges and campaigns.", subs: [] },
];

const WORK = [
  // ---- Emails
  // ---- Email case studies (text cards: opened in the viewer, no image needed)
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2024–25", title: "The opener earns the welcome flow",
    case: { kick: "Flows · Klaviyo", big: "85%", bigLabel: "of welcome revenue from the opener and its copy",
      head: "The first email does the heavy lifting.",
      lede: "The welcome series ran to up to eleven emails, three days apart, each with a job. But the opener, “The Top Secret Club”, sent the moment someone signed up with their code inside, earned more than everything after it put together.",
      stats: [["£93K", "welcome flow revenue, Aug 2024 – Jul 2025"], ["52%", "from Email 1 alone (£48.3K)"], ["1,955", "orders from those two emails"], ["38%", "open rate on Email 1"]],
      chart: { title: "Welcome flow revenue by email", sub: "Aug 2024 – Jul 2025, Klaviyo-attributed placed orders", bars: [["Email 1", 48.3, "£48.3K", 1], ["Email 1 copy", 30.8, "£30.8K", 1], ["All other emails", 14.0, "£14.0K", 0]] },
      points: [["Built as onboarding", "Instant code, then best sellers, the founders’ story, testimonials, us-vs-them, a risk-free and shipping note, a Klarna and ClearPay nudge, and two last-chance emails."], ["Won back the quiet ones", "Non-openers got email one again with a fresh subject line, “Your sweet adventure starts here”, and it opened at 39%."], ["Effort follows the money", "The later emails earned £300 to £3K each, so that’s where I stopped polishing and started pruning."]],
      fine: "Klaviyo-attributed placed-order revenue. “Email 1 copy” is a duplicate of the opener with the same subject line and preview text." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2024–25", title: "The closer to the till, the more it’s worth",
    case: { kick: "Flows · Klaviyo", big: "6×", bigLabel: "checkout vs site-visit emails",
      head: "Revenue per recipient climbed with intent.",
      lede: "Same list, same brand, very different value per email. Someone who reached checkout was worth about six times someone who only landed on the site, so the flows closest to the till got my attention first.",
      stats: [["£0.25", "per recipient, abandoned cart"], ["£0.23", "per recipient, abandoned checkout"], ["£0.04", "per recipient, site abandonment"], ["£11.5K", "from 238 checkout orders"]],
      chart: { title: "Revenue per recipient, by flow", sub: "Aug 2024 – Jul 2025, Klaviyo", bars: [["Cart", 0.247, "£0.25", 1], ["Checkout", 0.234, "£0.23", 1], ["Browse", 0.120, "£0.12", 0], ["Winback", 0.120, "£0.12", 0], ["Site visit", 0.041, "£0.04", 0]] },
      points: [["3 to 8 emails per flow", "Cart and checkout sequences run three to eight emails, so the closest-to-purchase flows get the most attention."], ["Gentle vs urgent", "My subject-line tests pit “We’re holding it for you” against “We won’t hold it forever”, and let the numbers pick."], ["Founder voice, plain text", "A plain-text note from the founder or community manager offering help, rather than another banner."]],
      fine: "Klaviyo-attributed placed-order revenue. The cart flow launched in January 2025, so its sample is smaller." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2026", title: "Welcome flow live in five days",
    case: { kick: "Flows · Spoks", big: "5 days", bigLabel: "welcome flow, built to live",
      head: "The quiet automations were live before anyone could miss them.",
      lede: "When the brand moved from Klaviyo to Spoks, the risk wasn’t the shiny campaigns, it was the automations that earn while everyone’s asleep. I had the welcome series live in five days, and cart and checkout in under a day each.",
      stats: [["5 days", "welcome flow, built to live"], ["<1 day", "abandoned cart"], ["<1 day", "abandoned checkout"], ["959", "welcome journeys already finished"]],
      points: [["12 Oct", "Welcome series live: the email lands straight away, then a second after three days."], ["26 Oct", "Abandoned cart and abandoned checkout live the morning after I built them."], ["28 Nov", "60-day winback switched on ahead of Black Friday weekend. 298 people are in it now."]],
      fine: "Dates from the Spoks flow log. Spoks reports counts rather than revenue per flow, so there is no £ figure here." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "", title: "Pop-up first: how I decide what to test",
    case: { kick: "Method · A/B testing", big: "1", bigLabel: "variable at a time",
      head: "Fix the top of the funnel before anything else.",
      lede: "Everything downstream depends on sign-ups, so the pop-up gets tested first. I wrote my own A/B testing playbook after Chase Diamond’s email marketing course, and I keep every result in a tracker so the next test starts from evidence.",
      stats: [["4", "pop-up designs, same trigger"], ["1", "variable per test"], ["6–12s", "trigger delay"], ["60–80%", "of the screen"]],
      points: [["Pop-up first", "Two one-page designs and two two-step designs that ask “Want a discount?” before the email box. Check back after a week."], ["Code on the pop-up", "Give the code on screen, not only in the email, so people stay on the site. “No thanks” instead of an X."], ["Opens before clicks", "Send time, then subject line, then preview text, then content. Nobody clicks an email they never open."], ["Flows need weeks", "A flow that’s sent to 50 people tells you nothing, so give it time before calling a winner."], ["Log everything", "Flow, email, variable, dates, then open rate, click rate and order value, so next year’s subject lines come from evidence."]],
      fine: "Method write-up from my A/B testing SOP." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2024–25", title: "Marking my own homework",
    case: { kick: "Method · Account audit", big: "8 of 9", bigLabel: "flows pass my own audit",
      head: "I audit my own account with the same sheet I’d use on anyone’s.",
      lede: "My Klaviyo audit sheet says a flow should open above 20%, click above 1% and keep spam complaints under 0.05%. I ran every SMM flow through it.",
      stats: [["8 of 9", "flows clear the benchmarks"], ["29–49%", "open rates, passing flows"], ["1.4–2.2%", "click rates, passing flows"], ["0.01%", "spam complaints, welcome flow"]],
      chart: { title: "Open rate by flow", sub: "Aug 2024 – Jul 2025, Klaviyo. My benchmark: 20%", bars: [["Post-purchase", 49.3, "49%", 0], ["Birthday", 44.8, "45%", 0], ["Browse", 36.0, "36%", 0], ["Site visit", 34.4, "34%", 0], ["Cart", 33.1, "33%", 0], ["Welcome", 32.9, "33%", 0], ["Winback", 32.9, "33%", 0], ["Checkout", 29.2, "29%", 0], ["Sunset", 4.4, "4%", 1]] },
      points: [["The one miss", "The sunset flow opened at 4.4%, which is by design. It only emails people who haven’t opened in 120 days."], ["Beyond flows", "The audit also covers forms, campaign cadence, segmentation, design refreshes and copy."]],
      fine: "Open rates include Apple Mail privacy opens, so I lean on clicks and revenue." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "", title: "Subject lines are headlines",
    case: { kick: "Method · Copy", big: "2–5", bigLabel: "words in a subject line",
      head: "Subject line is the headline. Preview text is the subheadline.",
      lede: "Two jobs, one goal: get the open. The subject builds curiosity, the preview adds to it without repeating it, and the best ones leave a little unsaid.",
      stats: [["2–5", "words in a subject"], ["1–2", "emoji, tested"], ["38%", "open on “The Top Secret Club”"], ["39%", "open on the non-opener resend"]],
      points: [["The Top Secret Club", "Preview: “you’ve made it inside”. A name and a wink, nothing more."], ["600+ sweets to choose from!", "Preview: “Biggest selection, freshest sweets, and top hygiene”."], ["Risk-Free Sweets? Yep, We’ve Got You Covered! 🍬", "Preview: “Sweet deals, fast shipping, zero stress”."], ["Resends get a new subject", "A non-opener resend with the same subject line tells you nothing, so it always changes."], ["Flash sales leave out recent buyers", "No one wants a discount email the week after they paid full price."]],
      fine: "Examples are real subject lines and preview text from the SMM flows." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "", title: "Pocket tips from my sending playbook",
    case: { kick: "Tips · Free sample", big: "10%", bigLabel: "the welcome flow order rate I aim for, minimum",
      head: "A few things I’d tell any inbox, for free.",
      lede: "These come from the sending playbook I wrote after Chase Diamond’s course and have been using on real stores since. The full edition is available on request, ideally over a job offer.",
      stats: [],
      points: [["Pop-ups: show the code", "Put the code on the pop-up itself, make it take up about three-quarters of the screen, and swap the X for a “No thanks”. Hard to miss, hard to resent."], ["Subject = headline", "Two to five words, a bit of curiosity, maybe an emoji. Preview text is the subheadline: a hint, not the whole story."], ["Don’t be pushy", "Education first, selling second. Anyone who hasn’t opened the first five welcome emails gets removed, and so does anyone who buys."], ["Check-out sign-up", "A pre-ticked tick-box at checkout is the lowest-hanging fruit in email. It takes minutes to set up."], ["Site-visit emails", "Don’t sell the sale, sell the click. Show categories and get them to look at one product."], ["Resends", "Non-openers get another go with a different subject line, otherwise the open rate lies to you."]],
      fine: "From my own sending-emails documentation. Not every tip suits every store, so I test before I trust." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2026", title: "Keeping the list healthy",
    case: { kick: "Segments · Spoks", big: "3.1×", bigLabel: "revenue per email, engaged segment",
      head: "Send to the people who actually read it.",
      lede: "The list is large, but not everyone on it is listening. I split it by behaviour, built a definition of “unengaged”, and started sending to an engaged segment on Spoks. It opened at 65% against 22% on the full list.",
      stats: [["3.1×", "revenue per email, engaged segment"], ["2.6×", "orders per email"], ["65%", "open rate vs 22% full list"], ["120 days", "without an open triggers sunset"]],
      points: [["The segments", "Engaged, VIP, purchasers and non-purchasers, each with their own kind of content."], ["The unengaged definition", "No opens or clicks in 90 days, ten emails received, and nothing on site or ordered in 45 days."], ["The clean-up", "Export bounced, spam-marked and unengaged profiles, merge them and suppress them in one go, so deliverability stays healthy."]],
      fine: "Open rates include Apple Mail privacy opens." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "Next", title: "What I’m testing next",
    case: { kick: "Roadmap", big: "5", bigLabel: "experiments in the queue",
      head: "The to-do list is the best bit.",
      lede: "A short list of things I’ve designed and want to run next. They’re ideas, not results.",
      stats: [],
      points: [["Snooze my emails", "Two-week and four-week snooze buttons on campaigns, so people pause instead of unsubscribe."], ["A goodbye discount", "A unique 15–20% code on the unsubscribe confirmation page."], ["“Likely to buy soon” pop-up", "Only for people whose expected next order is within 14 days."], ["Instant cross-sell", "A “hey, wait” flow after an order, with a countdown timer."], ["Click-to-tag preferences", "Let people tell us what they want with a click, then email accordingly."]],
      fine: "" } },
  { cat: "emails", sub: "BFCM 2026", title: "Black Friday early access", img: "", brand: "", year: "", note: "" },
  { cat: "emails", sub: "BFCM 2026", title: "Black Friday: final hours", img: "", brand: "", year: "", note: "" },
  { cat: "emails", sub: "BFCM 2026", title: "Cyber Monday last chance", img: "", brand: "", year: "", note: "" },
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
