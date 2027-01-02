# Tactical combat (first-pass draft)

Whole-game overview: [design.md](design.md).

> Status: combat decisions and details approved 2027-01-01. Data: [combat.json](combat.json).

- **Labels:** **XCOM 2** = retained reference value; **Ironsworn** = Ironsworn reference value; **CHANGE** = deliberate change or new rule, with a short reason; **UNVERIFIED** = not confirmed; **PROPOSAL** = awaiting player approval.
- Survivor stats, supplies, panic, searches, barricades, bites, bleed-out, permadeath and reanimation: see [soldiers.md](soldiers.md) and [soldiers.json](soldiers.json). Vehicle movement, noise, cover and explosions: see [vehicles.md](vehicles.md) and [vehicles.json](vehicles.json). These rules are not repeated here.
- Scale: 1.5 m tiles. Distances below are in tiles.

## Decisions (2027-01-01)

1. Movement follows XCOM 2, including AP, tiles, cover positioning and overwatch triggers; attack resolution uses Ironsworn action rolls instead of XCOM hit percentages.
2. Approved all eight combat proposals; see Approved details (2027-01-01).
3. A bite means certain death on the existing fatal timeline. Remove the Iron bite roll. When a survivor misses the Edge defense roll against a walker, roll d100 on the walker Pay the Price table; the Bitten range increases by 10 for each adjacent walker beyond the first. A weak hit on defense takes half damage and never causes a bite.
4. Drop Will entirely: remove it from derived stats, the Heart +5 Will bonus, and anything else referencing Will. Keep the stress system exactly as it is.
5. Women's bonus changes from +5 Will to +1 Heart. Heart may go above the 3 starting range from this, the same as the background bonus; the stat cap remains 5. Men's +1 HP, +1 Mobility and both re-roll rules stay unchanged.
6. Drop Stamina entirely: only action points limit dashing and melee. Remove stamina pools, costs, recovery, and fatigue-from-stamina rules.

## Attack resolution

- **Ironsworn:** roll **1d6** as the action die and add the relevant stat and any adds (bonuses or modifiers). The action score is capped at **10**, as confirmed in the [Ironsworn System Reference Document](https://tedtschopp.github.io/Ironsworn-SRD/Ironsworn%20SRD.html).
- Compare the action score separately with **two d10 challenge dice**. The action score must be greater than a challenge die; ties go to the challenge dice.
  - **Strong hit:** greater than both challenge dice.
  - **Weak hit:** greater than one challenge die.
  - **Miss:** greater than neither challenge die.
- **Ironsworn:** matching challenge dice indicate a possible twist or complication. The approved use of matching challenge dice in this game is listed below.
- The XCOM hit-percentage system is removed from attacks. Movement, AP, cover positioning and overwatch triggers remain.

## XCOM 2 baseline for movement and damage

### Action points and movement

- Each survivor has **2 AP**. A move costs **1 AP**; dashing uses both AP and ends the turn. Firing and overwatch end the survivor's turn unless an ability says otherwise. Reloading costs **1 AP** and does not end the turn. (**XCOM 2**, per the [XCOM 2 turn wiki](https://xcom.fandom.com/wiki/Turn_(XCOM_2)); the exact number of tiles moved per Mobility point is **UNVERIFIED**.)

### Cover positioning

- Retain XCOM 2 cover positioning: a survivor next to cover can use half cover or full cover, and an attacker outside the protected angle flanks that survivor.
- The XCOM 2 percentage values for cover defense, flanking critical chance and height advantage are no longer used for attacks. Approved Ironsworn modifiers are listed below.

### Damage and armor

- **XCOM 2:** armor reduces incoming damage by the armor value (**UNVERIFIED** minimum damage). No starting survivor armor is specified in the soldier draft.

**XCOM 2** conventional weapons, used as initial reference values:

| Weapon | Damage range | Critical bonus damage | Magazine |
|---|---:|---:|---:|
| Rifle | 3–5 | +2 | 4 |
| Pistol | 2–3 | +1 | 4 (**APPROVED 2027-01-01**; see below) |
| Shotgun | 4–6 | +3 | 4 |
| Hunting/sniper rifle | 4–6 | +2 | 3 |

- XCOM 2's conventional pistol has a magazine value of **99**, effectively not needing reloads. Its use here with finite ammunition follows the approved ammo details below.

### Overwatch and concealment

- **XCOM 2:** overwatch fires at the first hostile unit that moves into view and range, and lasts until it triggers or the next turn begins. Resolve the triggered shot with an Ironsworn action roll; approved overwatch modifiers are listed below.
- **XCOM 2-style concealment:** missions can begin with the squad concealed. Concealment breaks when an enemy detects a survivor or the squad makes an overt attack (**XCOM 2**; exact detection rules **UNVERIFIED**). Use the survivor detection values and Shadow modifiers in the soldier files. **XCOM 2** base soldier detection radius is **9**.

## Existing survivor and world rules

- Apply the soldier files for derived stats, healing, panic, bites and infection, bleed-out, permadeath, and reanimation. Every survivor is permanently lost on death or when left behind; every dead human reanimates unless the brain is destroyed.
- Use existing noise values for searching, doors and movement from [soldiers.md](soldiers.md), and for engines and explosions from [vehicles.md](vehicles.md). Dead modern cars provide the cover and loot defined in the vehicle files.

## Approved details (2027-01-01)

- All items below are **APPROVED 2027-01-01** and are **CHANGE — adapts Ironsworn action rolls and adds scarcity, noise, walkers and hostile survivors**. Rifle, pistol and shotgun unsuppressed noise radii reuse **XCOM 2** weapon sound-range config values; XCOM 2's conventional sword sound range is **8**, reduced here to make melee the quiet option.
- **Attack stats and outcomes:** guns use Edge, melee uses Iron, and a concealed attack against an unaware target may use Shadow instead; a strong hit deals normal weapon damage, a weak hit deals 1 damage (graze) and breaks concealment, and a miss deals no damage. Matched challenge dice turn a strong hit into a critical hit adding the weapon's critical damage; apply armor after determining damage.
- **Modifiers:** add −1 for half cover, −2 for full cover, +1 when flanking, and +1 for height advantage; overwatch gives −1, or −2 against a dashing target. Range: shotguns +1 at 1–4 tiles and −2 beyond 10; rifles and pistols −1 beyond 15; hunting rifles −1 at 1–4 and +1 beyond 15; melee ignores cover and range modifiers.
- **Enemy attacks:** the targeted survivor rolls Edge when an enemy or walker attacks, with +1 for half cover and +2 for full cover against the attacker. A strong hit avoids the attack; a weak hit takes half damage rounded up and never causes a bite. A miss against a walker uses the walker Pay the Price table; a miss against a human enemy takes full damage. Human enemies use the same defense roll with a default Edge of 2.
- **Soldier update:** soldiers.md and soldiers.json now use Edge and Iron directly in action rolls, replacing Edge +3 gun Aim and Iron +3 melee Aim. At Wits 3+, there is no overwatch penalty. Other soldier checks have been converted to Ironsworn action rolls.
- **Ammo and melee:** every firearm shot consumes 1 shot from the survivor's carried ammunition (1 ammo pack = 4 shots); reloading for 1 AP transfers carried shots into the weapon, and an adjacent melee attack costs 1 AP, ignores cover and deals 3 damage plus Iron bonuses.
- **Noise and hordes:** unsuppressed pistol shots have radius 15, rifles 27 and shotguns 30; suppressed shots have radius 8; reuse the soldier draft's dash 6, melee 2 and forced-door 12, plus other existing soldier and vehicle noise values. Suppressed and melee attacks preserve concealment unless an enemy hears the noise or detects the attacker. Hordes: if any noise of radius 20 or more occurs during a player turn, warn the player and bring 3 walkers from the nearest map edge at the end of the following player turn, heading toward that noise; limit hordes to 1 per 3 turns and 2 per mission.
- **Walkers and brain kills:** walkers have 4 HP, move 6 tiles per zombie turn and attack any nearby living human; they first pursue the nearest human they see, otherwise path to the most recent noise they heard, and if neither applies they wander up to 2 tiles. Grabbed survivors cannot move; the survivor or an adjacent ally can break the grab for 1 AP. On its next turn, a walker holding a survivor attacks normally, resolved with the same defense roll. Multiple walkers surround the same target from free adjacent tiles. Brain kills: a killing critical hit, Marksman Headshot or Stalker Silent Takedown destroys the brain; any other lethal hit leaves a corpse that reanimates using the existing soldier rule unless an adjacent survivor destroys its brain.
- **Human enemies and turn order:** use player → human enemies → walkers each round. Human enemies use the rookie baseline stats and a pistol or rifle, take cover, flank exposed targets, reload when empty, use overwatch when they have no good shot, and investigate heard noise; their gunfire creates the same noise as the player's.

## Walker Pay the Price (approved 2027-01-01)

- When a survivor **misses** the Edge defense roll against a walker attack, roll **d100** and apply the single listed outcome. If the survivor has nothing to drop or lose for that outcome, nothing is lost.
- Weak hit on defense against a walker: take **1 damage**; never a bite.

| d100 | Outcome |
|---|---|
| 01–10 | Bitten: fatal infection, following the existing timeline in soldiers. |
| 11–20 | Gain 10 stress. |
| 21–30 | Lose 1 carried ammo pack; if carrying none, lose 1 carried item. |
| 31–50 | Grabbed by the attacking walker; cannot move until freed. |
| 51–65 | Knocked prone; spend 1 AP to stand up. |
| 66–80 | Drop held weapon on the survivor's current tile. |
| 81–100 | Take 2 damage. |

- Low rolls are worst (reversed 2027-01-01). Bite range widens by **+10 for each adjacent walker beyond the first**, counting the attacking walker: 1 walker = 01–10 (10%); 2 = 01–20 (20%); 3 = 01–30 (30%), and so on, up to 01–100. The expanding bite range replaces the lower part of the other outcomes.
- A bite means certain death; use the existing fatal infection timeline in [soldiers.md](soldiers.md).
