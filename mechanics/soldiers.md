# Soldiers (first-pass draft)

Whole-game overview: [design.md](design.md).

> Status: draft for player review. Only the decisions and approved details listed at the end are settled. Data: [soldiers.json](soldiers.json).

- The squad consists of ordinary civilians, as in [story/campaign.md](../story/campaign.md): nurse, mechanic, coach, delivery driver and neighbors.
- Scale from the project brief: 1.5 m tiles, 2 m soldiers, buildings of 2–4 storeys (**UNVERIFIED** against XCOM 2). Distances are in tiles.
- **Labels:** **XCOM 2** = retained reference value; **CHANGE** = deliberate change or new rule, with a short reason; **Ironsworn** = Ironsworn reference value; **UNVERIFIED** = not confirmed. Section labels cover every number in that section unless an exception is given.
- The brief describes a post-EMP world; the story draft describes a gradual collapse. These rules use manual tools and work for either.

## Base human

- Every newcomer keeps the XCOM 2 rookie stats below as the underlying baseline. Five character stats add small bonuses to them. Civilian backgrounds give +1 to one relevant starting stat; backgrounds do not affect class assignment.

| Core stat | Value | Label |
|---|---:|---|
| HP | 5 | XCOM 2 |
| Mobility | 12 | XCOM 2 |
| Aim | 65 | XCOM 2 — reference only; superseded by Ironsworn action rolls |
| Defense | 0 | XCOM 2 — reference only; superseded by Ironsworn action rolls |
| Dodge | 0 | UNVERIFIED — Soldier config omits Dodge; assumed 0; reference only |
| Crit chance | 0 | XCOM 2 — reference only; critical hits use matching challenge dice |
| Sight radius | 27 | XCOM 2 |
| Detection radius | 9 | XCOM 2 — soldier detection radius, reused as the base distance at which enemies detect a concealed survivor |
| Action points | 2 | UNVERIFIED |
| Utility slots | 1 | XCOM 2 |
| Backpack slots | 3 | XCOM 2 |
| Original Hacking (removed) | 5 | XCOM 2 — reference only; Wits covers searching and lockpicking |
| Original Strength | 0 | XCOM 2 — reference only; Iron covers carrying and forcing doors |

- The character sheet shows the five character stats and the underlying HP and Mobility. The base Aim, Defense, Dodge and critical-chance values above are retained only as XCOM 2 references; attacks and checks use Ironsworn action rolls as described in [combat.md](combat.md).

## Character sheet stats

- The character sheet uses the five Ironsworn stats: **Edge, Heart, Iron, Shadow and Wits**. Starting spread: **3, 2, 2, 1, 1** (**Ironsworn**). In Ironsworn, each stat has a value from **1 to 3** (**Ironsworn**).
- The XCOM 2 rookie stats remain underneath as the baseline and reference; character stats feed Ironsworn action rolls directly and add small bonuses to Mobility.
- Exact bonuses and the effects below are **APPROVED 2027-01-01**; see **Approved details**. Ironsworn bonuses in this game are **CHANGE — Ironsworn adds stats directly to dice rolls; here they modify XCOM 2-style stats and actions.**

| Stat | Covers | Effect of each point |
|---|---|---|
| **Edge** | Movement and firearms | Uses Edge directly for firearm action rolls; +1 Mobility per 2 Edge, rounded down. |
| **Heart** | Composure and resisting panic | Used directly for Heart action rolls. |
| **Iron** | Melee combat, carrying and forcing doors | Uses Iron directly for melee action rolls; +1 melee damage at Iron 3 and 5. +1 backpack slot per Iron. Force a locked door for 1 AP with an Iron action roll. |
| **Shadow** | Quiet movement and concealment | Reduces dash, melee and forced-door noise by 10%, and reduces enemy detection distance against this concealed survivor by 1 tile. Does not quiet firearms. |
| **Wits** | Spotting, building, healing and searching | +2 sight tiles and +1 hidden-enemy spotting tile, from a base spotting range of 6. At Wits 3+, no overwatch penalty. Searching, building and healing use Wits as described below. |

- **Survival effects:** values below retain the earlier draft's action rules, using the mapped character stat in place of a separate skill.
- Non-attack action rolls use the same dice as [combat.md](combat.md): a strong hit or weak hit succeeds, and a miss fails, unless stated otherwise.
- Searching a container or picking a mechanical lock costs 1 AP and uses a Wits action roll. Modifier: 0 for an ordinary cupboard, −1 for a locked cabinet, −2 for a safe. A failed search makes noise heard within 6 tiles.
- Barricading a door or window costs 1 AP and 1 material. Barricade HP = 3 + Wits. At base, roll a Wits action roll when crafting; a strong hit saves 1 material.
- An adjacent heal or stabilize costs 1 AP and 1 medical charge. Heal = 2 HP + Wits. Without a charge, attempt to stabilize with a Wits action roll at −1. XCOM 2's basic medikit heals **4 HP** with **1 charge** (**XCOM 2**).
- Only action points limit dashing and melee.
- Normal walking is quiet. Provisional dash, melee and forced-door noise radii are 6, 2 and 12 tiles before Shadow; reconcile these when combat is drafted. 

## Ranks, XP and progression

- **All numbers in this section, unless noted:** CHANGE — slow Ironsworn-scale progression uses missions rather than kills. **APPROVED 2027-01-01.**

- XCOM 2 reference: default progression uses kills, with the full XP system disabled in its config. Veteran thresholds are 1, 6, 12, 24, 38, 57 and 81 kills across Rookie to Colonel. Assists per kill: Ranger 4, Specialist 3, Sharpshooter and Grenadier 5.

| Rank | Total XP | HP gain | Class stat points | Free stat points | Unlock |
|---|---:|---:|---:|---:|---|
| Newcomer | 0 | 0 | 0 | 0 | — |
| Survivor | First completed mission | 1 | 1 | 0 | Random class; starting ability |
| Seasoned | 3 | 0 | 0 | 0 | Ability choice 1 |
| Veteran | 6 | 1 | 0 | 1 | — |
| Hardened | 9 | 0 | 0 | 0 | Ability choice 2 |
| Pillar | 12 | 1 | 0 | 1 | Ability choice 3 |

- After a newcomer's first completed mission (success or safe extraction), they become a Survivor regardless of XP. Their class is assigned randomly on first promotion, as in XCOM 2; it is neither chosen by the player nor determined by background.
- on first promotion, the assigned class gives +1 to its primary stat. At Veteran and Pillar, the player gives +1 to any stat. Maximum stat value: 5; if a class increase would exceed this, that point becomes free.
- XCOM 2 reference: a Ranger gains +1 HP on most promotions and +1 to +3 Aim per promotion; Here every class goes from 5 to 8 HP; attacks use the five character stats directly.

- XP (**APPROVED 2027-01-01**): XP comes only from completing goals (Minor 1, Major 2, Critical 3); see Approved details: goals. Kills, individual support actions and plain missions give no XP.
- Ranks use cumulative lifetime XP. The same earned XP can be spent on assets; spending it does not reduce rank progress.

## Classes and abilities

- **All numbers below, unless noted:** CHANGE — five civilian classes replace XCOM 2's Ranger, Sharpshooter, Grenadier, Specialist and Psi operative; ability values are new tuning
- Keep XCOM 2's two ability choices per tier: choose **one** at Seasoned, Hardened and Pillar. Players may mix branches.
- Class primary stats below are **APPROVED 2027-01-01**. Loadouts are provisional.

### Stalker

- **Reference:** Ranger. **Loadout:** Machete or knife; pistol. **Primary stat:** Shadow.
- **Starting ability — Silent Takedown (1 AP):** +2 to a melee action roll against an unaware enemy; if it kills, the attack makes no noise.

| Rank | Silent | Brawler |
|---|---|---|
| Seasoned | **Stay Hidden** (passive): Enemies' detection distance against this survivor is reduced by 1 additional tile. | **Heavy Hands** (passive): +1 melee damage. |
| Hardened | **Disappear** (1 AP): Once per mission, re-enter concealment if every enemy is more than 4 tiles away. | **Break Free** (1 AP): Escape a walker grab and deal 3 damage to that walker. |
| Pillar | **Ghost** (passive): A silent melee kill refunds 1 AP, once per turn. | **Bladestorm** (passive): Once per enemy turn, make a free melee attack against the first enemy that moves adjacent; costs no AP. |

### Marksman

- **Reference:** Sharpshooter. **Loadout:** Hunting rifle; pistol. **Primary stat:** Edge.
- **Starting ability — Aim Carefully (passive):** If this survivor has not moved this turn, gain +1 to firearm action rolls.

| Rank | Hunter | Scout |
|---|---|---|
| Seasoned | **Headshot** (2 AP): Firearm action roll at −1; deals +3 damage to walkers. | **Spotter** (1 AP): Mark 1 visible enemy; allies gain +1 to attack action rolls against it for 1 turn. |
| Hardened | **Death from Above** (passive): Once per turn, a firearm kill against a target on a lower storey refunds 1 AP. | **Quick Draw** (passive): Once per mission, a pistol shot does not end the turn. |
| Pillar | **Kill Zone** (1 AP): Once per mission, overwatch that can fire at up to 2 moving enemies; normal ammunition use. | **Sentinel** (passive): Once per mission, overwatch can trigger 1 additional time. |

### Medic

- **Reference:** Specialist (medical). **Loadout:** Pistol; medical kit. **Primary stat:** Heart.
- **Starting ability — Field Kit (passive):** Carry 2 medical charges instead of 1.

| Rank | Field care | Morale |
|---|---|---|
| Seasoned | **Extra Supplies** (passive): +1 medical charge per mission. | **Calm Down** (1 AP): Remove panic from an adjacent ally and reduce their stress by 20. 2 uses per mission. |
| Hardened | **Get Up** (1 AP): Once per mission, spend 1 medical charge to revive a bleeding-out ally with 2 HP; the ally gets 1 AP on their next turn. | **Reassuring Presence** (passive): Allies within 4 tiles gain +1 to Heart action rolls to resist panic. |
| Pillar | **Trauma Care** (passive): Allies healed by this medic subtract 1 day from post-mission wound recovery, minimum 0. | **Talk It Through** (passive): At base, once per day, reduce another survivor's stress by 15. |

### Survivalist

- **Reference:** Specialist (utility). **Loadout:** Crowbar; shotgun. **Primary stat:** Wits.
- **Starting ability — Rummage (passive):** +1 to search action rolls.

| Rank | Scavenger | Tinkerer |
|---|---|---|
| Seasoned | **Keen Eye** (passive): Reveals unsearched containers within 8 tiles. | **Noise Lure** (1 AP): Throw a mechanical lure up to 8 tiles; attracts walkers within 12 tiles for 2 turns. 2 uses per mission. |
| Hardened | **Deep Pockets** (passive): +2 backpack slots. | **Reinforced Barricade** (passive): Barricades built by this survivor gain +3 HP. |
| Pillar | **Lucky Find** (passive): A strong hit on a search yields 1 extra unit of the same supply. | **Master Craftsman** (passive): Crafting at base costs 1 fewer material, minimum 1. |

### Protector

- **Reference:** Grenadier (durability); replaces Psi with morale. **Loadout:** Axe; rifle. **Primary stat:** Iron.
- **Starting ability — Shove (1 AP):** Push 1 adjacent walker or human 1 tile away, freeing any ally grabbed by that target.

| Rank | Guardian | Leader |
|---|---|---|
| Seasoned | **Tough** (passive): +1 maximum HP. | **Encourage** (1 AP): 1 ally gains +1 to attack action rolls for 1 turn. 2 uses per mission. |
| Hardened | **Guard** (passive): Adjacent allies gain +1 to defense action rolls against ranged attacks. | **Second Wind** (1 AP): 1 adjacent ally gains 1 AP. 1 use per mission. |
| Pillar | **Unbreakable** (passive): Once per mission, a hit that would reduce this survivor to 0 HP leaves them at 1 HP. | **Rally** (1 AP): Once per mission, allies within 6 tiles stop panicking and reduce stress by 20. |

## Assets

- During the initial missions, characters can acquire Ironsworn-style assets: path, companion or combat talent cards whose abilities unlock over time.
- Assets are training. Some require gear to work; for example, a survivor may have medical training but still need a med kit.
- Assets add on top of the five randomly assigned classes: Stalker, Marksman, Medic, Survivalist and Protector.
- Leveling is slow, following Ironsworn.
- **Ironsworn reference (verified):** a new asset costs **3 XP** and an upgrade costs **2 XP**. Each asset has **3** abilities; usually the first is unlocked when acquired. Ironsworn characters start with **3** assets.
- **Ironsworn XP (verified):** XP mainly comes from **Fulfill Your Vow**. A strong hit gives 1 XP for a troublesome vow, 2 for dangerous, 3 for formidable, 4 for extreme and 5 for epic; a weak hit gives 0, 1, 2, 3 and 4 respectively. Separately, when a companion dies, the character gains **1 XP per marked ability** on that companion asset.
- **SUPERSEDED 2027-01-02 (now 3 starting assets; see Starting assets):** survivors start with 0 assets. During the initial missions, each can acquire 1 free asset by finding a trainer or learning during a mission; later assets are bought with XP.
- A new asset costs **3 XP** and unlocks its first ability; each of its two remaining abilities costs **2 XP** (**Ironsworn**).
- If required gear is missing, the survivor keeps the asset and its unlocked abilities, but cannot use those abilities until carrying the required gear.
- Any class can acquire any asset, without stat or class restrictions. Class abilities remain separate and are still granted by rank.
- **APPROVED 2027-01-01 — initial asset set.** These are new character options (**CHANGE** — adapted from Ironsworn to tactical survivor gameplay; XCOM 2 classes provide fixed ability trees). Each row lists the initial ability followed by two upgrades.

| Asset | Type | Required gear | Abilities (initial → upgrades) |
|---|---|---|---|
| Field Medicine | Path | Med kit | Heal an adjacent ally for +1 HP → Stabilize without consuming a charge, once per mission → Revive a bleeding-out ally |
| Carpentry | Path | Toolbox | Build a reinforced barricade → Repair a barricade → Build a barricade using fewer materials |
| Scavenger | Path | None | Bonus to search checks → Spot nearby unsearched containers → Chance to find extra supplies |
| Hunter | Combat talent | Rifle | Bonus to aimed rifle shots → Mark a visible enemy for allies → Improved rifle overwatch |
| Brawler | Combat talent | Melee weapon | +1 to melee action rolls → Push an adjacent enemy → Free melee attack against an approaching enemy |
| Infiltrator | Path | None | Reduce movement noise → Remain harder to detect → Re-enter concealment after leaving enemy sight |
| Dog | Companion | None | Warn of nearby hidden walkers → Locate nearby supplies → Distract an enemy |

- Some assets need replenishing consumables, acquired by scavenging during missions. Medical assets consume medicine or medical supplies; the Marksman class and Hunter asset consume ammunition. Details are listed under **Approved details: supplies (2027-01-01)**.

## Goals

- Each character starts with a **personal goal**, such as a parent retrieving their child.
- After that, each character works toward a **shared community goal**, such as a medic obtaining a med kit and extra supplies.
- Goals are played as side stories. Different goal levels award different amounts of XP. Goal and side-story content belongs to the story writer.
- **Ironsworn reference (verified):** five levels award XP on full completion: troublesome **1**, dangerous **2**, formidable **3**, extreme **4**, epic **5**. These names are reference only; the game uses its own goal terminology. Approved levels are listed under **Approved details: goals (2027-01-01)**.

## Wounds and recovery

- **All numbers below, unless noted:** CHANGE — shorter, predictable recovery keeps a small civilian roster playable
- Severity uses the lowest HP reached during the mission, even if the survivor was healed afterward, as in XCOM 2. Wounded survivors cannot deploy.

| Lowest HP | XCOM 2 recovery (reference) | Draft recovery |
|---|---|---|
| 76–99% | 1–8 days | 1–2 days |
| Above 50%, below 76% | 3–15 days | 2–4 days |
| Above 20%, up to 50% | 5–25 days | 4–6 days |
| 20% or less | 8–31 days | 7–9 days |

- Undamaged survivors need 0 days. Spend 1 medicine at base to shorten a wound by 2 days, once per wound. XCOM 2 day ranges are the first table on StrategyWiki; that page also lists a second, different table.

## Stress and trauma

- **All numbers below, unless noted:** CHANGE — persistent stress and trauma suit the civilian survival tone
- Persistent **stress** runs from 0 to 100.
- XCOM 2 reference: on Veteran, a badly wounded soldier can become Shaken with a 25% chance and recovers after 2 missions. WotC instead makes soldiers Tired or Shaken; a third-party analysis gives 8–12 and 14–20 recovery days (**UNVERIFIED** against config).
- Stress gains: +5 per completed mission, +5 per damaging hit, +25 for witnessing an ally's death, +15 for the survivor's first human kill, +20 when bitten, +10 for seeing a former squadmate reanimate. Reductions: −5 per rescued civilian and −10 per day resting at base.
- Panic check after taking damage, witnessing an ally's death, being bitten, or killing a human for the first time: **Heart action roll**, with **−1 at 50+ stress**. A strong hit or weak hit resists panic; a miss causes panic.
- **Exception:** panic duration of **1 turn** is retained from **XCOM 2**. Panicking survivors take **−2 to attack action rolls**. A panicking survivor randomly freezes, flees toward cover, or fires at the nearest visible enemy. Panicked gunfire still attracts walkers.
- At 50+ stress: −1 to attack action rolls. At 80+: traumatized and unable to deploy until stress falls below 50.
- After witnessing an ally's death, make a Heart action roll; a miss adds a random lasting trauma, maximum 2: **Jumpy** (−1 to attack action rolls), **Nightmares** (5 less stress removed per rest day), or **Grief** (−1 to panic action rolls). One trauma trait clears after 7 consecutive rest days at base.

## Bites and infection

- **All numbers below, unless noted:** CHANGE — new Walking Dead infection rules; XCOM 2 has no equivalent
- A survivor can only be bitten through the Bitten outcome of the walker Pay the Price table in [combat.md](combat.md), after missing the Edge defense roll against a walker. A weak hit on defense never causes a bite.
- A bite means certain death. There is no cure, and healing does not cure infection. See **Approved details** for the timeline.

## Bleed-out, death and reanimation

- **All numbers below, unless noted:** CHANGE — gives civilians a fair chance of rescue while keeping every loss permanent
- On reaching 0 HP, make a **Heart action roll**, with **−1** if the attack was a critical hit. A strong hit or weak hit means the survivor bleeds out; a miss means the survivor dies immediately.
- **Exceptions:** a bleeding-out survivor dies after **3 turns**, and a stabilized survivor remains unconscious at **1 HP**, as in **XCOM 2**. The XCOM 2 config value is BLEEDINGOUT_TURNS=4; that this counter corresponds to 3 playable turns is **UNVERIFIED**.
- Stabilize before the timer expires, or revive with the Medic's Get Up ability. Carrying a downed ally reduces the carrier's Mobility by 4. A survivor who goes down a second time in the same mission dies immediately.
- **Permadeath:** always applies; dead survivors never return. Every squadmate left behind on extraction is lost permanently. The squad can recover a dead member's gear by looting the body; otherwise it is lost.
- **Reanimation:** every dead human reanimates, whether bitten or not, unless the brain is destroyed. Destroying the brain prevents reanimation. See **Approved details** for timing and the action used.

## XCOM 2 references

- Community copy of XCOM 2 config files: [russgray/xcom2-config](https://github.com/russgray/xcom2-config), including character stats, classes, game core, game data and XP data.
- [StrategyWiki: XCOM 2 Tactical](https://strategywiki.org/wiki/XCOM_2/Tactical) — wounds and bleed-out.
- [XCOM Wiki: Hit Points](https://xcom.fandom.com/wiki/Hit_Points_(XCOM_2)) — bleed-out chance and stabilization.
- [Overwatch (XCOM 2)](https://xcom.fandom.com/wiki/Overwatch_(XCOM_2)) — reaction-fire multiplier.
- [WotC fatigue analysis](https://vigaroe.com/Analyses/XCOM2/Fatigue) — fatigue durations.
- [Ironsworn System Reference Document](https://tedtschopp.github.io/Ironsworn-SRD/Ironsworn%20SRD.html) — five stats, starting range and starting spread; assets, experience and advancement.


## Starting assets (approved 2027-01-02)

- Every survivor starts with **3 assets**: (1) sex (Man or Woman), (2) occupation or hobby, (3) other. This replaces the earlier 0-starting-assets rule.
- **Slot rules (decided 2027-01-02):** (1) picking male or female gives the Man or Woman card automatically; (2) the chosen trade or hobby gives its card; (3) the third slot is open, and the player picks any asset.
- Every asset card is adapted from an existing **Ironsworn: Starforged** asset, keeping its three abilities in order. Ability 1 is unlocked; abilities 2 and 3 cost 2 XP each. Starforged momentum is replaced with "+1 on your next roll"; legacy-track ticks are dropped.
- The sex asset card is the only difference between men and women; the earlier +1 Iron / +1 Heart bonus and once-per-mission re-rolls were dropped (2027-01-02).

### MAN (adapted from Starforged Brawler)
1. When you make a melee move to disarm, trip, shove, grapple or stun a foe, add +1 to your Iron roll. On a hit, take +1 on your next roll.
2. Once per mission, when you make a melee attack in close quarters, choose one before rolling. Aggressive: a weak hit counts as a strong hit. Defensive: a miss counts as a weak hit.
3. When you open a fight already adjacent to a foe, a hit also costs them 1 AP on their next turn. On a strong hit with a match, they are stunned and you take +2 on your next roll.

### WOMAN (adapted from Starforged Empath)
1. When you read the intent or emotions of a nearby person, roll Heart. Strong hit: learn something useful about them, take +2 on your next roll, and add +1 when dealing with them this scene. Weak hit: take +1 on your next roll. Miss: you uncover a troubling motive and something goes wrong (Pay the Price).
2. As above, and on a hit you may also nudge their attitude, such as making a hostile person hesitate for a turn.
3. When you calm someone's distress by connecting with them, roll Heart. On a hit, take +1 on your next roll; if they are an ally, they lose 20 stress.

### GEARHEAD (occupation/hobby: mechanic; adapted from Starforged Gearhead)
1. When you craft, repair, repurpose or modify gear or a vehicle, add +1; on a hit, take +1 on your next roll.
2. When you study or take apart a machine to learn about it, re-roll any dice. On a match, you find a hidden use or danger.
3. With a couple of hours at base, roll Wits to rig a one-off device. On a hit it is ready; the first time you or an ally use it, the roll is an automatic strong hit.

### HEALER (occupation: nurse or doctor; adapted from Starforged Healer)
1. When you give medical care, add +1. If treating someone else, on a hit take +1 on your next roll or remove 10 stress from them.
2. When you examine wounds or a body, add +1; on a hit, take +1 on your next roll.
3. Once per day at base, spend 1 medicine and roll only your action die: on 1–4 everyone hurt heals 1 HP; on 5–6 they heal 2.

### SCAVENGER (occupation/hobby; adapted from Starforged Scavenger)
1. When you search a wreck, ruin or abandoned house, add +1; on a hit, take +1 on your next roll. On a strong hit with a match, you find something rare.
2. When you cobble together a makeshift tool or weapon, add +1 to rolls using it. If you roll a 1 on the action die with it, it breaks.
3. When you check your supplies, roll Wits; on a hit, take +1 on your next roll.

## Starting gear

- **Starting gear (approved 2027-01-01):** survivors, including founders, start with no gear; all gear is found during play. Starting assets: see Starting assets (3 assets).

## Sex differences (revised 2027-01-02)

- Men and women differ only through their starting sex asset card (Man = Brawler, Woman = Empath; see Starting assets). The earlier stat bonuses and re-rolls are dropped.

## Decisions (2027-01-01)

1. Class is assigned randomly on first promotion, like XCOM 2; it is not chosen by the player or determined by background.
2. Backgrounds give small starting bonuses (+1 to one relevant stat, translated as approved below).
3. Bites are always fatal, with no cure.
4. Every dead human reanimates, bitten or not, unless the brain is destroyed.
5. Permadeath always applies; squadmates left behind on extraction are lost permanently.
6. The character sheet uses the five Ironsworn stats — Edge, Heart, Iron, Shadow and Wits — with starting spread 3, 2, 2, 1, 1. Edge covers movement and firearms; Iron covers melee, carrying and forcing doors; Shadow covers concealment; Wits covers spotting, building, healing and searching; Heart covers composure. XCOM 2 rookie HP, Aim, Mobility, Defense and Dodge remain underneath as the baseline and reference.
7. Characters can acquire Ironsworn-style assets during the initial missions; assets are like path, companion or combat talent cards, with abilities unlocked over time.
8. Assets are training, and some require gear to work; for example, medical training requires a med kit.
9. Keep the five randomly assigned XCOM-style classes (Stalker, Marksman, Medic, Survivalist, Protector); assets add on top of classes.
10. Leveling is slow, like Ironsworn, and uses Ironsworn XP as a reference while retaining the existing XCOM rank structure where possible.
11. Approved all seven asset and XP proposals; see Approved details: assets and XP (2027-01-01).
12. Approved all five supply proposals; see Approved details: supplies (2027-01-01).
13. Approved all five goal proposals; goal XP replaces per-mission XP. See Approved details: goals (2027-01-01).
13. Some assets and classes need replenishing consumables acquired by scavenging during missions; for example, medical assets consume medicine or medical supplies, and the Marksman class and Hunter asset consume ammunition.
14. Each character starts with a personal goal, such as a parent retrieving their child or an adult stuck at an office getting home first.
15. After completing their personal goal, each character supports building the community by completing missions toward a shared community goal, such as a medic obtaining a med kit and extra supplies.
16. These are called goals and are played as side stories; they are not called vows and do not use Ironsworn vow terminology.
17. Goals and side stories have different levels, and different levels award different amounts of XP.
18. Converted to Ironsworn action rolls per combat decision (2027-01-01)
19. A bite means certain death on the existing fatal timeline. Remove the Iron bite roll. When a survivor misses the Edge defense roll against a walker, roll d100 on the walker Pay the Price table; the Bitten range increases by 10 for each adjacent walker beyond the first. A weak hit on defense takes half damage and never causes a bite.
20. Men get +1 HP, +1 Mobility and a once-per-mission d6 re-roll on Iron or Edge; women get +1 Heart and a once-per-mission d6 re-roll on Heart or Wits.
21. Survivors, including founders, start with no gear and 0 assets (assets superseded 2027-01-02: now 3); gear is found during play and 1 free asset is earned in early missions.
22. Drop Will entirely: remove it from derived stats, the Heart +5 Will bonus, and anything else referencing Will. Keep the stress system exactly as it is.
23. Women's bonus changes from +5 Will to +1 Heart. Heart may go above the 3 starting range from this, the same as the background bonus; the stat cap remains 5. Men's +1 HP, +1 Mobility and both re-roll rules stay unchanged.
25. Men's bonus changes from +1 HP and +1 Mobility to +1 Iron (may exceed the 3 starting range; cap 5), matching women's +1 Heart. Both re-roll rules stay unchanged.
24. Drop Stamina entirely: only action points limit dashing and melee. Remove stamina pools, costs, recovery, and fatigue-from-stamina rules.
26. (2027-01-02) Survivors start with 3 assets (sex, automatic; trade/hobby; third open, player's choice), all adapted from existing Starforged assets; Man = Brawler, Woman = Empath; the earlier sex stat bonuses and re-rolls are dropped, so the cards are the only difference.

## Approved details (2027-01-01)

- **Background bonuses:** +1 to one relevant stat per background, previously +1 to one relevant skill. The translation to the five stats is listed under **Approved details**. **CHANGE — distinguishes civilians while keeping the rookie baseline underneath.**
- **Bite timeline:** death after 3 campaign days, consistent with the story's few days of fever. Day 0: no symptoms; day 1: −1 to attack action rolls and −2 Mobility; day 2: −2 to attack action rolls and −4 Mobility; day 3: death, skipping bleed-out. Further bites do not reset the timer. **CHANGE — new infection timing; XCOM 2 has no equivalent.**
- **Reanimation timing and prevention:** rise after 2 zombie turns. An adjacent survivor can destroy a corpse's brain for 1 AP, making no noise (0 radius); the same prevention is available at base. **CHANGE — new reanimation timing and action; XCOM 2 has no equivalent.**

## Approved details (2027-01-01)

- All details below are **CHANGE — needed to translate the character sheet to the five Ironsworn stats**.
- **Derived-stat bonuses:** Edge is used directly for firearm action rolls, and every 2 Edge gives +1 Mobility; Iron is used directly for melee action rolls; Heart is used directly for Heart action rolls. HP, Defense and Dodge get no direct stat bonus.
- **Other action effects:** retain the earlier draft's per-point survival-action values, applying each full stat to the actions it covers; these are listed in the character sheet section.
- **Stat assignment:** the player arranges 3, 2, 2, 1, 1 across the five stats, as in Ironsworn, rather than assigning them randomly.
- **Class boosts:** each class gives +1 to one stat on first promotion: Stalker Shadow, Marksman Edge, Medic Heart, Survivalist Wits, Protector Iron.
- **Background bonus:** add the approved +1 after arranging the starting stats, even if this raises a stat above 3: Nurse +1 Wits, Mechanic +1 Wits, High-school coach +1 Iron, Delivery driver +1 Edge.
- **Progression:** the player chooses +1 to any stat at Veteran and at Pillar; other promotions give no free stat points. Stats are capped at 5, and a class increase above that cap becomes a free point.

## Approved details: assets and XP (2027-01-01)

- All details below are **APPROVED 2027-01-01**. They are **CHANGE — adapts Ironsworn assets and slow progression to the existing soldier classes**, except asset costs, which retain **Ironsworn** values.
- **Sample assets and gear:** use the seven-asset sample in the Assets section; Field Medicine needs a med kit, Carpentry a toolbox, Hunter a rifle, and Brawler a melee weapon, while Scavenger, Infiltrator and Dog need no gear.
- **Missing gear:** keep the asset and its unlocked abilities, but disable its abilities until the survivor carries the required gear.
- **Starting and initial assets (superseded 2027-01-02: now 3 starting assets):** survivors start with 0 assets; during the initial missions, each can acquire 1 free asset by finding a trainer or learning during a mission, after which assets are bought with XP.
- **XP costs:** spend 3 XP to acquire an asset with its first ability, and 2 XP to unlock each of its two remaining abilities, as in Ironsworn.
- **XP sources (superseded 2027-01-01 by goal XP):** each returning survivor earns 1 XP for a completed mission, or 2 XP for a major campaign mission; no XP comes from kills or individual support actions, and a failed extraction gives 0 XP.
- **Ranks:** keep the six ranks and their existing rewards, switching to cumulative lifetime XP thresholds of 0 / first completed mission / 3 / 6 / 9 / 12; spending XP on assets does not reduce rank progress, and the existing XP awards are replaced.
- **Classes and assets:** any class can acquire any asset, without stat or class restrictions; class abilities remain separate and are still granted by rank as before.

## Approved details: supplies (2027-01-01)

- All items below were approved by the player on 2027-01-01. They are **CHANGE — limited supplies replenished through missions make scarcity and scavenging matter**.
- **Consumers:** Medic class healing and Field Medicine consume medicine; every firearm attack, including those by Marksmen and Hunters, consumes ammunition. Med kits, toolboxes and weapons remain reusable, and Carpentry continues to use the existing barricade materials.
- **Uses:** 1 medicine unit powers 1 heal, stabilize or revive, while Field Medicine retains its once-per-mission charge-free stabilization; 1 ammo pack provides 4 firearm shots.
- **Tracking:** keep a squad stockpile at base and distribute supplies before missions to individual survivors, with each survivor carrying their own medicine and ammunition; unused carried supplies persist between missions.
- **Restocking:** each successful Wits-based search yields 1 medicine unit from a medical container or 1 ammo pack from an ammunition container, with existing Scavenger and Survivalist search bonuses still applying; supplies are not automatically refilled between missions.
- **When out:** the survivor cannot use an action that requires the missing supply until restocked, but keeps the asset or class ability and can use other actions, such as melee or the existing attempt to stabilize without medical supplies.

## Approved details: goals (2027-01-01)

- All items below were approved by the player on 2027-01-01. They are **CHANGE — goals and side stories become a source of slow, variable XP**.
- **Levels and XP:** use 3 levels — Minor (1 XP), Major (2 XP) and Critical (3 XP) — simpler than Ironsworn's five levels, which give 1 / 2 / 3 / 4 / 5 XP.
- **XP relationship:** goal XP replaces the existing flat 1 XP per mission and 2 XP per major mission; personal-goal XP goes only to its character, shared-goal XP goes to every surviving contributor, and all goal XP counts toward both spendable XP and lifetime-XP ranks at the existing thresholds.
- **Progress:** complete 1 / 3 / 5 goal steps for Minor / Major / Critical goals, with at most 1 step per goal per mission; completing the final step completes the goal and awards XP immediately, without a dice roll.
- **Shared goals:** every survivor who completes their personal goal can contribute to the same community goal, and progress made by any contributor counts toward that goal.
- **Death and failure:** a failed mission adds no progress but does not erase earlier progress, allowing a retry; if a character dies or is left behind permanently, their personal goal ends without XP, while their contributions to a shared goal remain.
