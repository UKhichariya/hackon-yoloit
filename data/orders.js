// Seeded household order histories. Drives reorder cadence + customer cohorts.
// In-memory only — zero external data dependency, deterministic for the demo.
//
// Each household has purchases: { productId, dates: [ISO date strings] }.
// The active persona (PERSONAS) becomes "me"; the rest form the cohort pool.

export const TODAY = '2026-06-13';

// Helper: build a list of dates N days apart, ending `daysAgoEnd` before TODAY.
function cadence(intervalDays, count, daysAgoEnd = 0) {
  const base = new Date(TODAY + 'T00:00:00Z').getTime();
  const day = 24 * 60 * 60 * 1000;
  const out = [];
  for (let i = 0; i < count; i++) {
    const offset = daysAgoEnd + i * intervalDays;
    out.unshift(new Date(base - offset * day).toISOString().slice(0, 10));
  }
  return out;
}

// Selectable personas the user can switch between in the demo (the active one
// becomes "me"). Everything else in HOUSEHOLDS forms the cohort pool.
export const PERSONAS = [
  { id: 'me_family', label: 'Young family' },
  { id: 'me_hostel', label: 'Hostel / single' }
];

export const HOUSEHOLDS = [
  {
    id: 'me_family',
    label: 'Your household (Young family)',
    purchases: [
      { productId: 11, dates: cadence(3, 8, 3) },   // Milk every ~3 days, last 3 days ago (due)
      { productId: 10, dates: cadence(4, 6, 5) },   // Bread every ~4 days, last 5 days ago (due)
      { productId: 41, dates: cadence(20, 3, 2) },  // Tea every ~20 days
      { productId: 12, dates: cadence(7, 4, 6) },   // Eggs weekly, last 6 days ago (due soon)
      { productId: 40, dates: cadence(25, 2, 4) }   // Sugar monthly-ish
    ]
  },
  {
    id: 'me_hostel',
    label: 'Your household (Hostel / single)',
    purchases: [
      { productId: 9, dates: cadence(3, 8, 4) },    // Noodles every ~3 days (due)
      { productId: 13, dates: cadence(4, 6, 5) },   // Chips every ~4 days (due)
      { productId: 8, dates: cadence(6, 4, 7) },    // Energy drink (overdue)
      { productId: 10, dates: cadence(5, 4, 2) }    // Bread occasionally
    ]
  },
  // Cohort pool – "young family" households (overlap: milk, bread, eggs + baby items)
  { id: 'h1', label: 'Young family', purchases: [
    { productId: 11, dates: cadence(3, 6) }, { productId: 10, dates: cadence(4, 5) },
    { productId: 12, dates: cadence(7, 4) }, { productId: 20, dates: cadence(10, 3) }, // diapers
    { productId: 21, dates: cadence(12, 3) } // baby wipes
  ]},
  { id: 'h2', label: 'Young family', purchases: [
    { productId: 11, dates: cadence(3, 6) }, { productId: 10, dates: cadence(5, 4) },
    { productId: 20, dates: cadence(9, 3) }, { productId: 21, dates: cadence(11, 3) },
    { productId: 28, dates: cadence(30, 2) } // mosquito repellent
  ]},
  // Cohort pool – "tea-and-essentials" households (overlap: milk, tea, sugar)
  { id: 'h3', label: 'Tea lovers', purchases: [
    { productId: 11, dates: cadence(3, 6) }, { productId: 41, dates: cadence(18, 3) },
    { productId: 40, dates: cadence(22, 2) }, { productId: 24, dates: cadence(14, 3) } // namkeen
  ]},
  { id: 'h4', label: 'Tea lovers', purchases: [
    { productId: 11, dates: cadence(4, 5) }, { productId: 41, dates: cadence(20, 3) },
    { productId: 40, dates: cadence(24, 2) }, { productId: 24, dates: cadence(15, 3) },
    { productId: 15, dates: cadence(30, 2) } // toothpaste
  ]},
  // Cohort pool – "single / hostel" households (overlap: noodles, bread, snacks)
  { id: 'h5', label: 'Hostel / single', purchases: [
    { productId: 9, dates: cadence(3, 6) }, // noodles
    { productId: 13, dates: cadence(4, 5) }, // chips
    { productId: 10, dates: cadence(5, 4) }, { productId: 8, dates: cadence(7, 4) } // energy drink
  ]}
];
