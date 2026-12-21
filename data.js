/* =====================================================================
   YOUR WORK, TOOLS AND APPS (this is the only file you need to edit)

   HOW TO ADD YOUR WORK
   1. Upload the image to the "images" folder (PNG, JPG, WebP or GIF).
   2. Find the piece in WORK below and set img: "images/your-file.png".
      For a flow or a website, put one image per email or page in steps: [{label, img}, ...].
   3. Optional: brand ("SMM", "FDS", "FDS Wholesale", "Whitchurch", or a list
      like ["SMM", "FDS"] for shared work; FDS Wholesale counts as FDS),
      year (e.g. "2025"), note (one line shown when it's opened) and link (a web address shown after the note).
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
    subs: ["Promotional", "Product launch", "Holidays", "BFCM 2026"] },
  { id: "web",      label: "Website", shape: "web", blurb: "Websites I've built, plus homepage takeovers and landing pages for the big moments of the year.",
    subs: ["Websites I built", "Black Friday", "Christmas", "Landing pages"] },
  { id: "flows",    label: "Flows", shape: "email",
    blurb: "Automated series that bring in orders every day. Open one to see every email in it.",
    subs: ["Welcome series", "Abandoned cart", "Post-purchase", "Win-back"] },
  { id: "popups",   label: "Pop-ups", shape: "popup", blurb: "Sign-up pop-ups and forms that grow the list.", subs: [] },
  { id: "gifs",     label: "GIFs", shape: "gif", blurb: "Animated heroes, countdowns and product spins for email.", subs: [] },
  { id: "banners",  label: "Banners", shape: "banner", blurb: "Homepage slideshows, collection banners and promo strips.", subs: [] },
  { id: "stories",  label: "Stories", shape: "story", blurb: "Instagram stories for launches, flash sales and delivery cut-offs.", subs: [] },
  { id: "products", label: "Product Design", shape: "product", blurb: "Product images, packaging and labels.", subs: [] },
  { id: "logos",    label: "Logos", shape: "product", blurb: "Logos and brand marks for shops, product ranges and campaigns.", subs: [] },
];

const WORK = [
  // ---- Emails
  // ---- Email case studies (shown on case-studies.html)
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2022–26", title: "Four years, £1.3M in orders",
    case: { kick: "Results · Klaviyo", big: "£1.3M+", bigLabel: "placed-order value, Aug 2022 – Jul 2026",
      head: "Four years, 41,500+ orders, one small team.",
      lede: "From August 2022 to July 2026 the shop took more than 41,500 orders. The busiest year was August 2024 to July 2025, with £559K in orders and a £79K month, off the back of a lot more emails, flows, pop-ups and launches.",
      stats: [["£1.3M+", "placed-order value, Aug 2022 – Jul 2026"], ["41,500+", "orders in those four years"], ["£559K", "best year (Aug 2024 – Jul 2025)"], ["£79K", "best month (Feb 2025), 2,079 orders"]],
      chart: { title: "Monthly order value, into the best year", sub: "Aug 2023 – Jul 2025, as tracked in Klaviyo", compact: true, bars: [["Aug 2023", 22.2, "£17.6K", 0], ["Sep 2023", 20.1, "£16.0K", 0], ["Oct 2023", 20.6, "£16.3K", 0], ["Nov 2023", 26.4, "£20.9K", 0], ["Dec 2023", 24.6, "£19.5K", 0], ["Jan 2024", 31.3, "£24.8K", 0], ["Feb 2024", 38.3, "£30.4K", 0], ["Mar 2024", 28.3, "£22.4K", 0], ["Apr 2024", 32.4, "£25.7K", 0], ["May 2024", 23.8, "£18.9K", 0], ["Jun 2024", 22.7, "£17.9K", 0], ["Jul 2024", 20.3, "£16.1K", 0], ["Aug 2024", 15.2, "£12.0K", 1], ["Sep 2024", 73.4, "£58.1K", 1], ["Oct 2024", 69.2, "£54.9K", 1], ["Nov 2024", 55.0, "£43.6K", 1], ["Dec 2024", 59.0, "£46.7K", 1], ["Jan 2025", 93.2, "£73.9K", 1], ["Feb 2025", 100.0, "£79.2K", 1, "£79.2K peak"], ["Mar 2025", 82.5, "£65.4K", 1], ["Apr 2025", 46.5, "£36.8K", 1], ["May 2025", 40.3, "£31.9K", 1], ["Jun 2025", 38.5, "£30.5K", 1], ["Jul 2025", 32.4, "£25.7K", 1]],
        axis: [["Aug 23 – Jul 24", 12], ["Aug 24 – Jul 25", 12]], key: [["Order value per month", 0], ["The best year", 1]] },
      points: [["Plan", "The campaign calendar, from Black Friday to new drops, mapped out weeks ahead."], ["Build", "Emails, Klaviyo flows, pop-ups, discounts and the homepage takeover, all made in-house."], ["Check", "What sold, what didn’t, and what to change for the next send."]],
      fine: "Shopify placed orders as tracked in the brand’s Klaviyo account. The totals cover four years; the chart shows two of them, the best year and the one before it. This is the whole shop, not email alone: the next card shows the share email can claim." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2022–26", title: "How much of the shop is email?",
    case: { kick: "Results · Klaviyo", big: "34%", bigLabel: "of four years’ order value attributed to email",
      head: "Email drove about a third of the shop, every single year.",
      lede: "The £1.3M figure is the whole shop. This is the slice email can claim. From August 2022 to July 2026 Klaviyo attributed £456K in placed-order value to email. The share stayed between 32% and 36% in all four years, and more than half came from automated flows, not one-off campaigns.",
      stats: [["£456K", "attributed to email, from 12,100+ orders"], ["£268K", "from flows, 59% of email revenue"], ["£190K", "from one flow, the welcome series"], ["£188K", "from campaigns, 41% of email revenue"]],
      chart: { title: "Email revenue by flow", sub: "Aug 2022 – Jul 2026, Klaviyo-attributed placed orders", bars: [["Welcome", 190.5, "£190.5K", 1], ["Checkout", 32.9, "£32.9K", 0], ["Post-purchase", 14.8, "£14.8K", 0], ["Six other flows", 30.0, "£30.0K", 0]] },
      points: [["Flows beat campaigns", "About £268K came from nine automated flows and about £188K from campaigns. The flows earn while nobody is sending anything."], ["One flow carries the rest", "The welcome series alone earned £190K, which is why the opener gets so much of my attention."], ["Attribution is not causation", "Klaviyo credits an email when the buyer opened or clicked it first. Someone who clicked may have bought anyway, so I read this as email touched it, and use tests to find what email actually changes."]],
      fine: "Klaviyo placed-order attribution, Aug 2022 – Jul 2026. The cart flow launched in January 2025, so its total is small. Campaign figure is the email total minus flow revenue." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2024–25", title: "The opener earns the welcome flow",
    case: { kick: "Flows · Klaviyo", big: "85%", bigLabel: "of welcome revenue from the opener and its copy",
      head: "The first email does the heavy lifting.",
      lede: "The welcome series ran to up to eleven emails, three days apart, each with a job. But the opener, “The Top Secret Club”, sent the moment someone signed up with their code inside, earned more than everything after it put together. Over four years the series brought in £190K; the breakdown here is its best year, £93K.",
      stats: [["£93K", "welcome flow revenue, Aug 2024 – Jul 2025"], ["52%", "from Email 1 alone (£48.3K)"], ["1,955", "orders from those two emails"], ["38%", "open rate on Email 1"]],
      chart: { title: "Welcome flow revenue by email", sub: "Aug 2024 – Jul 2025, Klaviyo-attributed placed orders", bars: [["Email 1", 48.3, "£48.3K", 1], ["Email 1 copy", 30.8, "£30.8K", 1], ["All other emails", 14.0, "£14.0K", 0]] },
      points: [["Built as onboarding", "A welcome series with a job for every email, from the instant code to the founders’ story."], ["Won back the quiet ones", "Non-openers got the opener again with a fresh subject line, and it opened at 39%."], ["Effort follows the money", "Where the revenue is, that’s where the polish goes. I’m happy to explain how in person."], ["The code that does the work", "The welcome code, WELCOME10, has been used 5,349 times since August 2022, on orders worth £192K in total sales. It’s 10% off, one use per customer."]],
      link: ["See the welcome emails →", "work.html#flows~Welcome%20series"],
      fine: "Flow revenue is Klaviyo-attributed placed orders. “Email 1 copy” is a duplicate of the opener with the same subject line and preview text. Code figures are from the Shopify discount report, all time to date: total sales are whole orders that used the code, not email alone." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2024–25", title: "The closer to the till, the more it’s worth",
    case: { kick: "Flows · Klaviyo", big: "6×", bigLabel: "checkout vs site-visit emails",
      head: "Revenue per recipient climbed with intent.",
      lede: "Same list, same brand, very different value per email. Someone who reached checkout was worth about six times someone who only landed on the site, so the flows closest to the till got my attention first.",
      stats: [["£0.25", "per recipient, abandoned cart"], ["£0.23", "per recipient, abandoned checkout"], ["£0.04", "per recipient, site abandonment"], ["£11.5K", "from 238 checkout orders"]],
      chart: { title: "Revenue per recipient, by flow", sub: "Aug 2024 – Jul 2025, Klaviyo", bars: [["Cart", 0.247, "£0.25", 1], ["Checkout", 0.234, "£0.23", 1], ["Browse", 0.120, "£0.12", 0], ["Winback", 0.120, "£0.12", 0], ["Site visit", 0.041, "£0.04", 0]] },
      points: [["Intent decides the order", "The flows closest to the till get my attention first, because that’s where an email is worth the most."], ["Plain and personal", "A plain-text note from a real person often beats another banner. Ask me how on a call."]],
      fine: "Klaviyo-attributed placed-order revenue. The cart flow launched in January 2025, so its sample is smaller." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2026", title: "New platform, sharper sends",
    case: { kick: "Results · Spoks", big: "36", bigLabel: "campaigns in 9 weeks, on a brand-new platform",
      head: "Switched platforms without dropping the calendar.",
      lede: "In October 2026 the brand’s email moved from Klaviyo to Spoks, and I ran the switch end to end. I kept the calendar going with 36 campaigns in nine weeks, Black Friday weekend included. Then I built an engaged segment and started sending to it, and it opened three times as often and earned three times as much per email.",
      stats: [["36", "campaigns in 9 weeks, on a brand-new platform"], ["3.1×", "revenue per email sent to the engaged segment"], ["2.6×", "orders per email sent to the engaged segment"], ["65%", "open rate on the engaged segment, vs 22% full list"]],
      chart: { title: "Open rate per campaign", sub: "7 Oct – 10 Dec 2026, from Spoks", compact: true, bars: [["7 Oct", 25.7, "19.6% open rate, 96,687 delivered", 0], ["9 Oct", 23.0, "17.6% open rate, 78,389 delivered", 0], ["12 Oct", 30.7, "23.5% open rate, 95,605 delivered", 0], ["14 Oct", 30.7, "23.5% open rate, 94,996 delivered", 0], ["16 Oct", 30.3, "23.2% open rate, 94,475 delivered", 0], ["18 Oct", 29.6, "22.6% open rate, 77,348 delivered", 0], ["20 Oct", 30.1, "23.0% open rate, 93,973 delivered", 0], ["22 Oct", 29.4, "22.5% open rate, 93,577 delivered", 0], ["25 Oct", 29.6, "22.7% open rate, 93,414 delivered", 0], ["27 Oct", 28.7, "22.0% open rate, 76,722 delivered", 0], ["28 Oct", 28.9, "22.1% open rate, 93,143 delivered", 0], ["31 Oct", 28.3, "21.6% open rate, 76,502 delivered", 0], ["1 Nov", 28.5, "21.8% open rate, 76,434 delivered", 0], ["4 Nov", 28.2, "21.5% open rate, 76,374 delivered", 0], ["6 Nov", 28.5, "21.8% open rate, 92,758 delivered", 0], ["9 Nov", 28.5, "21.8% open rate, 76,182 delivered", 0], ["14 Nov", 28.1, "21.5% open rate, 76,064 delivered", 0], ["17 Nov", 27.4, "20.9% open rate, 75,964 delivered", 0], ["19 Nov", 27.0, "20.7% open rate, 75,907 delivered", 0], ["22 Nov", 20.3, "15.5% open rate, 12,849 delivered", 0], ["23 Nov", 28.2, "21.5% open rate, 63,052 delivered", 0], ["24 Nov", 84.4, "64.6% open rate, 23,602 delivered", 1], ["26 Nov", 46.0, "35.2% open rate, 2,509 delivered", 0], ["26 Nov", 26.7, "20.5% open rate, 89,858 delivered", 0], ["27 Nov", 26.8, "20.5% open rate, 92,309 delivered", 0], ["27 Nov", 26.9, "20.6% open rate, 92,189 delivered", 0], ["27 Nov", 27.5, "21.0% open rate, 92,088 delivered", 0], ["28 Nov", 27.0, "20.6% open rate, 92,025 delivered", 0], ["29 Nov", 26.9, "20.6% open rate, 91,901 delivered", 0], ["30 Nov", 26.5, "20.3% open rate, 91,767 delivered", 0], ["30 Nov", 26.4, "20.2% open rate, 91,644 delivered", 0], ["2 Dec", 80.0, "61.2% open rate, 24,038 delivered", 1], ["3 Dec", 80.2, "61.4% open rate, 24,014 delivered", 1], ["6 Dec", 30.5, "23.3% open rate, 85,685 delivered", 0], ["8 Dec", 100.0, "76.5% open rate, 23,882 delivered", 1, "76.5% open"], ["10 Dec", 81.9, "62.7% open rate, 24,294 delivered", 1]],
        axis: [["Oct", 12], ["Nov", 19], ["Dec", 5]], key: [["Full list and other sends", 0], ["Engaged segment", 1]] },
      points: [["Moved the engine", "Welcome, abandoned cart, abandoned checkout and winback rebuilt on Spoks while campaigns kept going out."], ["Then got sharper", "An engaged segment, sent to from late November, lifted open rate, orders and revenue per email."]],
      fine: "Spoks campaign stats. Open rates include Apple Mail privacy opens. Engaged-segment figures are from its first five sends." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2026", title: "Welcome flow live in five days",
    case: { kick: "Flows · Spoks", big: "5 days", bigLabel: "welcome flow, built to live",
      head: "The quiet automations were live before anyone could miss them.",
      lede: "When the brand moved from Klaviyo to Spoks, the risk wasn’t the shiny campaigns, it was the automations that earn while everyone’s asleep. I had the welcome series live in five days, and cart and checkout in under a day each.",
      stats: [["5 days", "welcome flow, built to live"], ["<1 day", "abandoned cart"], ["<1 day", "abandoned checkout"], ["959", "welcome journeys already finished"]],
      points: [["12 Oct", "Welcome series live: the email lands straight away, then a second after three days."], ["26 Oct", "Abandoned cart and abandoned checkout live the morning after I built them."], ["28 Nov", "60-day winback switched on ahead of Black Friday weekend. 298 people are in it now."]],
      fine: "Dates from the Spoks flow log. Spoks reports counts rather than revenue per flow, so there is no £ figure here." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2024–25", title: "Testing at scale, and a tie",
    case: { kick: "Testing · Klaviyo", big: "26", bigLabel: "flow emails split-tested, Nov 2024 – May 2025",
      head: "The biggest test I ran came out a dead heat.",
      lede: "Between November 2024 and May 2025 I ran split tests on 26 flow emails across four rounds. The biggest, on the welcome opener, put about 45,000 people on each side, and neither side won.",
      stats: [["26", "flow emails split-tested"], ["4", "test rounds, Nov 2024 – May 2025"], ["~45K", "recipients per side on the welcome opener"], ["378 vs 385", "orders, A vs B: a tie"]],
      points: [["The big one was a tie", "A opened at 40.2% and B at 40.6%. A drove 378 orders (£14.9K) and B drove 385 (£14.1K). Neither side won, and that’s a result worth knowing."], ["Small flows can’t be called", "Most cart and checkout emails had too few recipients to read, so I let them run before judging."]],
      fine: "Klaviyo flow report. Open rates include Apple Mail privacy opens." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2024–25", title: "Repeat buyers: the steady base",
    case: { kick: "Retention · Shopify", big: "1,993", bigLabel: "returning customers, Aug 2024 – Jul 2025",
      head: "A steady base of repeat buyers, even when new traffic dropped.",
      lede: "New customers come and go with the promo calendar. Repeat buyers are the steadier number, so I track them next to the headline figures. This is Shopify’s returning customer data for August 2024 to July 2025.",
      stats: [["1,993", "returning customers in the year (15.8% of 12,578)"], ["140–331", "returning customers a month, Sep to Jul"], ["1,678 → 527", "new customers a month, Jan to May 2025"], ["£8.7K", "from the retention flows: post-purchase, winback, birthday, sunset"]],
      chart: { title: "Returning customer rate by month", sub: "Aug 2024 – Jul 2025, Shopify", compact: true, bars: [["Aug", 29.58, "29.6%", 0], ["Sep", 10.7, "10.7%", 0], ["Oct", 16.47, "16.5%", 0], ["Nov", 26.26, "26.3%", 0], ["Dec", 16.19, "16.2%", 0], ["Jan", 11.49, "11.5%", 0], ["Feb", 12.85, "12.9%", 0], ["Mar", 17.19, "17.2%", 0], ["Apr", 27.46, "27.5%", 1], ["May", 32.26, "32.3%", 1, "32.3% in May"], ["Jun", 30.99, "31.0%", 1], ["Jul", 28.72, "28.7%", 1]],
        axis: [["Aug 2024 – Mar 2025", 8], ["Apr – Jul 2025", 4]], key: [["Returning customer rate", 0], ["Quiet months: fewer new customers", 1]] },
      points: [["The base held", "From September to July, returning customers ran between 140 and 331 a month, even through the quiet spring when new customers fell by two-thirds."], ["Why the rate jumped", "The rate went from 11% in January to 32% in May mostly because new-customer volume dropped, not because repeat buying doubled. I read the rate next to the counts."], ["Where I’d push next", "Acquisition flows earned far more than retention ones: £93K from the welcome series, £8.7K from post-purchase, winback, birthday and sunset together. Repeat purchase is the gap."]],
      fine: "Shopify returning customer rate: the share of a month’s customers who had ordered before. August 2024 is a short month. Flow revenue is Klaviyo-attributed." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "2026", title: "Black Friday: 4× the daily sales",
    case: { kick: "Results · Shopify", big: "4×", bigLabel: "daily sales in the Black Friday window vs 1–19 November",
      head: "Eleven campaigns, nine days, over £1,000 a day.",
      lede: "The 2026 Black Friday push opened with early access on the night of 24 November and ran through Black Friday weekend and Cyber Monday. Across those nine days the shop took £9.8K in sales and 319 orders, against about £270 a day in early November. This is the whole shop, every channel, not email alone.",
      stats: [["£9.8K", "total sales, whole shop, 24 Nov – 2 Dec"], ["319", "orders in nine days"], ["£1.8K", "best day, Black Friday (27 Nov), 62 orders"], ["11", "campaigns sent in those nine days"]],
      chart: { title: "Daily sales", sub: "1 Nov – 2 Dec 2026, Shopify total sales, whole shop", compact: true, bars: [["1 Nov", 473.67, "£474", 0], ["2 Nov", 334.94, "£335", 0], ["3 Nov", 88.58, "£89", 0], ["4 Nov", 166.77, "£167", 0], ["5 Nov", 262.07, "£262", 0], ["6 Nov", 385.78, "£386", 0], ["7 Nov", 83.96, "£84", 0], ["8 Nov", 175.0, "£175", 0], ["9 Nov", 313.52, "£314", 0], ["10 Nov", 361.33, "£361", 0], ["11 Nov", 179.44, "£179", 0], ["12 Nov", 237.34, "£237", 0], ["13 Nov", 220.38, "£220", 0], ["14 Nov", 367.48, "£367", 0], ["15 Nov", 345.09, "£345", 0], ["16 Nov", 192.36, "£192", 0], ["17 Nov", 295.29, "£295", 0], ["18 Nov", 333.31, "£333", 0], ["19 Nov", 294.01, "£294", 0], ["20 Nov", 399.88, "£400", 0], ["21 Nov", 870.46, "£870", 0], ["22 Nov", 779.01, "£779", 0], ["23 Nov", 601.95, "£602", 0], ["24 Nov", 504.24, "£504", 1], ["25 Nov", 657.52, "£658", 1], ["26 Nov", 918.93, "£919", 1], ["27 Nov", 1823.24, "£1,823", 1, "£1.8K peak"], ["28 Nov", 1751.26, "£1,751", 1], ["29 Nov", 1306.27, "£1,306", 1], ["30 Nov", 1328.71, "£1,329", 1], ["1 Dec", 777.43, "£777", 1], ["2 Dec", 764.28, "£764", 1]],
        axis: [["1 – 23 Nov", 23], ["24 Nov – 2 Dec", 9]], key: [["Daily sales before early access", 0], ["Black Friday window", 1]] },
      points: [["Early access first", "The push opened on the night of 24 November with early access, then ran through Black Friday weekend and Cyber Monday."], ["Engaged segment, big opens", "Sends to the engaged segment opened at 61–65%, against about 21% for the full list."], ["Prep did the heavy lifting", "Discount codes with exclusion rules, new 500g pouch listings and the homepage rollout were all lined up before the first send."]],
      link: ["See the Black Friday 2026 emails →", "work.html#emails~BFCM%202026"],
      fine: "Shopify total sales for the whole shop, all channels, 24 Nov – 2 Dec 2026, against 1 – 19 Nov (about £269 a day). Open rates are from Spoks and include Apple Mail privacy opens. Not email alone." } },
  { cat: "emails", sub: "Case studies", brand: "SMM", year: "Next", title: "What I’m testing next",
    case: { kick: "Roadmap", big: "5", bigLabel: "experiments in the queue",
      head: "The to-do list is the best bit.",
      lede: "Five experiments are designed and ready to run, from keeping unsubscribers to nudging likely buyers. They’re ideas, not results, so I’d rather walk you through them on a call.",
      stats: [],
      points: [["Want the details?", "Get in touch and I’ll bring the list."]],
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
  { cat: "web", sub: "Websites I built", brand: "SMM", year: "2026", title: "Sugar Glass: Sweet Mouthful Mixes theme",
    note: "The theme going live on the shop in January 2027, with frosted glass panels in the logo's colours. Custom Shopify theme, designed and built by me.",
    steps: [
      { label: "Homepage", img: "images/web/websites-i-built/smm/sugar-glass-homepage.png" },
      { label: "Make Your Own builder", img: "images/web/websites-i-built/smm/sugar-glass-builder.png" },
      { label: "Homepage on a phone", img: "images/web/websites-i-built/smm/sugar-glass-phone.png" },
    ] },
  { cat: "web", sub: "Websites I built", brand: "SMM", year: "2026", title: "Sweet Riot: Sweet Mouthful Mixes redesign",
    // Once Sweet Riot is live, add: link: "https://sweetmouthfulmixes.com",
    note: "Custom Shopify theme, designed and built by me.",
    steps: [
      { label: "New homepage", img: "images/web/websites-i-built/smm/sweet-riot-homepage.png" },
      { label: "New Make Your Own builder", img: "images/web/websites-i-built/smm/sweet-riot-builder.png" },
      { label: "New homepage on a phone", img: "images/web/websites-i-built/smm/sweet-riot-phone.png" },
      { label: "Before: the old homepage", img: "images/web/websites-i-built/smm/sweet-riot-before-homepage.png" },
      { label: "Before: the old homepage on a phone", img: "images/web/websites-i-built/smm/sweet-riot-before-phone.png" },
    ] },
  { cat: "web", sub: "Websites I built", brand: "SMM", year: "2026", title: "Candy Stripe: Sweet Mouthful Mixes concept",
    note: "A second design for the same shop, with a striped sweet shop awning. Custom Shopify theme, designed and built by me.",
    steps: [
      { label: "Homepage", img: "images/web/websites-i-built/smm/candy-stripe-homepage.png" },
      { label: "Collection page", img: "images/web/websites-i-built/smm/candy-stripe-collection.png" },
      { label: "Make Your Own builder", img: "images/web/websites-i-built/smm/candy-stripe-builder.png" },
      { label: "Homepage on a phone", img: "images/web/websites-i-built/smm/candy-stripe-phone.png" },
    ] },
  { cat: "web", sub: "Websites I built", brand: "SMM", year: "2026", title: "Open Wide: Sweet Mouthful Mixes concept",
    note: "A third design, built around the mouth in the shop's logo. Custom Shopify theme, designed and built by me.",
    steps: [
      { label: "Homepage", img: "images/web/websites-i-built/smm/open-wide-homepage.png" },
      { label: "Collection page", img: "images/web/websites-i-built/smm/open-wide-collection.png" },
      { label: "Make Your Own builder", img: "images/web/websites-i-built/smm/open-wide-builder.png" },
      { label: "Homepage on a phone", img: "images/web/websites-i-built/smm/open-wide-phone.png" },
    ] },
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

// Best work: what the work page opens on, in this order. "picture path": "one line on what it did".
// For a piece with several pictures, use its first one.
const PICKS = {
  "images/web/websites-i-built/smm/sweet-riot-homepage.png": "A custom Shopify theme I designed and coded, with a Make Your Own sweet builder.",
  "images/emails/black-friday/smm/1-black-friday-non-vip-early.png": "Early access, the start of a Black Friday push that ran at about 4× early November’s daily sales, whole shop.",
  "images/flows/welcome-series/smm/welcome-series-1.png": "The first email new subscribers get. It brought in £48.3K in its best year.",
  "images/web/whitchurch/redesigned-whitchurch-sweets-website.png": "A website redesign for a traditional British sweet shop.",
  "images/emails/promotional/smm/choco-mix.png": "A last-orders push, right before the Christmas delivery cut-off.",
  "images/gifs/smm/best-sellers-email-hero-gif.gif": "An animated header for a best sellers email.",
  "images/logos/smm/1-halloween-logo.png": "The shop’s logo, dressed up for Halloween.",
  "images/products/whitchurch/whitchurch-sweets-2.png": "A product image for the Whitchurch Sweets shop.",
};

const TOOLS = [
  { title: "KERR HQ", tech: "Claude agents · Spoks · Canva", link: "kerr-marketing.html",
    note: "My local AI marketing office that drafts email campaigns. I check everything and schedule every email myself." },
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
// The first twelve show on desktop (the first six on mobile) until "Show all" is tapped, so the core stack goes first.
const APPS = [
  ["Shopify", "shopify.com"], ["Klaviyo", "klaviyo.com"], ["Spoks", "spoks.com"], ["Canva", "canva.com"], ["Photoshop", "adobe.com"], ["GitHub", "github.com"],
  ["EmailOctopus", "emailoctopus.com"], ["Meta Business", "meta.com"], ["TikTok Shop", "tiktok.com"], ["Etsy", "etsy.com"], ["Faire", "faire.com"], ["ShipStation", "shipstation.com"],
  ["Recharge", "rechargepayments.com"], ["Airtable", "airtable.com"], ["Trello", "trello.com"], ["Google Workspace", "workspace.google.com"], ["Microsoft Office", "office.com"], ["Instagram", "instagram.com"],
  ["Facebook", "facebook.com"], ["Python", "python.org"], ["ffmpeg", "ffmpeg.org"], ["Whisper", "openai.com"], ["Claude", "claude.ai"], ["ChatGPT", "chatgpt.com"],
];
const SKILLS = ["Flows & segmentation", "Pop-ups & forms", "A/B testing", "Liquid & theme edits", "HTML & CSS"];

// Kind words: copied word for word from my LinkedIn recommendations.
const LINKEDIN_RECS = "https://www.linkedin.com/in/renznavalkerr/details/recommendations/";
const TESTIMONIALS = [
  { name: "Katrina Haldane", photo: "images/people/katrina.svg", role: "CEO, Sweet Mouthful Mixes & Freeze Dried Sweets", note: "Managed Renz directly · September 2026",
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

// Titles for pictures whose file name says little: "folder/file": "Title". Anything not listed is named after its file.
const TITLES = {
  "gifs/fds/bfcm-2025-fds-early.gif": "Black Friday Early Access, 15% Off",
  "gifs/fds/bfcm-2025-vip.gif": "Black Friday VIP, 25% Off",
  "gifs/fds/bfcm-2025fds.gif": "Black Friday, 25% Off Everything",
  "gifs/fds/bfcm-2025fdscm2.gif": "Black Friday Neon, 25% Off",
  "gifs/fds/bfcm-2025ws.gif": "Black Friday, 15% Off Everything",
  "gifs/fds/bfcm220241.gif": "A Sweet Journey Since 2022",
  "gifs/fds/colorful-sweet-macaroons-offer-facebook-post-2.gif": "Clearance Sale, Up to 50% Off",
  "gifs/fds/fds-email.gif": "Popular Mix",
  "gifs/fds/fds-prices-drop.gif": "Prices Just Dropped",
  "gifs/fds/fds.gif": "Sitewide Sale, 20% Off",
  "gifs/fds/fds2cm.gif": "Mystery Boxes and Mixed Bags, 15% Off",
  "gifs/fds/fdsbankhol.gif": "Bank Holiday, 20% Off",
  "gifs/fds/fdssalespooky.gif": "Halloween, 20% Off",
  "gifs/fds/fdsemailinstagrampost4-5.gif": "New Mixes",
  "gifs/smm/95c4261f-42c0-4569-b07f-68073977e38e.gif": "Build a Mix",
  "gifs/smm/animated.gif": "Blue Candy Salad",
  "gifs/smm/animo-orbit-carousel-720p1.gif": "Sweets Carousel",
  "gifs/smm/beige-and-black-playful-cute-ghost-happy-halloween-day-instagram-post.gif": "Halloween, The End Is Near",
  "gifs/smm/beige-red-gift-box-giveaway-instagram-post.gif": "The Sweetest Gift Around",
  "gifs/smm/best-sellers-email-hero-gif.gif": "Best Sellers",
  "gifs/smm/bf1smm.gif": "Black Friday, 10% Off",
  "gifs/smm/bfcm-2025.gif": "Last Chance, 25% Off",
  "gifs/smm/bfcmemailearly.gif": "Early Access, 10% Off Sitewide",
  "gifs/smm/ezgif-2.gif": "Mix Your Own Platter and Bucket",
  "gifs/smm/smmbfcmemailearly.gif": "Black Friday Early Access",
  "gifs/smm/smmemailnov17.gif": "Sweets of the Week",
  "gifs/smm/smmfdsemails6.gif": "USA Sweets",
  "gifs/smm/smmsweets.gif": "Cyber Monday, 10% Off",
  "products/smm/fdfd-1.png": "Swiftie Mix",
  "products/smm/kpopdhunters.jpg": "K-Pop Demon Hunters Mix",
  "products/smm/mega-sour.png": "Mega Sour Mix",
  "products/smm/rainbow.png": "Rainbow Mix",
  "products/smm/sabrina.png": "Sabrina Carpenter Mix",
  "products/smm/smm-black-friday-deals-2.jpg": "5kg Mystery Mix",
  "products/smm/smm-black-friday-deals-3.jpg": "1kg Mystery Mix",
  "products/smm/smm-black-friday-deals-4.jpg": "500g Mystery Mix",
  "products/smm/smm-black-friday-deals-5.jpg": "1kg + 500g Mystery Mix",
  "products/smm/smm-black-friday-deals-6.jpg": "3 Mixed Bags for £15",
  "products/smm/smm-black-friday-deals-7.jpg": "Freeze Dried Mystery Bundle",
  "products/smm/smm-black-friday-deals.jpg": "500g Clearance Mix",
  "products/smm/smm-limited-edition-buckets-2.png": "Wednesday Mix",
  "products/smm/smm-limited-edition-buckets-3.png": "Grow a Garden Mix",
  "products/smm/smm-mix-your-own.png": "Kat's Fav Mix",
  "products/smm/smm-sweets-2.png": "Chewits Xtreme, Box of 24",
  "products/smm/smm-sweets-2026-10-04t185139-848.png": "450g Sweet Tub",
  "products/smm/smm-sweets-2026-10-04t190455-115.png": "390g Halloween Tub",
  "products/smm/smm-sweets.jpg": "Toxic Waste Nuclear Fusion",
  "products/smm/smm-sweets.png": "Chewits Xtreme",
  "products/smm/smmbluecandysalad3.png": "Blue Candy Salad",
  "products/smm/smmcandysaladgreen.png": "Green Candy Salad",
  "products/smm/smmpinkcandysalad.png": "Pink Candy Salad",
  "products/smm/survival-mix.png": "Minecraft Survival Mix",
  "products/smm/spongebob-mix.png": "SpongeBob Mix",
  "products/whitchurch/whitchurch-sweets-2.jpg": "Apple Pencils",
  "products/whitchurch/whitchurch-sweets-2.png": "Fireball Jawbreaker",
  "products/whitchurch/whitchurch-sweets-3.png": "Pick 'n' Mix Choco Mix",
  "products/whitchurch/whitchurch-sweets.jpg": "Brain Sucker Lollipop",
  "products/whitchurch/whitchurch-sweets.png": "Fruit Pastilles",
  "banners/smm/free-freeze-dried-sweets-offer.png": "Crunch Time Is on Us",
  "banners/smm/free-freeze-dried-sweets-offer-2.png": "Big Crunch, Zero Cost",
  "banners/smm/mix-your-own-1.png": "Mix Your Own Bags & Buckets",
  "banners/smm/platter.jpg": "Sweet Platter",
  "banners/smm/spooky-2026.jpg": "A Little Bit of Spooky",
  "banners/whitchurch/whitchurch-sweets-banner.jpg": "Homepage Banner",
  "popups/smm/1pop-up-form.png": "10% Off Sign-up Pop-up",
  "popups/smm/2pop-up-form-2.png": "Thank-you Pop-up",
  "stories/smm/8-fds-sale-stgory.mp4": "Freeze Dried Sale Story",
  "web/whitchurch/redesigned-whitchurch-sweets-website.png": "Whitchurch Sweets Redesign",
};
