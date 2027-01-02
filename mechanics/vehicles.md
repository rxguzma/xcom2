# Vehicles (first-pass draft)

Whole-game overview: [design.md](design.md).

> Status: draft for player review. Only the decisions below are settled. Data: [vehicles.json](vehicles.json). See [soldiers.md](soldiers.md) for survivor rules.

- **Labels:** **XCOM 2** = retained reference value; **CHANGE** = deliberate change or new rule, with a short reason; **UNVERIFIED** = not confirmed; **PROPOSAL** = awaiting player approval.
- Scale: 1.5 m tiles; survivors have 2 AP per turn (**UNVERIFIED** against XCOM 2; taken from the soldier draft). Cargo slots use the same size as survivor backpack slots.

## Decisions (2027-01-01)

1. Usable vehicles are rare pre-electronics cars and trucks, old motorcycles, bicycles, horses, and carts or wagons pulled by hand or animals.
2. Dead modern cars killed by the EMP are cover and loot only.
3. Vehicles use the same rules on the campaign map, for travel and hauling, and on mission maps.
4. Converted to Ironsworn action rolls per combat decision (2027-01-01)

## Combat and cover reference

- Attack resolution and cover modifiers are defined in [combat.md](combat.md); vehicles retain their half-cover and full-cover positions.
- XCOM 2 cars can catch fire when damaged and explode, often on the following turn. Whether every XCOM 2 car provides full cover, and the exact car HP, explosion damage and radius, are **UNVERIFIED**.
- XCOM 2 has no equivalent set of player-controlled travel vehicles, so the vehicle values below are new tuning. All vehicle numbers (approved 2027-01-01) are **CHANGE — adds scarce transport, noise and scavenging to travel and missions**.

## Vehicle values (approved 2027-01-01)

Seats include the driver or rider. Hand carts are pulled by a walking survivor.

| Vehicle | Tiles per AP | Seats | Cargo slots | Noise radius | HP | Cover |
|---|---:|---:|---:|---:|---:|---|
| Old car | 20 | 4 | 6 | 24 | 12 | Full |
| Old truck | 18 | 3 | 12 | 26 | 16 | Full |
| Old motorcycle | 22 | 2 | 1 | 24 | 6 | Half |
| Bicycle | 16 | 1 | 1 | 2 | 4 | None |
| Horse | 18 | 1 | 3 | 3 | 8 | Half |
| Hand cart | 10 | 0 | 6 | 3 | 5 | Half |
| Animal-drawn wagon | 14 | 2 | 10 | 4 | 10 | Full |

## Approved details (2027-01-01)

- **Movement and capacity:** use the vehicle table for travel and hauling on both layers; boarding or leaving costs 1 AP, and the driver or rider spends their own AP to move the vehicle, its passengers and its cargo.
- **Noise and supplies:** engines are loud (noise radius 24–26 tiles), while bicycles, horses and carts are quiet (2–4); Wits searches scavenge fuel and horse feed, engines use 1 fuel per 100 tiles traveled, horses use 1 feed per campaign day, and a vehicle without its required supply cannot move.
- **Damage and cover:** use the vehicle HP and cover values; cars, trucks and animal-drawn wagons give full cover, motorcycles, horses and hand carts give half cover, and bicycles give none; use the cover modifiers in combat.md. At 0 HP, a vehicle is disabled, and occupants step onto adjacent free tiles.
- **Zombies:** cars and trucks can run over walkers, dealing 4 damage to each and taking 1 damage per walker; they stop before a group if moving forward would hit 3 walkers in one move, and other vehicles must stop or go around any walker.
- **Dead modern cars:** give full cover, have 12 HP and can be searched for 1 AP using Wits to scavenge supplies, including fuel; if destroyed while still containing fuel, they explode for 4 damage within 1 tile and make noise heard within 27 tiles, while an emptied car leaves cover destroyed without exploding.
- **Finding and repairing:** rare usable vehicles are found in garages or barns through Wits searches; some are found disabled and can be repaired for 1 AP and 2 scavenged materials with a Wits action roll; a strong hit or weak hit restores 6 HP, and a miss fails. Dead modern cars cannot be repaired into usable vehicles.

## References

- [XCOM Wiki: Cover (XCOM 2)](https://xcom.fandom.com/wiki/Cover_(XCOM_2)).
- [Arqade: How do I predict when a car will blow up?](https://gaming.stackexchange.com/questions/255050/how-do-i-predict-when-a-car-will-blow-up).
- [Arqade: XCOM 2 explosive environment objects](https://gaming.stackexchange.com/questions/261027/what-kinds-of-explosive-environment-objects-are-there-and-what-are-their-attribu).
