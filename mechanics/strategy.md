# Strategy layer (first-pass draft)

> Status: draft for player review. Only the decisions below are settled. Data: [strategy.json](strategy.json).

- **Labels:** **XCOM 2** = retained reference value; **CHANGE** = deliberate change or new rule, with a short reason; **UNVERIFIED** = not confirmed; **PROPOSAL** = awaiting player approval.
- This slice covers the home base and the mission map only. Resources, research and the campaign clock are placeholders for later.
- Survivor goals and XP, supplies and searches: see [soldiers.md](soldiers.md). Tactical noise and hordes: see [combat.md](combat.md). Travel vehicles: see [vehicles.md](vehicles.md).
- Setting consistency: the campaign is set in Boulder, Colorado, with a neighborhood home base and missions in recently abandoned houses; story content remains with the story writer.

## Decisions (2027-01-01)

1. One home base that the community fortifies and expands; this is the default, and the player may revisit it.
2. The player is guided to missions by a Geoscape-style area map, where missions appear as pins that expire if ignored.
3. Mission sources are character goals (personal and community goals spawn missions), scouting (send a survivor out for a day or two; they return with locations), radio (hand-crank or battery radios pick up distress calls, trade offers and rumors), and threats (approaching hordes and rival groups) with deadlines, like XCOM 2 Dark Events.

## Home base

- There is one home base, which the community fortifies and expands. The starting facilities are proposed below.
- The base holds the existing squad supply stockpile described in [soldiers.md](soldiers.md).

## Mission map

- The area map presents missions as pins. A pin that is ignored expires.
- **XCOM 2 reference (verified):** Guerrilla Ops, Supply Raids, Landed UFOs, Retaliation Strikes and Council missions last a random **18–26 hours**. Alien Facilities and story missions do not expire.
- **XCOM 2 reference:** Dark Events have individual timers and can be countered by Guerrilla Ops. Their exact duration in days is **UNVERIFIED**.
- Mission pins can come from character goals, scouting, radio transmissions, or threats. Goal missions advance the existing goal steps; completing a goal remains the source of XP.
- Scouting uses Wits, as established in the soldier rules. Travel uses the existing vehicle rules when a usable vehicle is available.

## Later systems

- Placeholder: resources economy, research and campaign clock are not designed in this slice.

## Proposed, needs player OK

- All items below are **PROPOSAL** and are **CHANGE — adds a daily area map, expiring mission pins and a fortifiable home base**.
- **PROPOSAL:** **Time:** the area map advances in whole days; travel, scouting and pin expiry are counted in days.
- **PROPOSAL:** **Pins:** at most 4 mission pins can be active at once, including at most 1 threat; a new pin waits until one expires or is completed.
- **PROPOSAL:** **Expiry:** goal pins last 5 days, scouted pins 4 days, radio pins 3 days, and threat pins 3 days; an expired pin disappears, and an expired goal step can return later without losing earlier goal progress.
- **PROPOSAL:** **Scouting:** send 1 available survivor for 1 or 2 days; make a Wits action roll, with +1 for 2 days. A strong hit reveals 2 locations, a weak hit reveals 1, and a miss reveals none. The scout is unavailable until they return.
- **PROPOSAL:** **Radio:** the base needs a hand-crank or battery radio to receive calls. A battery radio uses 1 battery charge per day of listening; a hand-crank radio needs no batteries. Listening reveals at most 1 radio pin per day.
- **PROPOSAL:** **Threats and travel:** an ignored threat reaches its deadline and then attacks the base; the base defense mission uses the existing tactical rules. Travel to a pin takes 1 day on foot, or 0 days with a usable vehicle if the route is clear; vehicles use their existing fuel or feed rules.
- **PROPOSAL:** **Starting base:** start with the chosen home, a storage area for the existing supply stockpile, and space for survivors to rest; no other facilities are present at the start.

## References

- [Arqade: Can I safely wait before starting a mission?](https://gaming.stackexchange.com/questions/254946/can-i-safely-wait-before-starting-a-mission) — XCOM 2 mission expiry.
- [XCOM Wiki: Dark Events](https://xcom.fandom.com/wiki/Dark_Events).
