# Domain rules and corrections

Facts that were checked against sources or corrected by Luka during the prototype review. Port them exactly. Where a number is involved, pin it in a unit test.

## Regulations (Croatia)

- Category B: boats and yachts for personal use up to 30 GT (gross tonnage), no engine power limit.
- Distance from shore: within 150 metres at most 5 knots, from 150 to 300 metres at most 8 knots, planing only beyond 300 metres. Power-driven boats and sailing boats not closer than 50 metres to the shore except when berthing or leaving. Yachts 150 metres, ships 300 metres. Local rules of the harbour master's office can differ.
- At least 50 metres from a marked beach fence, 150 metres from a natural beach. Swimmers may go up to 100 metres from a natural beach.
- A diver is marked by a buoy or flag, every vessel keeps at least 50 metres away.
- Above 20 knots the skipper wears the kill cord and people in the open part wear life jackets.
- A vessel leaving a port has right of way over a vessel entering. This comes from port regulations (red u luci), not from COLREG (International Regulations for Preventing Collisions at Sea). The source document was not found in the national regulation. Say "port regulations" and do not cite a specific article until Luka provides one.
- Emergency numbers: 195 (maritime search and rescue coordination centre, Rijeka) and 112. VHF (Very High Frequency) channel 16 for voice distress, channel 70 for DSC (Digital Selective Calling) only.
- A new regulation with a computer exam and mandatory practical training for category B has been announced. In November 2026 the exam was still oral with three examiners.

## Collision avoidance

- Priority ladder, high to low: not under command, restricted in ability to manoeuvre, constrained by draught, engaged in fishing, sailing, power-driven. Overtaking and narrow channel rules override it.
- Crossing: the vessel that has the other on her starboard side gives way. Seeing the other vessel's red sidelight means you give way.
- Sailing vessels: port tack gives way to starboard tack. Same tack: windward gives way to leeward. Windward is the side opposite to the mainsail. If on port tack and unable to tell the tack of a vessel to windward, give way.
- A sailing vessel under engine is a power-driven vessel, even with sails up.
- The overtaking vessel always keeps clear, also when it is a sailing vessel.
- Correction from review: in the "other vessel does not react" scenario, B (on A's port side) should give way but ignores it, so in reality **B passes first**. A has right of way but must avoid the collision: five short blasts, then turn to starboard or slow down and stop. A never turns to port towards B. Right of way never gives a right to collide.
- With three power-driven vessels, apply the rule pair by pair. The vessel with nobody on her starboard side goes first. Luka's textbook explains its three vessel sketch the same way (answered 30 November 2026): A has nobody on her starboard side and goes first, then B, then C. Keep the prototype's scenario and its order A, B, C.
- Terminology correction: "Križanje kurseva", never "Križanje kursova".

## Lights and shapes

- Arcs: masthead 225 degrees, sidelights 112.5 degrees each, sternlight 135 degrees. Ranges for vessels under 12 metres: masthead 2, sidelights 1, sternlight 2, all-round 2 nautical miles.
- Sailing vessel underway: sidelights and sternlight, never a masthead light. Under 20 metres may use a tricolour at the masthead instead. May add red over green all-round at the masthead, but not together with the tricolour. Under 7 metres: a white torch ready.
- Sailing vessel under engine: masthead, sidelights, sternlight. By day a cone apex down.
- Correction from review: the prototype first showed a single white light for a sailing vessel under engine. That was wrong.
- Towing: two masthead lights in a vertical line, three when the tow is longer than 200 metres, sidelights, sternlight and a yellow towing light (same arc as the sternlight) above the sternlight. The towed vessel shows sidelights and sternlight only. By day a diamond on both when the tow is longer than 200 metres. Pushing ahead or alongside: two masthead lights, no towing light. In fog the towing vessel sounds one long and two short, a manned towed vessel one long and three short right after.
- Air-cushion vessel in non-displacement mode: an all-round flashing yellow light in addition to power-driven vessel lights. This was asked at Luka's exam.
- Day shapes: anchored ball, not under command two balls, restricted ball diamond ball, constrained by draught cylinder, fishing two cones apex together (same for trawler and other fishing by day), aground three balls, diving operations rigid flag A, pilot flag H.
- Trainer ambiguity rules: a sailing vessel under engine is not in the night trainer (identical to a power-driven vessel), a power-driven vessel over 50 metres is not shown head-on (confusable with a towing vessel), an under-7-metre boat with one white light is not shown (confusable with an anchored vessel).

## Buoyage IALA A

- Entering from sea: red can to port, green cone to starboard.
- Cardinals: topmark cones point to the black bands. North both up, south both down, east base to base, west point to point. Lights white, quick or very quick: east Q(3), south Q(6) plus LFl, west Q(9), north continuous. Croatian notation K Bl (3) and so on.
- Isolated danger: black with red band, two black balls, Fl(2). Safe water: red and white vertical stripes, red ball, Iso, Oc, LFl 10s or Mo(A). Special: yellow, yellow X, yellow light. Emergency wreck: blue and yellow vertical stripes, yellow upright cross, alternating blue and yellow light.

## Light characters (Croatian notation, from Luka's study material, redrawn)

Fixed (B, C, Z), Bl (flash), Pk (occulting), Izo (isophase), Bl (3) (group flashing), K Bl (quick), VK Bl (very quick), K Bl Pk (interrupted quick), Pk (2) (group occulting, also written Pk 2 Gp), Pm (alternating), Mo (K) (Morse code), D Bl (long flash, 2 seconds or longer). Period in seconds (s), height in metres (m), range in nautical miles (M). BC is a sectored light with a white and a red sector. Pot on a chart is an obscured sector.

## Navigation

- 1 nautical mile = 1852 metres = one minute of latitude. One cable is a tenth of a mile. Distance is always measured on the latitude scale at the height being measured.
- Course conversion, compass to chart: MK = KK + deviation, PK = MK + variation (east plus, west minus). Chart to compass: subtract. Results are normalised to 0 to 360 degrees.
- Variation on a chart: value, base year and annual change, for example 2°20'E 2016 (6'E). Always compute it for the current year.
- Depths refer to a very low water level (mean lower low water springs), heights to mean sea level. Small digits after a sounding are tenths: 12 with a small 8 is 12.8 metres.
- Older charts carry a note that positions from satellite receivers (WGS-84, World Geodetic System 1984) must be shifted, typically about 0.3 minutes. The practice charts have no shift.

## Seamanship

- Correction from review, Mediterranean mooring: approach stern first, engine in neutral near the quay, secure the windward stern line and then the leeward one, both slack. Pick up the lazy line at the stern from the quay, lead it forward outside the fenders, pull up the mooring line and make it fast at the bow cleat. Only then tighten the stern lines to leave about one metre to the quay. The prototype first said the mooring line is picked up with a boathook at the bow and tightened before the stern lines. That was wrong.
- Anchoring scope: chain 3 to 5 times the depth, rope 5 to 7 times, more in strong wind. Sand and mud hold well, avoid Posidonia meadows.
- Man overboard: shout and throw a ring, assign a spotter, turn the stern and propeller away, approach slowly into wind or waves with the person at the bow, engine in neutral close by.
- Distress calls: MAYDAY (grave and imminent danger), PAN-PAN (urgency), SECURITE (safety).

## Weather

- Bora from the northeast, gusty, clear and cold, worst under Velebit. Jugo from the southeast, builds over a day or two, cloud, rain, long waves, falling pressure. Maestral from the northwest, summer afternoon breeze, fair weather. Lebić from the southwest, dangerous in bays open to the southwest.
