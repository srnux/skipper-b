/**
 * Numbers from Croatian regulations (handoff/docs/DOMAIN_RULES.md, Regulations).
 * Local rules of the harbour master's office can differ.
 */
export const SHORE = {
  /** Within this distance from shore: at most slowKnots. */
  slowZoneM: 150,
  slowKnots: 5,
  /** From slowZoneM to this distance: at most mediumKnots. */
  mediumZoneM: 300,
  mediumKnots: 8,
  /** Planing only beyond this distance. */
  planingBeyondM: 300,
  /** Power-driven boats and sailing boats, except berthing or leaving. */
  boatsMinM: 50,
  yachtsMinM: 150,
  shipsMinM: 300,
  beachFenceM: 50,
  naturalBeachM: 150,
  swimmersUpToM: 100,
  diverM: 50,
  /** Kill cord and life jackets in the open part above this speed. */
  killCordAboveKnots: 20,
} as const;

/** Category B: personal use, up to this gross tonnage, no engine power limit. */
export const CATEGORY_B_MAX_GT = 30;
