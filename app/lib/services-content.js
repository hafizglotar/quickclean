/* ============================================================
   Long-form, SEO/AEO-optimized content for each service page.
   Keyed by the same slug used in business.js `services`.
   The page merges this with the base service (icon, title, price).
   ============================================================ */


import { business } from './business.js';
import { currency, startingPrices } from './pricing.js';

const fmt = currency.format;

const CITY = business.address.city; // "Dubai"

export const serviceContent = {
  'residential-cleaning': {
    updatedAt: '2026-10-25',
    serviceType: 'Residential Cleaning',
    metaDescription: `Reliable residential cleaning in Dubai from ${fmt(startingPrices.basic)}. Vetted, insured cleaners, flat upfront pricing and a 100% Spotless Guarantee. Book online in 60 seconds.`,
    subhead:
       'Professional residential cleaning services in Dubai for apartments, villas, and family homes, with reliable cleaners and detailed cleaning for kitchens, bathrooms, bedrooms, floors, and living areas.',
       intro: `Quick Clean provides reliable residential cleaning services in Dubai for apartments, villas, and family homes. Our vetted and insured cleaners follow a consistent top-to-bottom checklist covering kitchens, bathrooms, living areas, bedrooms, floors, and high-touch surfaces. Choose a one-time clean or a recurring weekly, bi-weekly, or monthly service based on your needs.`,
    turnaround: 'Same-day & next-day slots',
    includes: [
      'Kitchen: counters, sink, stovetop, exterior of appliances',
      'Bathrooms: toilets, showers, tubs, mirrors, sinks',
      'Dusting of all reachable surfaces and fixtures',
      'Vacuuming carpets and rugs throughout',
      'Mopping all hard floors',
      'Making beds and tidying living spaces',
      'Emptying trash and replacing liners',
      'Wiping switches, handles, and high-touch points',
    ],
    idealFor: ['Busy households & families', 'Working professionals', 'Anyone who wants a reliable recurring clean'],
    faqs: [
      {
        q:  `How much does residential cleaning cost in ${CITY}?`,
        a: `Residential cleaning in Dubai starts at ${fmt(startingPrices.basic)} for a Basic clean, ${fmt(startingPrices.standard)} for Standard and ${fmt(startingPrices.premium)} for Premium, for a studio or one bedroom apartment. Every unit type up to a six bedroom villa has its own flat rate, shown before booking, and recurring plans can save up to 20% per visit.`,
    },   
      {
        q: 'Can I get the same cleaner every time?',
        a: 'Yes. For recurring residential cleaning in Dubai, we aim to send the same cleaner whenever possible, so they can become familiar with your home and preferences.',
    },
      {
       q: 'How often should I schedule a house cleaning in Dubai?',
      a: 'Most households in Dubai choose bi-weekly residential cleaning. Homes with kids or pets often prefer weekly cleaning, while lighter-use homes may only need a monthly visit.',
   },
    ],
  },

  'holiday-home-cleaning': {
    updatedAt: '2026-12-02',
    serviceType: 'Holiday Home and Airbnb Cleaning',
    metaDescription: `Airbnb and holiday home cleaning in Dubai from ${fmt(startingPrices.basic)} per turnover. Linen change, restocking and a photo report before your next guest.`,
    subhead:
      'Turnover cleaning for Airbnb, holiday homes and short stay apartments in Dubai. We clean between guests, change the linen, restock the supplies and send you photos before the next check in.',
    intro: `Quick Clean provides holiday home cleaning in Dubai for Airbnb hosts, holiday home operators and property managers. Every turnover follows a checklist written for your unit and is inspected before we mark it done. You get photos of each room on WhatsApp, with a note of anything a guest left behind or damaged. Prices are a flat rate per turnover by unit size, so you know the cost of every booking in advance.`,
    turnaround: 'Same day turnovers between guests',
    showPriceTable: true,
    priceTableLead: `Every price is per turnover and depends on the unit type and the plan. Basic covers cleaning and laundry with your own linens and supplies. Standard adds our cleaning supplies. Premium is the full service, with linens, laundry, supplies and guest amenities provided by us.`,
    includes: [
      'Full clean of the kitchen, bathrooms, bedrooms and living areas',
      'Beds stripped and remade with fresh linen',
      'Towels and bath mats replaced',
      'Toiletries, kitchen basics and guest supplies restocked',
      'Dishes washed and put away, fridge and bins emptied',
      'Balcony swept and outdoor furniture wiped',
      'Lost property and damage photographed and reported the same day',
      'Photos of every room sent to you on WhatsApp',
    ],
    idealFor: ['Airbnb and short stay hosts', 'Holiday home operators', 'Property managers with several units'],
    faqs: [
      {
        q: 'How much does Airbnb and holiday home cleaning cost in Dubai?',
        a: `It is a flat rate per turnover by unit size. A studio or one bedroom apartment costs ${fmt(startingPrices.basic)} on the Basic plan, ${fmt(startingPrices.standard)} on Standard and ${fmt(startingPrices.premium)} on Premium. The table on this page shows every unit type up to a six bedroom villa.`,
      },
      {
        q: 'Can you clean between a check out and a check in on the same day?',
        a: 'Yes. Same day turnovers are what this service is for. Tell us the check out and check in times when you book. For a short gap we send enough cleaners to finish inside the window, and we confirm we can do it before you rely on it.',
      },
      {
        q: 'Do you provide the linens, towels and guest amenities?',
        a: 'On the Premium plan we provide the linens, the laundry, the cleaning supplies and the guest amenities. On Standard we bring the cleaning supplies and you provide the linens. On Basic you provide both and we do the cleaning and the laundry.',
      },
      {
        q: 'What happens if a guest leaves something behind or damages the unit?',
        a: 'We photograph it where we find it and report it to you the same day. That gives you a dated record you can use to return the item or to raise a claim with the booking platform.',
      },
      {
        q: 'Which areas do you cover for holiday home cleaning?',
        a: 'We cover holiday homes across Dubai, including Dubai Marina, Downtown Dubai, Business Bay, Palm Jumeirah, JLT, JVC and Dubai Hills Estate, as well as Sharjah and Ajman. The same prices apply in every area.',
      },
      {
        q: 'Can you manage cleaning for several units?',
        a: 'Yes. Property managers and operators with several units get the same checklist and the same standard on every property, with one contact and a report for each clean.',
      },
    ],
  },

  'deep-cleaning': {
    updatedAt: '2026-10-25',
    serviceType: 'Deep Cleaning',
    metaDescription: startingPrices.deep
      ? `Deep cleaning in Dubai from ${fmt(startingPrices.deep)}: grout, baseboards, appliances and vents, by vetted, insured cleaners, with a free re-clean guarantee.`
      : 'Deep cleaning in Dubai: grout, baseboards, appliances and vents, by vetted, insured cleaners. Flat price confirmed before you book, free re-clean guarantee.',
    subhead:
       'Professional deep cleaning services in Dubai for homes that need a detailed top-to-bottom clean, including baseboards, grout, appliances, vents, and hard-to-reach areas.',
   intro: `Quick Clean provides professional deep cleaning services in Dubai for homes that need more than a standard clean. We tackle built-up grime, hard-to-reach areas, baseboards, grout, appliances, vents, and detailed surfaces. Deep cleaning is ideal before guests arrive, after a renovation, or as the first clean before starting a recurring service.`,
    turnaround: 'Recommended 1–2 days ahead',
    includes: [
      'Everything in a standard clean, in greater detail',
      'Baseboards, door frames, and trim hand-wiped',
      'Inside microwave and around (behind) appliances',
      'Cabinet fronts and backsplash degreased',
      'Tile and grout scrubbed in kitchen and baths',
      'Vents, fans, and light fixtures dusted',
      'Window sills, tracks, and ledges detailed',
      'Buildup removed from showers and faucets',
    ],
    idealFor: ['First-time cleans', 'Spring cleaning & pre-holiday', 'Homes that haven’t been cleaned in a while'],
    faqs: [
      {
        q: 'What is the difference between standard and deep cleaning in Dubai?',
        a: 'Standard cleaning is designed to maintain an already tidy home, while deep cleaning in Dubai is more detailed and time-intensive. It targets built-up grime, baseboards, grout, vents, and areas behind or inside appliances.',
     },
      {
        q: `How much does deep cleaning cost in ${CITY}?`,
        a: startingPrices.deep
          ? `Deep cleaning in Dubai starts at ${fmt(startingPrices.deep)} for a studio or one-bedroom apartment. The exact flat rate depends on your home size and is shown before you book.`
          : 'Deep cleaning in Dubai is quoted for your property based on its size and condition. Tell us the number of bedrooms and bathrooms and whether the home is furnished, and we confirm a flat price before you book.',
    },
      {
        q: 'How often should I schedule deep cleaning in Dubai?',
        a: 'Most homes benefit from deep cleaning in Dubai 2–4 times a year. You may also want a deep clean before guests arrive, after renovations, or as the first visit before starting regular residential cleaning.',
   },
    ],
  },

  'move-in-move-out-cleaning': {
    updatedAt: '2026-10-25',
    serviceType: 'Move In / Move Out Cleaning',
    metaDescription: startingPrices.moveInOut
      ? `Move-in and move-out cleaning in Dubai from ${fmt(startingPrices.moveInOut)}. Inspection-ready apartments and villas, inside cabinets and appliances, at a flat upfront price.`
      : 'Move-in and move-out cleaning in Dubai for inspection-ready apartments and villas, inside cabinets and appliances, at a flat price confirmed before you book.',
    subhead:
      'Professional move-in and move-out cleaning in Dubai for apartments and villas, with detailed cleaning to help prepare your home for inspection, handover, or a fresh start.',
    intro: `Quick Clean provides professional move-in and move-out cleaning in Dubai for apartments and villas. We clean inside cabinets, drawers, appliances, closets, bathrooms, floors, and other areas commonly checked during inspections. It is ideal for tenants preparing to hand back a property, landlords getting a home ready for new tenants, or anyone moving into a freshly cleaned space.`,
    turnaround: 'Book around your move date',
    includes: [
      'Inside all cabinets, drawers, and closets',
      'Inside oven, refrigerator, and microwave',
      'All appliance exteriors and behind where accessible',
      'Baseboards, doors, and trim wiped down',
      'Bathrooms fully detailed and sanitized',
      'Floors vacuumed and mopped throughout',
      'Window sills, tracks, and ledges',
      'Cobweb removal and high-touch points',
    ],
    idealFor: ['Renters protecting a deposit', 'Landlords & property managers', 'Realtors prepping a listing'],
    faqs: [
      {
        q: 'Will move-out cleaning help me get my deposit back in Dubai?',
        a: 'A thorough move-out cleaning in Dubai can help prepare the property for inspection by cleaning areas landlords commonly check, including appliances, cabinets, baseboards, bathrooms, and floors. The service is backed by our 100% Spotless Guarantee.',
     },
      {
        q: 'Does the home need to be empty for move-out cleaning in Dubai?',
        a: 'An empty home allows our cleaners to reach more surfaces and deliver the best result. We can also clean partially furnished homes in Dubai, so let us know the property condition when you book.',
     },
      {
        q: `How much does move-in and move-out cleaning cost in ${CITY}?`,
        a: startingPrices.moveInOut
          ? `Move-in and move-out cleaning in Dubai starts at ${fmt(startingPrices.moveInOut)} for a studio or one-bedroom apartment. The exact flat rate depends on your home size and is confirmed before booking.`
          : 'Move-in and move-out cleaning in Dubai is quoted for your property. Tell us the unit type, the number of bedrooms and whether it is furnished or empty, and we confirm a flat price before you book.',
    },
    ],
  },

  'office-commercial-cleaning': {
    updatedAt: '2026-10-25',
    serviceType: 'Commercial Cleaning',
    metaDescription: 'After-hours office and commercial cleaning in Dubai on a custom recurring schedule. Vetted, insured cleaners and a flat quote after a free walkthrough.',
    subhead:
      'Professional office and commercial cleaning in Dubai with flexible after-hours service to keep workplaces clean, healthy, and ready for business.',
    intro: `Quick Clean provides professional office and commercial cleaning services in Dubai for offices, clinics, studios, retail spaces, and other workplaces. We offer flexible after-hours cleaning with vetted and insured cleaners, customized checklists, and recurring schedules that fit your business hours.`,
    turnaround: 'Custom recurring schedule',
    includes: [
      'Workstations, desks, and common areas',
      'Restrooms cleaned, sanitized, and restocked',
      'Kitchen and break-room surfaces and appliances',
      'Floors vacuumed and mopped throughout',
      'Trash and recycling collected and relined',
      'Glass doors, partitions, and high-touch points',
      'Reception and meeting rooms reset',
      'Custom checklist tailored to your space',
    ],
    idealFor: ['Offices & co-working spaces', 'Medical & dental practices', 'Retail, studios & gyms'],
    faqs: [
      {
        q: 'Do you clean offices after business hours?',
        a: 'Yes. We schedule commercial cleaning around your hours — evenings, early mornings, or weekends — so we never disrupt your team.',
      },
      {
        q: 'How is commercial cleaning priced?',
        a: 'Commercial cleaning is a custom quote based on your square footage, frequency, and checklist. Request a free walkthrough and we will send a flat recurring rate.',
      },
      {
        q: 'Are your commercial cleaners insured?',
        a: 'Every Quick Clean pro is background-checked, trained, insured, and bonded before entering your premises.',
      },
    ],
  },

  'carpet-upholstery-cleaning': {
    updatedAt: '2026-10-25',
    serviceType: 'Carpet Cleaning',
    metaDescription: `Carpet and upholstery cleaning in Dubai from ${fmt(startingPrices.carpetUpholstery)}. Hot-water extraction lifts stains, odours and allergens from carpets, rugs and sofas.`,
    subhead:
      'Professional carpet and upholstery cleaning in Dubai that removes stains, odors, allergens, and built-up dirt from carpets, rugs, sofas, and chairs.',
    intro: `Quick Clean's carpet and upholstery cleaning uses hot-water extraction to pull out trapped dirt, allergens, and odors that vacuuming leaves behind. Carpets, rugs, sofas, and chairs come back fresher, brighter, and faster-drying — a healthier home without the rental-machine hassle.`,
    turnaround: 'Dries in a few hours',
    includes: [
      'Pre-treatment of stains and high-traffic lanes',
      'Hot-water extraction (steam) deep clean',
      'Upholstered sofas, chairs, and ottomans',
      'Area rugs and runners',
      'Odor and allergen neutralizing',
      'Spot treatment for pet accidents',
      'Fast-dry process and grooming',
      'Safe, eco-friendly solutions',
    ],
    idealFor: ['Homes with pets & kids', 'Stained or high-traffic carpets', 'Pre-sale or post-party refresh'],
    faqs: [
      {
        q: 'How long does carpet take to dry?',
        a: 'Most carpets are dry within 2–6 hours depending on airflow and fabric. We use a fast-dry extraction process and can groom fibers to speed it up.',
      },
      {
        q: 'Can you remove pet stains and odors?',
        a: 'Yes. We pre-treat pet accidents and use odor-neutralizing solutions to lift both the stain and the smell at the source.',
      },
      {
        q: `How much does carpet cleaning cost in ${CITY}?`,
        a: `Carpet and upholstery cleaning starts at ${fmt(startingPrices.carpetUpholstery)}. Your flat rate depends on the number of rooms and pieces, and is confirmed before booking.`,
      },
    ],
  },

  'window-glass-cleaning': {
    updatedAt: '2026-10-25',
    serviceType: 'Window Cleaning',
    metaDescription: `Streak-free window and glass cleaning in Dubai from ${fmt(startingPrices.windowGlass)}, inside and out, sills and tracks included. Flat upfront pricing, guaranteed.`,
    subhead:
      'Streak-free window and glass cleaning, inside and out, so the natural light pours back in.',
    intro: `Quick Clean's window and glass cleaning leaves every pane crystal clear and streak-free. We clean interior and accessible exterior windows, glass doors, and mirrors, plus wipe down sills and tracks — an easy, affordable way to instantly brighten your whole space.`,
    turnaround: 'Quick, often same-week',
    includes: [
      'Interior window glass cleaned streak-free',
      'Accessible exterior windows',
      'Glass doors and partitions',
      'Mirrors throughout the home',
      'Window sills and tracks wiped',
      'Frame and ledge detailing',
      'Hard-water spot treatment',
      'Screens dusted where accessible',
    ],
    idealFor: ['Pre-sale & listing prep', 'Spring and seasonal refresh', 'Anyone wanting brighter rooms'],
    faqs: [
      {
        q: 'Do you clean the outside of windows too?',
        a: 'Yes, we clean accessible exterior windows along with interiors. For high or hard-to-reach exterior glass, let us know your setup when you book.',
      },
      {
        q: 'Will the windows be streak-free?',
        a: 'Yes — we use professional tools and technique for a streak-free finish, backed by our 100% Spotless Guarantee.',
      },
      {
        q: `How much does window cleaning cost in ${CITY}?`,
        a: `Window and glass cleaning starts at ${fmt(startingPrices.windowGlass)}, with your flat rate based on the number of windows and confirmed before booking.`,
      },
    ],
  },
};

export function getServiceContent(slug) {
  return serviceContent[slug] || null;
}
