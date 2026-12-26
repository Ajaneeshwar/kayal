import { randomUUID } from 'node:crypto';
import { verify } from './logic.mjs';
import { saveWithPhoto } from './uploads.mjs';

const DAY_MS = 86_400_000;

// A 96 × 56 PNG labeled SAMPLE, shared by the synthetic receipts and reports.
const SAMPLE_PHOTO = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAGAAAAA4CAMAAAA1mw2QAAAABlBMVEX579VdRDNjVb5PAAAAf0lEQVRYw+2TUQqAIBQE3ftfOiKfbzUCRfubIUpMdnLDUgAAAADgE93EaHyqvpdN58x8vjLPBi7QhuC1lfziJ7euMsFiQ6n6Q+CFlEiOwObZqMiC7Nau/Z/capIl9YKxzMWKsh1Z69IpgaeWCG+bGgTDyZgX9IfsrAAAAABgnQvncAEpP7sxoAAAAABJRU5ErkJggg==',
  'base64',
);

// Coordinates sit around the Kochi coastal fishing harbour area on OpenStreetMap.
// Every facility, boat, operator and handover below is synthetic sample data for the demo.
const FACILITIES = [
  {
    id: 'harbour-north-stp', name: 'Harbour North STP', operator: 'Sample harbour trust',
    accepts: ['sewage'], lat: 9.9380, lon: 76.2620, radiusM: 400, open: true,
    note: 'Synthetic sample facility near the fishing harbour.',
  },
  {
    id: 'breakwater-stp', name: 'Breakwater Jetty STP', operator: 'Sample harbour trust',
    accepts: ['sewage'], lat: 9.9630, lon: 76.2430, radiusM: 400, open: false,
    note: 'Synthetic sample facility, marked closed for demo.',
  },
  {
    id: 'south-wharf-stp', name: 'South Wharf Pump-out', operator: 'Sample harbour trust',
    accepts: ['sewage'], lat: 9.9210, lon: 76.2690, radiusM: 400, open: false,
    note: 'Synthetic sample facility, marked closed for demo.',
  },
  {
    id: 'fish-landing-collection', name: 'Landing Jetty Waste Point', operator: 'Sample coastal collector',
    accepts: ['solid'], lat: 9.9510, lon: 76.2610, radiusM: 400, open: true,
    note: 'Synthetic sample point. Dry, net and plastic waste only.',
  },
];

const BOATS = [
  { id: 'sagar-rani', name: 'Sagar Rani', registration: 'SAMPLE-IND-0101' },
  { id: 'arabian-star', name: 'Arabian Star', registration: 'SAMPLE-IND-0102' },
  { id: 'malabar-wave', name: 'Malabar Wave', registration: 'SAMPLE-IND-0103' },
  { id: 'konkan-pearl', name: 'Konkan Pearl', registration: 'SAMPLE-IND-0104' },
  { id: 'coromandel-breeze', name: 'Coromandel Breeze', registration: 'SAMPLE-IND-0105' },
  { id: 'kadal-kanni', name: 'Kadal Kanni', registration: 'SAMPLE-IND-0106' },
  { id: 'monsoon-drift', name: 'Monsoon Drift', registration: 'SAMPLE-IND-0107' },
  { id: 'tidal-crest', name: 'Tidal Crest', registration: 'SAMPLE-IND-0108' },
  { id: 'coral-dawn', name: 'Coral Dawn', registration: 'SAMPLE-IND-0109' },
  { id: 'harbour-moon', name: 'Harbour Moon', registration: 'SAMPLE-IND-0110' },
  { id: 'reef-grace', name: 'Reef Grace', registration: 'SAMPLE-IND-0111' },
  { id: 'coastal-heron', name: 'Coastal Heron', registration: 'SAMPLE-IND-0112' },
];

// Sign-in codes for the synthetic demo operators only, one per type in the picker's order:
// plants 1111, suction trucks 2222, pump boats 3333, waste collectors 4444.
const PLANT_DESK = { id: 'harbour-north-desk', name: 'Harbour North STP desk', type: 'plant', facilityId: 'harbour-north-stp', code: '1111' };
const SUCTION_TRUCK = {
  id: 'coastal-septic', name: 'Coastal Septic Services', type: 'suction_truck', vehicleNumber: 'KL-07-AB-1234', code: '2222',
};
const BREAKWATER_TRUCK = {
  id: 'breakwater-septic', name: 'Breakwater Septic Services', type: 'suction_truck', vehicleNumber: 'KL-07-CD-5678', code: '2222',
};
const PUMP_BOAT = {
  id: 'harbour-pump', name: 'Harbour pump boat', type: 'mobile_pump', vehicleNumber: 'KL-07-PB-0007', code: '3333',
};
const COLLECTOR = { id: 'coastal-waste-collective', name: 'Coastal Waste Collective', type: 'waste_collector', code: '4444' };
const OPERATORS = [PLANT_DESK, SUCTION_TRUCK, PUMP_BOAT, COLLECTOR, BREAKWATER_TRUCK];

const [harbourNorth, breakwater, , landingJetty] = FACILITIES;
const westBreakwater = { name: 'a tender off the west breakwater', lat: 9.946, lon: 76.238 };
// `name` is what the crew said about the place. `handedTo` is the receiver they named, or absent.
const outerHarbour = { name: 'a pump boat in the outer harbour', lat: 9.958, lon: 76.232, method: PUMP_BOAT.type, handedTo: PUMP_BOAT.name };
const breakwaterPickup = { name: 'a tanker near Breakwater Jetty', lat: breakwater.lat, lon: breakwater.lon - 0.002 };
const noFix = { name: 'a private tanker' };
const truckPickup = {
  name: SUCTION_TRUCK.name, method: SUCTION_TRUCK.type, vehicleNumber: SUCTION_TRUCK.vehicleNumber, handedTo: SUCTION_TRUCK.name,
};
const breakwaterTruckPickup = {
  name: BREAKWATER_TRUCK.name, method: BREAKWATER_TRUCK.type, vehicleNumber: BREAKWATER_TRUCK.vehicleNumber, handedTo: BREAKWATER_TRUCK.name,
};
const collectorPickup = { name: COLLECTOR.name, method: COLLECTOR.type, handedTo: COLLECTOR.name };

// Days back, boat ID, kind, amount, site, receipt, and optional operator decision.
const SEWAGE = 'sewage_pumpout';
const SOLID = 'solid_waste';
const OIL = 'engine_oil';
const HANDOVERS = [
  [115.2, 'sagar-rani', SEWAGE, 750, harbourNorth, true],
  [65, 'sagar-rani', SOLID, 5, landingJetty],
  [12, 'sagar-rani', SEWAGE, 800, harbourNorth, true],
  [1.3, 'sagar-rani', SOLID, 4, landingJetty],

  [108.4, 'arabian-star', SEWAGE, 900, harbourNorth],
  [51, 'arabian-star', SOLID, 6, landingJetty, true],
  [35.2, 'arabian-star', SEWAGE, 1000, noFix],
  [4, 'arabian-star', OIL, 6, westBreakwater],

  [117, 'malabar-wave', SEWAGE, 680, harbourNorth],
  [72.3, 'malabar-wave', SOLID, 4, landingJetty],
  [37.1, 'malabar-wave', OIL, 5, outerHarbour],
  [9, 'malabar-wave', SOLID, 3, landingJetty],

  [103.2, 'konkan-pearl', SEWAGE, 560, harbourNorth, true],
  [60, 'konkan-pearl', SOLID, 3, landingJetty],
  [21.2, 'konkan-pearl', SOLID, 2, landingJetty],
  [6, 'konkan-pearl', OIL, 4, westBreakwater],

  [112, 'coromandel-breeze', SOLID, 5, landingJetty],
  [77.4, 'coromandel-breeze', SEWAGE, 1100, harbourNorth],
  [30, 'coromandel-breeze', SOLID, 5, landingJetty],
  [2.4, 'coromandel-breeze', SEWAGE, 1250, harbourNorth, true, PLANT_DESK, 'received'],

  [98.1, 'kadal-kanni', SOLID, 4, landingJetty],
  [87, 'kadal-kanni', SEWAGE, 720, harbourNorth],
  [43.3, 'kadal-kanni', SOLID, 4, westBreakwater],
  [8, 'kadal-kanni', SOLID, 3, landingJetty],

  [101, 'monsoon-drift', SEWAGE, 850, harbourNorth],
  [58.4, 'monsoon-drift', SOLID, 5, landingJetty],
  [0.7, 'monsoon-drift', SEWAGE, 900, outerHarbour],
  [3.1, 'monsoon-drift', SOLID, 4, landingJetty],

  [94, 'tidal-crest', SOLID, 3, landingJetty],
  [38.2, 'tidal-crest', SEWAGE, 620, harbourNorth, true],
  [5.4, 'tidal-crest', SOLID, 4, landingJetty, true],

  [83.1, 'coral-dawn', SOLID, 4, landingJetty],
  [47, 'coral-dawn', SEWAGE, 780, breakwaterPickup],
  [13.4, 'coral-dawn', SOLID, 3, landingJetty],

  [79.3, 'harbour-moon', SOLID, 5, landingJetty],
  [24, 'harbour-moon', SEWAGE, 1050, harbourNorth],
  [7.2, 'harbour-moon', OIL, 7, outerHarbour],

  [92, 'reef-grace', SOLID, 3, landingJetty],
  [54.4, 'reef-grace', SEWAGE, 580, harbourNorth],
  [10.2, 'reef-grace', SOLID, 3, landingJetty],

  [1.1, 'coral-dawn', SEWAGE, 600, truckPickup, false, SUCTION_TRUCK, 'received'],
  [0.9, 'reef-grace', SEWAGE, 950, breakwaterTruckPickup, false, BREAKWATER_TRUCK, 'received'],
  [0.8, 'kadal-kanni', SOLID, 4, collectorPickup, true, COLLECTOR, 'not_received'],
  [0.5, 'malabar-wave', SOLID, 3, collectorPickup],
  [0.4, 'konkan-pearl', SEWAGE, 400, truckPickup],
  [0.2, 'arabian-star', SEWAGE, 500, harbourNorth],
];

function sampleEntry(now, [daysAgo, boatId, kind, amount, site, hasReceipt = false]) {
  const id = randomUUID();
  const at = new Date(now.getTime() - daysAgo * DAY_MS).toISOString();
  const quantity = `${amount} ${kind === SOLID ? 'bags' : 'litres'}`;
  const waste = { [SEWAGE]: 'toilet tank waste', [SOLID]: 'dry waste', [OIL]: 'used engine oil' };
  const summaryEn = `Handed over ${quantity} of ${waste[kind]} ${site.id ? 'at' : 'to'} ${site.name}.`;
  const location = site.lat === undefined ? null : { lat: site.lat, lon: site.lon, accuracy: 15 };
  const method = site.method ?? 'collection_point';
  return {
    id,
    boatId,
    at,
    kind,
    summaryEn,
    quantity,
    method,
    vehicleNumber: site.vehicleNumber ?? null,
    handedTo: site.handedTo ?? null,
    facilityMentioned: site.name,
    heard: { original: summaryEn, language: 'en-IN', english: summaryEn },
    location,
    verification: verify({ kind, method, location, facilities: FACILITIES, hasReceipt }),
    photo: hasReceipt ? {
      file: `${id}.png`, isReceipt: true, issuer: site.name,
      date: at.slice(0, 10), amount: quantity, caption: 'Sample receipt placeholder',
    } : null,
    source: 'sample',
  };
}

export async function seed(store, now = new Date()) {
  for (const facility of FACILITIES) await store.addFacility(facility);
  for (const boat of BOATS) await store.addBoat(boat);
  for (const operator of OPERATORS) await store.addOperator(operator);

  const samples = HANDOVERS.map((handover) => ({ entry: sampleEntry(now, handover), operator: handover[6], decision: handover[7] }));
  samples.sort((a, b) => a.entry.at.localeCompare(b.entry.at));
  for (const { entry, operator, decision } of samples) {
    if (entry.photo) {
      await saveWithPhoto(store.uploadsDir, entry.photo.file, SAMPLE_PHOTO, () => store.addEntry(entry));
    } else {
      await store.addEntry(entry);
    }
    if (operator) {
      const at = new Date(Date.parse(entry.at) + 15 * 60 * 1000);
      const quantity = decision === 'received' ? entry.quantity : null;
      await store.confirmEntry({ entryId: entry.id, operator, decision, quantity }, () => at);
    }
  }

  const unloads = [[0.15, SUCTION_TRUCK, '600 litres'], [0.1, BREAKWATER_TRUCK, '400 litres']];
  for (const [daysAgo, truck, quantity] of unloads) {
    const at = new Date(now.getTime() - daysAgo * DAY_MS);
    await store.addUnload({ operator: PLANT_DESK, vehicleNumber: truck.vehicleNumber, quantity }, () => at);
  }

  const reports = [
    {
      daysAgo: 9, reviewedDaysAgo: 8,
      note: 'Sample report: a visitor saw what looked like litter near the harbour jetty.',
      description: 'Sample scenario: the review found drifting seaweed.',
      location: { lat: 9.945, lon: 76.255, accuracy: 22 },
      plausibleWasteInWater: false,
    },
    {
      daysAgo: 2, reviewedDaysAgo: null,
      note: 'Sample report: a visitor spotted floating plastic near the breakwater.',
      description: 'Sample scenario: two plastic bottles were reported near the harbour edge.',
      location: { lat: 9.952, lon: 76.246, accuracy: 18 },
      plausibleWasteInWater: true,
    },
  ];
  for (const { daysAgo, reviewedDaysAgo, ...details } of reports) {
    const id = randomUUID();
    const file = `${id}.png`;
    await saveWithPhoto(store.uploadsDir, file, SAMPLE_PHOTO, () => store.addReport({
      ...details,
      id,
      boatId: null,
      at: new Date(now.getTime() - daysAgo * DAY_MS).toISOString(),
      reviewedAt: reviewedDaysAgo === null ? null : new Date(now.getTime() - reviewedDaysAgo * DAY_MS).toISOString(),
      photo: { file, mime: 'image/png' },
    }));
  }
}
