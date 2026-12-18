/* ============================================================================
   VISHV SFX STUDIO 2.0 — CENTRAL CONFIGURATION FILE
   ============================================================================
   Edit Availability, Pricing & Bulk Discounts, Verified Achievement Counters,
   and External Inquiry Form settings in one place.
   ============================================================================ */

const STUDIO_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. COMMISSION AVAILABILITY & WORKLOAD DISPLAY (Manually Maintained)
  //    Options for `commissionStatus`:
  //      'OPEN'    -> "OPEN FOR COMMISSIONS" (Green — accepting new projects)
  //      'LIMITED' -> "LIMITED SLOTS"        (Orange — limited projects accepted)
  //      'BOOKED'  -> "CURRENTLY BOOKED"     (Red — temporarily unavailable)
  //      'CLOSED'  -> "CLOSED"               (Neutral — commissions closed)
  //
  //    Workload fields (set to `null` or `''` if you do not want to publish numbers):
  //      activeProjects: null    // Example: 3
  //      maxProjects: null       // Example: 5  (Remaining slots = maxProjects - activeProjects)
  //      estimatedDelivery: ''   // Example: '2–3 days'
  // --------------------------------------------------------------------------
  availability: {
    commissionStatus: 'OPEN',
    activeProjects: null,
    maxProjects: null,
    estimatedDelivery: '',
    availabilityMessage:
      'Manually maintained studio schedule. Confirm exact slot timing and turnaround when submitting your brief.',
    responseTime: 'Typical reply within a few hours (manually updated)',
    presets: {
      open: {
        label: 'Open for Commissions',
        shortLabel: 'OPEN FOR COMMISSIONS',
        summary: 'Accepting new gaming thumbnail projects.'
      },
      limited: {
        label: 'Limited Slots',
        shortLabel: 'LIMITED SLOTS',
        summary: 'Only a limited number of project slots remain.'
      },
      booked: {
        label: 'Currently Booked',
        shortLabel: 'CURRENTLY BOOKED',
        summary: 'New projects are temporarily paused while current orders wrap up.'
      },
      closed: {
        label: 'Closed',
        shortLabel: 'COMMISSIONS CLOSED',
        summary: 'Commissions are currently closed for new bookings.'
      }
    }
  },

  // --------------------------------------------------------------------------
  // 2. PRICING & CONFIGURABLE BULK DISCOUNTS
  //    Base price is ₹470 per thumbnail.
  //    Until you configure bulk discounts, 0% discount is applied.
  //    Example bulkDiscounts entry when you are ready:
  //      { minQty: 5, discountPercent: 10, label: '5+ Thumbnails (10% Off)' }
  // --------------------------------------------------------------------------
  pricing: {
    currency: '₹',
    basePrice: 470,
    minQuantity: 1,
    maxQuantity: 50,
    bulkDiscounts: [
      // Add your own tiers here when ready, e.g.:
      // { minQty: 3, discountPercent: 5 },
      // { minQty: 5, discountPercent: 10 },
      // { minQty: 10, discountPercent: 15 }
    ]
  },

  // --------------------------------------------------------------------------
  // 3. VERIFIED ACHIEVEMENT COUNTERS
  //    Set any unknown metric to `null` to hide it automatically.
  //    Never display fabricated numbers.
  // --------------------------------------------------------------------------
  achievements: [
    {
      id: 'thumbnailsDesigned',
      label: 'THUMBNAILS DESIGNED',
      value: 42,
      suffix: '',
      note: 'Verified designs in portfolio catalog'
    },
    {
      id: 'totalClients',
      label: 'CREATORS WORKED WITH',
      value: 10,
      suffix: '',
      note: 'Gaming creators & streamers featured'
    },
    {
      id: 'completedProjects',
      label: 'COMPLETED PROJECTS',
      value: null, // Unknown -> hidden until you enter a verified count
      suffix: '+',
      note: 'Verified completed client projects'
    },
    {
      id: 'yearsExperience',
      label: 'YEARS OF EXPERIENCE',
      value: null, // Unknown -> hidden until you enter a verified number
      suffix: '+',
      note: 'Years crafting gaming thumbnails'
    }
  ],

  // --------------------------------------------------------------------------
  // 4. CLIENT INQUIRY FORM (Static GitHub Pages Compatible)
  //    Supported providers: 'formspree' or 'web3forms'
  //    - For Formspree: set provider: 'formspree' and endpoint: 'https://formspree.io/f/YOUR_FORM_ID'
  //    - For Web3Forms: set provider: 'web3forms' and web3formsAccessKey: 'YOUR_PUBLIC_ACCESS_KEY'
  //    Leave empty until configured; do NOT place private server secrets here.
  // --------------------------------------------------------------------------
  inquiryForm: {
    provider: 'formspree',
    formspreeEndpoint: '',
    web3formsAccessKey: '',
    fallbackEmail: 'mvishv6@gmail.com',
    whatsappNumber: '918401136623'
  }
};
