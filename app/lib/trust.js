/* ============================================================
   Trust and conversion copy
   ------------------------------------------------------------
   Single source for the home page trust sections, the hero, the
   /how-it-works page and the /why-quick-clean page.

   Plain text rules apply to every string here (see
   scripts/check-trust-copy.mjs): short sentences, no dashes,
   slashes, ampersands, semicolons, brackets or emoji. No numbers
   that are not real: no ratings, review counts or made up stats.
   Prices are never written here. They come from pricing.js.

   `icon` is a key into TRUST_ICONS in components/icons.js.
   ============================================================ */

export const HOW_IT_WORKS_PATH = '/how-it-works';
export const WHY_PATH = '/why-quick-clean';

/* ---------------- Hero ---------------- */

export const hero = {
  sub: `Flat rate home and holiday home cleaning with photo verified checklists, fast turnarounds and our own in house team. Every clean is inspected before you or your guests walk in.`,
  primaryCta: 'Get a Free Quote',
  whatsappCta: 'WhatsApp Us',
  pills: ['Photo Verified', 'Same Day Slots', 'Flat Rate Pricing', 'In House Trained Staff', 'No Subcontractors'],
};

/* ---------------- Who we serve ---------------- */

export const whoWeServe = {
  heading: 'Made for every kind of Dubai home',
  cards: [
    {
      icon: 'home',
      title: 'Homeowners and Tenants',
      body: `Weekly, fortnightly or one off cleans at a fixed price. Same cleaner where possible, so your home is done the way you like it.`,
      href: '/services/residential-cleaning',
      linkLabel: 'Residential cleaning',
    },
    {
      icon: 'key',
      title: 'Airbnb and Holiday Home Hosts',
      body: `Tight checkout to check in windows are our normal day. Linen change, restocking and a photo report before your next guest arrives.`,
      href: '/guides/holiday-home-turnover-cleaning-dubai',
      linkLabel: 'Holiday home turnover guide',
    },
    {
      icon: 'briefcase',
      title: 'Property Managers',
      body: `Five units or fifty, the same checklist and the same standard on every property. One contact, one invoice, one report per clean.`,
      href: '/services/move-in-move-out-cleaning',
      linkLabel: 'Move in and move out cleaning',
    },
    {
      icon: 'building',
      title: 'Offices and Clinics',
      body: `After hours cleaning on a schedule that does not interrupt your team. Monthly deep clean add ons available.`,
      href: '/services/office-commercial-cleaning',
      linkLabel: 'Office and commercial cleaning',
    },
  ],
};

/* ---------------- How we work ---------------- */

export const howWeWork = {
  heading: 'Why customers trust Quick Clean',
  linkLabel: 'See how it works',
  steps: [
    {
      icon: 'checklist',
      title: 'Checklist Driven Cleaning',
      body: `Every visit follows a room by room checklist built for your property. Same result every time, not whatever the cleaner remembers.`,
      long: [
        `Before the first visit we write a checklist for your property. It goes room by room and lists what has to be done in each one, from the kitchen counters and the hob to the shower glass and the floor under the beds. If you have special requests, such as a surface that needs a gentle product or a room to leave alone, they go on the list too.`,
        `The cleaner works through that list on every visit and ticks each item off. It does not matter who comes or how busy the day is. The same things get done in the same order. That is how a home ends up looking the same after the tenth clean as it did after the first. If your needs change, tell us and we update the checklist before the next visit.`,
      ],
    },
    {
      icon: 'camera',
      title: 'Photo Proof of Every Clean',
      body: `Timestamped photos of each room are sent to you on WhatsApp when the job is done. You see the result before anyone else does.`,
      long: [
        `When the clean is finished, the cleaner takes photos of each room. The kitchen, the bathrooms, the bedrooms, the living area and the balcony are all covered. Every photo carries the time it was taken, so you can see that it shows today's work.`,
        `We send the photos to you on WhatsApp as soon as the job is done. You do not have to be home, and you do not have to wait until the evening to find out how it went. If you are a host, you see the apartment before your guest does. If you manage a property for someone else, you have something to show the owner.`,
        `The photos also help if a question comes up later. You have a dated record of how the home looked when we left, room by room.`,
      ],
    },
    {
      icon: 'inspect',
      title: 'Inspected Before Handover',
      body: `A supervisor checks the work against the checklist before we mark the clean complete. Anything missed is fixed on the spot.`,
      long: [
        `A clean is not finished when the cleaner says so. It is finished when a supervisor has checked it. The supervisor goes through the work against the same checklist the cleaner used and looks at the places that are easy to miss, such as taps, mirrors, the edges of the floor and the inside of the microwave.`,
        `If something has been missed, it is fixed there and then, before anyone tells you the job is done. You should not be the person who finds a problem. That is our job.`,
        `This matters most when nobody is home to look. A guest who is arriving in an hour, or an owner who lives in another country, has to trust that the clean was done properly. The inspection is what makes that trust reasonable. Only after it is passed do we mark the clean complete and send your photos.`,
      ],
    },
    {
      icon: 'report',
      title: 'Shareable Cleaning Reports',
      body: `A simple report per visit that you can forward to a landlord, an owner or a guest. Full transparency, no guesswork.`,
      long: [
        `After each visit you get a short report. It says which property was cleaned, on what date and at what time, what was on the checklist and that it was completed. The photos go with it. If we found anything you should know about, such as a broken item or something a guest left behind, that is in the report too.`,
        `The report is written so that you can pass it on. Forward it to your landlord when you move out. Send it to the owner of a unit you manage. Share it with a guest who asks whether the apartment was cleaned before they arrived.`,
        `Nobody has to take your word for it, and you do not have to take ours. Over time the reports also give you a record of every clean a property has had, which is useful when you manage more than one home.`,
      ],
    },
    {
      icon: 'clock',
      title: 'Flexible Turnaround Times',
      body: `Two hour windows between guests, late evenings, early mornings. Tell us the slot and we build the schedule around it.`,
      long: [
        `Homes do not all run on office hours, so we do not either. A holiday home may have only a short gap between one guest leaving and the next arriving. A family may want the clean done while the children are at school. An office or a clinic needs it done after the last person has gone home.`,
        `Tell us the slot you need and we plan the visit around it. For a tight turnover we send enough cleaners to finish inside the window. For a late evening or an early morning we confirm the time with you first so that access is arranged.`,
        `Same day slots are often available, and it always helps to give us as much notice as you can. If your plans change, let us know and we will move the visit. We would much sooner reschedule than arrive at the wrong time.`,
      ],
    },
  ],
};

/* ---------------- What sets us apart ---------------- */

export const whySetsApart = {
  heading: 'What sets us apart',
  linkLabel: 'Why Quick Clean',
  features: [
    {
      icon: 'staff',
      title: 'In House Trained Staff',
      body: `Our cleaners are employed and trained by us. We do not outsource or subcontract.`,
      long: [
        `The person who cleans your home works for Quick Clean. We hire our cleaners, we train them and we are responsible for their work. We do not pass your booking to another company, and we do not use subcontractors.`,
        `That matters for two reasons. The first is quality. A cleaner we have trained knows our checklist, our products and the standard we expect, so you get the same result on every visit. The second is trust. You are letting someone into your home, often when you are not there. You should know who that person works for and who to call if something is not right.`,
        `When you call us about a clean, you are talking to the company that did it. There is nobody else to blame and nobody else to chase.`,
      ],
    },
    {
      icon: 'map',
      title: 'Dubai Based Teams',
      body: `Local teams who know the buildings, the access rules and the traffic.`,
      long: [
        `Our teams live and work in Dubai, and they know how the city runs. They know which towers want a visitor pass arranged in advance and which have a service lift that must be used. They know which villa communities check every visitor at the gate, and where parking is easy and where it is not.`,
        `This saves time on the day. A cleaner who is held at reception for half an hour is a cleaner who starts late and has to rush. When you book, we ask for the building name and any access rules, and we sort them out before we arrive.`,
        `Local knowledge also helps with timing. We plan around the traffic and group visits by area, so the arrival time we give you is one we can keep.`,
      ],
    },
    {
      icon: 'found',
      title: 'Lost and Found Photos',
      body: `Anything a guest leaves behind is photographed and reported to you the same day.`,
      long: [
        `Guests leave things behind all the time. A phone charger in the socket, a watch on the bedside table, a passport in a drawer, a child's toy under the bed. If nobody notices until the next guest has checked in, it becomes a problem for you.`,
        `When our cleaners find something that does not belong to the property, they take a photo of it where it was found and report it to you the same day. They then put it where you have asked us to keep such items.`,
        `You can tell the guest straight away and arrange how to return it. It is a small thing, but hosts tell us it is one of the things guests remember. It also protects you, because there is a clear record of what was found, where and when.`,
      ],
    },
    {
      icon: 'damage',
      title: 'Damage Reports',
      body: `If we find damage we document it with photos so you have evidence for a claim.`,
      long: [
        `Sometimes a cleaner walks into a home and finds something broken. It may be a cracked glass, a stain on the sofa, a burn on the worktop or a mark on the wall that was not there before. If it is not recorded at once, it is very hard to show later when it happened.`,
        `When we find damage, we photograph it before we touch anything and we tell you the same day. The photos carry the time they were taken, so they show the state of the home at the moment the last guest or tenant had left.`,
        `That gives you evidence you can use. Hosts can raise a claim with the booking platform in time. Landlords and property managers have a record to support a deduction from a deposit. You decide what to do with it. Our part is to make sure you know.`,
      ],
    },
    {
      icon: 'wishlist',
      title: 'Custom Wishlist',
      body: `Welcome notes, amenity placement, pillow treats, lighting and AC set the way you want. Tell us once and we repeat it every visit.`,
      long: [
        `Every home has its own way of being ready. A host may want the lamps on, the air conditioning set to a comfortable temperature and a welcome note on the table. A family may want the beds made a certain way and the shoes lined up by the door.`,
        `We call this your wishlist. You tell us once how you want the home left, and we add it to the checklist for your property. From then on it is done on every visit without you having to ask again.`,
        `For holiday homes this is what turns a clean apartment into one that feels looked after. The guest walks in and the place is cool, lit and set up for them. For your own home it means coming back to things the way you like them.`,
      ],
      examples: [
        `A welcome note placed on the table or the bed`,
        `Guest amenities set out in the bathroom and the kitchen`,
        `Pillow treats on each bed`,
        `Lamps and lights left on for an evening arrival`,
        `Air conditioning set to the temperature you choose`,
        `Towels folded and placed the way you like`,
        `Curtains and blinds opened or closed`,
        `The television and the remote controls checked and left ready`,
      ],
    },
    {
      icon: 'price',
      title: 'Fixed Price, No Surprises',
      body: `The price you are quoted is the price you pay, even if the job takes longer.`,
      long: [
        `We price by the home, not by the hour. Tell us the type and size of the property and the kind of clean you want, and we give you one price. That is the amount you pay.`,
        `If the job takes longer than we planned, that is our problem and not yours. The cleaner stays until the checklist is done. You are not asked for more money at the door, and nothing is added afterwards for time.`,
        `This makes it easy to plan. A host knows the cost of every turnover before taking a booking. A property manager can budget for a whole building. A family knows what a weekly clean will cost for the year.`,
        `Our price list is published on this site for every home size, from a studio to a six bedroom villa, so you can check it before you call.`,
      ],
    },
  ],
};

/* ---------------- /how-it-works page ---------------- */

export const howItWorksPage = {
  title: 'How Quick Clean Works',
  metaTitle: 'How Our Cleaning Service Works',
  metaDescription: `How a Quick Clean visit works in Dubai. A checklist for your property, photos of every room, a supervisor check and a report you can share.`,
  lead: `Five things happen on every Quick Clean visit. They are the reason our customers can book a clean, leave the house and know it will be done properly.`,
  onTheDay: {
    heading: 'What to expect on the day',
    intro: `Here is how a normal visit goes from start to finish.`,
    items: [
      `We confirm your arrival time and the access details before the visit.`,
      `The cleaner arrives in the agreed window with the checklist for your property.`,
      `The clean is done room by room, and each item is ticked off as it is finished.`,
      `A supervisor checks the work and anything missed is fixed on the spot.`,
      `Photos of each room are taken and sent to you on WhatsApp.`,
      `You receive a short report, with a note of anything found or damaged.`,
      `If you are not happy with any area, tell us within 24 hours and we clean it again free.`,
    ],
  },
  faqs: [
    {
      q: `Do I need to be home during the clean?`,
      a: `No. Most customers give us access instructions and go about their day. The photos and the report show you the result as soon as the clean is finished.`,
    },
    {
      q: `How do I receive the photos?`,
      a: `We send them to you on WhatsApp when the job is done. Each photo carries the time it was taken. Tell us if you would like them sent to someone else as well, such as an owner or a co host.`,
    },
    {
      q: `What does the checklist cover?`,
      a: `It covers every room in your property and the tasks to be done in each one. It also includes your own requests, such as surfaces that need special care or the way you want the home left.`,
    },
    {
      q: `Who inspects the clean?`,
      a: `A supervisor checks the work against the checklist before the clean is marked complete. If anything has been missed, it is fixed before you are told the job is done.`,
    },
    {
      q: `Can I share the cleaning report with my landlord or my guests?`,
      a: `Yes. The report is written to be passed on. You can forward it to a landlord, a property owner or a guest as proof that the clean was done.`,
    },
    {
      q: `How short a turnaround can you handle between guests?`,
      a: `Tell us the checkout and check in times when you book. For a short gap we send enough cleaners to finish inside the window, and we confirm that we can do it before you rely on it.`,
    },
  ],
};

/* ---------------- /why-quick-clean page ---------------- */

export const whyPage = {
  title: 'Why Choose Quick Clean',
  metaTitle: 'Why Choose Quick Clean in Dubai',
  metaDescription: `What sets Quick Clean apart in Dubai. Our own trained staff, local teams, lost and found photos, damage reports, a custom wishlist and fixed prices.`,
  lead: `Plenty of companies will clean a home. These six things are what our customers tell us they stay for.`,
  wishlistHeading: 'Examples from customer wishlists',
};

/* ---------------- Checks ---------------- */

/** Every visible string here, as [field, text], for the copy check. */
export function trustStrings() {
  const out = [
    ['hero.sub', hero.sub],
    ['hero.primaryCta', hero.primaryCta],
    ['hero.whatsappCta', hero.whatsappCta],
    ...hero.pills.map((p, i) => [`hero.pills[${i}]`, p]),
    ['whoWeServe.heading', whoWeServe.heading],
    ...whoWeServe.cards.flatMap((c, i) => [
      [`who[${i}].title`, c.title],
      [`who[${i}].body`, c.body],
      [`who[${i}].linkLabel`, c.linkLabel],
    ]),
    ['howWeWork.heading', howWeWork.heading],
    ['howWeWork.linkLabel', howWeWork.linkLabel],
    ...howWeWork.steps.flatMap((s, i) => [
      [`step[${i}].title`, s.title],
      [`step[${i}].body`, s.body],
      ...s.long.map((p, j) => [`step[${i}].long[${j}]`, p]),
    ]),
    ['whySetsApart.heading', whySetsApart.heading],
    ['whySetsApart.linkLabel', whySetsApart.linkLabel],
    ...whySetsApart.features.flatMap((f, i) => [
      [`feature[${i}].title`, f.title],
      [`feature[${i}].body`, f.body],
      ...f.long.map((p, j) => [`feature[${i}].long[${j}]`, p]),
      ...(f.examples || []).map((e, j) => [`feature[${i}].examples[${j}]`, e]),
    ]),
    ...['title', 'metaTitle', 'metaDescription', 'lead'].map((k) => [`howItWorksPage.${k}`, howItWorksPage[k]]),
    ['onTheDay.heading', howItWorksPage.onTheDay.heading],
    ['onTheDay.intro', howItWorksPage.onTheDay.intro],
    ...howItWorksPage.onTheDay.items.map((t, i) => [`onTheDay.items[${i}]`, t]),
    ...howItWorksPage.faqs.flatMap((f, i) => [
      [`faq[${i}].q`, f.q],
      [`faq[${i}].a`, f.a],
    ]),
    ...['title', 'metaTitle', 'metaDescription', 'lead', 'wishlistHeading'].map((k) => [`whyPage.${k}`, whyPage[k]]),
  ];
  return out;
}

export const wordCount = (paragraphs) => paragraphs.join(' ').split(/\s+/).filter(Boolean).length;
