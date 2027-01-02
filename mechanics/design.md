# Game design overview (first-pass draft)

This is the whole game in one place. Unmarked rules summarize existing decisions and working rules; the detailed docs remain the source for those rules: [soldiers](soldiers.md), [combat](combat.md), [vehicles](vehicles.md) and [strategy](strategy.md). The strategy layer's daily map rules were working rules to revisit in playtesting. Everything marked **PROPOSED** is new and awaits the player's decision. Proposed numbers are also in [design.json](design.json). Story content belongs to [story/campaign.md](../story/campaign.md).

## 1. The game and its core loop

An EMP has knocked out the power. In a Boulder neighborhood, modern cars sit dead but intact, and houses were abandoned only recently. The player leads ordinary civilians who must search homes, yards and streets for whatever they need, while avoiding walkers drawn by noise and, later, other armed survivors. Nothing is plentiful: every shot uses ammunition, every loud shot can bring more of the dead, and every survivor who dies is gone for good.

The core loop repeats each day:

1. **Base day.** The community eats, wounded survivors recover, stressed survivors rest, and the player spends XP, repairs and crafts gear, and fortifies the house.
2. **Pick a mission.** On the area map, choose among expiring pins for goals, supplies, rescues or threats. Choose the squad, hand out supplies and choose how to travel.
3. **Mission.** Deploy concealed, search and fight quietly for as long as possible, complete the objective, and extract before the noise overwhelms the squad.
4. **Return, recover and build.** Bring back loot, vehicles and recruits. Settle wounds, stress, deaths, goal progress and promotions, then start the next day.

## 2. How the systems connect

### Creating a survivor

Everything is chosen on one screen ([prototype](../prototype/character-creation-onescreen.html)). The player gives the survivor a name, arranges 3, 2, 2, 1, 1 across Edge, Heart, Iron, Shadow and Wits, and picks a background, which adds +1 to one stat (for example, Mechanic +1 Wits).

Every survivor starts with three assets adapted from existing Ironsworn: Starforged assets:

1. **Sex, automatic:** male gives Man (Brawler); female gives Woman (Empath). This card is the only difference between men and women.
2. **Trade or hobby:** the chosen trade gives its card, such as Gearhead for an auto mechanic.
3. **Open choice:** the player picks any asset.

Survivors start with no gear and must find everything during play. Classes (Stalker, Marksman, Medic, Survivalist, Protector) are assigned randomly after the first completed mission, and assets add to the class.

### Missions

Maps are houses, yards and streets on 1.5 m tiles. Each survivor has 2 AP per turn for moving, shooting, melee, searching, healing, overwatch and barricading. Cover and movement follow XCOM 2.

- **Deploy.** The squad can begin concealed. **PROPOSED:** deploy up to 4 available survivors (XCOM 2's starting squad size, unverified), except in the solo intro. The intro house and every mission contain searchable gear so unarmed survivors can equip themselves.
- **Stay quiet.** Walking is silent. Melee is heard 2 tiles away, a dash 6, a failed search 6, a suppressed shot 8, a forced door 12, a pistol 15, a rifle 27 and a shotgun 30. Shadow reduces quiet-action noise and detection. Detection or an overt attack breaks concealment.
- **Enemies.** Each round goes squad, then human enemies, then walkers. Walkers have 4 HP and move 6 tiles, chasing what they see, then the latest noise. A noise of 20 or more brings 3 walkers the following turn, at most once per 3 turns and twice per mission. Human enemies take cover, flank, use overwatch and investigate noise, and their gunfire also attracts walkers.
- **Search.** Searching costs 1 AP and uses Wits. It supplies ammunition, medicine and other resources, so staying longer means better loot and more danger.
- **Extract.** **PROPOSED:** the player can call extraction at any time, or leave once the objective is done; survivors must reach the extraction zone. Only survivors who extract bring their carried supplies and loot home. Under the existing rule, anyone left behind is lost permanently.

### One resolution rule

Every uncertain action uses the same roll: 1d6 + the relevant stat + modifiers (capped at 10), compared with two d10. Beating both dice is a strong hit, beating one is a weak hit, and beating neither is a miss; ties go to the d10.

Guns use Edge, melee uses Iron, and ambushes from concealment use Shadow. Cover, flanking, height, range and overwatch add the modifiers in [combat.md](combat.md). A strong hit deals full damage, a weak hit grazes for 1 and breaks concealment, and a strong hit with matching d10s is a critical hit. When attacked, the target rolls Edge, with +1 for half cover and +2 for full cover: a strong hit avoids the attack, a weak hit takes half damage, and a miss takes the full consequence. Searching, repairing, healing checks and scouting use Wits; forcing doors uses Iron; resisting panic, trauma and bleed-out use Heart.

### Supplies

Ammo and medicine sit in the base stockpile and are handed out before each mission. Survivors keep leftovers. One ammo pack is 4 shots, and every shot uses ammunition. One medicine pays for one heal, stabilization or revival. A successful search of a matching container yields 1 unit, and nothing refills automatically. Running out blocks only the action that needs that supply.

### Stress, wounds and death

Stress persists from 0 to 100. Missions, damage and deaths raise it; rescuing civilians removes 5, and a day resting at base removes 10. At 50 or more, attacks take −1; at 80 or more, the survivor cannot deploy until stress falls below 50. Survivors roll Heart to resist panic and trauma.

Wounds bench a survivor for 1–9 days depending on the lowest HP reached; 1 medicine at base shortens a wound by 2 days. At 0 HP, a Heart roll decides whether the survivor bleeds out for 3 turns or dies immediately.

A failed defense against a walker rolls on the walker Pay the Price table. Only a Bitten result there causes a bite, and the chance rises with each surrounding walker. A bite is always fatal after 3 campaign days. Every dead human rises after 2 zombie turns unless the brain is destroyed: by a killing critical hit, Headshot or Silent Takedown, or by spending 1 AP next to the body. Death is always permanent, so the roster shrinks unless the player recruits.

### Goals, XP and assets

Each survivor has a personal goal, a side story, and afterward contributes to a shared community goal. Goals put pins on the map. Minor, Major and Critical goals need 1, 3 and 5 steps and award 1, 2 and 3 XP, with at most one step per goal per mission. Only completing goals gives XP. A failed mission keeps earlier progress; death ends that survivor's personal goal.

Lifetime XP sets rank, from Newcomer to Pillar, and spending XP does not reduce rank. Ranks add HP, class abilities and stats (cap 5). Spent XP buys a new asset for 3 XP or upgrades one for 2 XP. Each asset has three abilities; the first starts unlocked. Any class can take any asset. An asset that needs gear is disabled while that gear is missing.

### Vehicles

Rare old cars, trucks and motorcycles, plus bicycles, horses and carts, are found in garages and barns, and disabled ones are repaired with a Wits roll and 2 materials. The same vehicles work on the map and in missions. Travel takes 1 day on foot and 0 days by vehicle, so vehicles save days of food and beat expiring pins. Engines use 1 fuel per 100 tiles and are heard 24–26 tiles away; horses eat daily. Bikes, horses and carts are quiet. Dead modern cars are full cover and loot, and explode if destroyed while they still hold fuel.

### Base and map

The community has one home base, starting with the house, storage and a rest area. The area map shows up to 4 pins, at most 1 of them a threat. Pins come from goals (last 5 days), scouting (4), radio (3) and threats (3). Scouting takes 1 or 2 days and a Wits roll. Radio needs a hand-crank or battery set. An ignored threat attacks the base, which is then defended with the normal tactical rules; fortifying the base therefore pays off directly in combat.

## 3. Proposed rules for the remaining systems

### Resources and upkeep — **PROPOSED**

| Resource | Gained from | Spent on |
|---|---|---|
| Food (includes drinking water) | Kitchens and pantries; base garden | Daily upkeep; the final escape |
| Ammo | Gun cabinets, police and enemy bodies; crafting | Every firearm shot |
| Medicine | Bathrooms, pharmacies, hospital; crafting | Healing, stabilizing, reviving, shortening wounds |
| Materials | Garages, sheds, workshops | Barricades, repairs, crafting, base projects |
| Fuel | Dead cars, garages, gas cans | Old cars, trucks and motorcycles |

Horse feed remains as defined for horses. Found weapons, med kits, toolboxes and radios are separate reusable items. Each successful Wits search of a matching container yields 1 unit (3 food from a pantry). Loot goes into backpacks or vehicle cargo and reaches storage only on extraction.

After the intro, the chosen home base provides an initial stockpile found in the house: 12 food and 4 materials. This does not give anyone starting gear.

Each day, every survivor at the community eats **1 food**. A survivor who cannot be fed gains **10 stress**; hunger never kills directly. Each horse also eats its daily feed. The player can choose to pass a day at base to recover. Upkeep, wound recovery and pin expiry all resolve whenever the calendar advances.

### Crafting and building — **PROPOSED**

Each day at base, each available survivor may complete one crafting job or one day of a building project. A survivor who works does not also go on a mission or scout that day. Crafting uses the existing Wits roll: a strong hit saves 1 material, a weak hit makes the item at full cost, and a miss wastes the day but returns the materials.

| Craft | Cost |
|---|---|
| Melee weapon | 2 materials |
| Makeshift barricade on a mission | 1 material (existing) |
| 1 ammo pack | 3 materials |
| 1 medicine | 2 materials; requires a med kit |
| Med kit | 3 materials |
| Gearhead gadget | 2 materials and 1 day (Gearhead ability 3) |

Base projects:

- **Garden:** 6 materials. Produces 3 food per day afterward.
- **Perimeter:** 4 materials. Adds 4 barricades to every base defense.
- **Workshop:** 4 materials. All crafting saves 1 material (minimum cost 1; does not stack with Master Craftsman).

Radio trade pins from friendly groups exchange one resource for another at 2-for-1.

### Campaign clock and pressure — **PROPOSED**

The campaign lasts **28 days**, starting on the night of the intro. It follows the story's acts: Holding the Street, Other Survivors, and Getting Out, with Colorado winter approaching at the end.

| Campaign days | Act | Pressure |
|---|---|---|
| Intro and days 1–7 | Holding the Street | 6 walkers at the start of a mission. Mostly supplies and rescues. |
| Days 8–18 | Other Survivors | 9 walkers. Half of missions also have 2–3 armed humans. Radio trade offers begin. |
| Days 19–28 | Getting Out | 12 walkers. Three quarters of missions have 3–4 armed humans. Garden output drops to 2 food per day as the weather turns. |

Every 5 days, a threat pin appears if the map has room under its existing limits: a horde in Act 1, and hordes or rival raids later. The existing limits on noise-triggered hordes during a mission do not change.

### Recruiting — **PROPOSED**

The founder meets the second survivor at the end of the intro. After that, recruits are neighbors and strangers found through rescue pins from scouting and radio. At least one rescue pin appears every 4 days while the community has fewer than 4 survivors. The base holds up to 8 survivors.

On a rescue mission, spend 1 AP next to the civilian to bring them along. They follow the squad and must reach extraction. The player then builds them on the creator screen, keeping the sex and trade they arrived with and choosing their open asset. Recruits arrive with no gear. The community can continue if the founder dies, as long as anyone remains.

### Winning and losing — **PROPOSED**

- **Win:** from day 19, a permanent escape pin appears for a safer place beyond the city. The community must spend **1 food per survivor, 6 materials and 2 medicine** to launch it. Bring the community through that final mission to extraction to win.
- **Lose:** the campaign ends if no survivor remains, or if the community has not escaped by the end of day 28, when winter and the growing horde overrun Boulder.

### Setting note

The game brief starts just after an EMP. The story draft describes a gradual collapse in which utilities fail and gas runs out. Both leave dead, intact cars and recently abandoned houses; the rules above work either way.

## 4. Asset translation

**Rule:** start from a real Starforged asset and keep its three abilities in order. Write down what each ability lets the character accomplish, then attach that intent to an action this game already has, with an AP cost and a clear result. Do not invent an asset ability that the source card does not support.

| Starforged term | Becomes in this game |
|---|---|
| Gain momentum | A bonus to the next roll (+1 for +1 momentum) |
| Lose momentum as a cost | Once per mission |
| Progress | A lasting tactical advantage: damage, lost enemy AP, lost walker movement, or a tactical bonus |
| Legacy tracks | Dropped, or a specific extra item on a matching roll |
| Vows | Character goals (never called vows) |
| Supply | Actual ammo, medicine, food, materials or fuel |
| Spirit | Stress: each point of spirit is 10 stress |
| Health | HP during a mission; recovery days at base |
| Scene | This mission |
| Information moves | A specific action on something visible or adjacent: a person, a body, a machine or a container |
| Social interaction | An effect on human enemies, or stress relief for allies |

**PROPOSED:** replace the five cards below with these versions. Until approved, the cards in [soldiers.md](soldiers.md) remain unchanged. Ability 1 is unlocked at the start; abilities 2 and 3 cost 2 XP each.

### Woman (from Empath) — **PROPOSED**

1. **Read them:** 1 AP, choose a human in sight, roll Heart. Strong hit: learn their next action and gain +1 on all rolls against them this mission. Weak hit: +1 on your next roll. Miss: they spot you and concealment breaks.
2. **Make them hesitate:** When Read them hits, the target loses 1 AP on their next turn.
3. **Steady them:** 1 AP, adjacent ally, roll Heart. On a hit, their panic ends and they lose 20 stress.

### Gearhead (from Gearhead) — **PROPOSED**

1. **Handy:** +1 to repair and craft Wits rolls; a hit gives +1 on your next roll.
2. **Look it over:** 1 AP, adjacent to a machine, roll Wits; you may re-roll any dice. A hit tells you whether it is repairable, holds fuel or may explode. A match finds a hidden use, such as fuel to siphon or a part to salvage.
3. **Rig it:** Spend a day at base and 2 materials to make a one-off gadget, such as a noisemaker or tripwire alarm. Its first use is an automatic strong hit.

### Man (from Brawler) — **PROPOSED**

1. **Control them:** 1 AP, adjacent enemy, roll Iron at +1. On a hit, choose one: shove them 1 tile (freeing anyone they grabbed), trip them (1 AP for a human to stand; a walker cannot move on its next turn), or disarm a human (they drop their weapon). On a hit, also gain +1 on your next roll.
2. **Hold your ground:** Once per mission, before rolling, choose one. Aggressive: a weak hit on your melee attack counts as a strong hit. Defensive: when an adjacent enemy attacks you, a missed Edge defense counts as a weak hit.
3. **First blow:** Your first melee attack of a fight, against an adjacent enemy, costs a human 1 AP on a hit; a walker moves only 3 tiles on its next turn. On a strong hit with a match, the target skips its next turn and you gain +2 on your next roll.

### Healer (from Healer) — **PROPOSED**

1. **Treat:** Heals restore +1 HP, and rolls to stabilize without medicine gain +1. When treating someone else, gain +1 on your next roll or lose 10 stress yourself. Normal healing still costs medicine and never cures a bite.
2. **Examine:** 1 AP, adjacent to an ally or a body, roll Wits at +1. On a hit, gain +1 on your next roll. For an ally, a strong hit also shortens their wound recovery after the mission by 1 day (once per ally per mission). For a body, a strong hit with a match also finds 1 medicine.
3. **Daily care:** Once per day at base, spend 1 medicine and roll 1d6. On 1–4, every wounded survivor's recovery is 1 day shorter; on 5–6, 2 days shorter.

### Scavenger (from Scavenger) — **PROPOSED**

1. **Rummage:** +1 to Wits searches in houses, yards and wrecks. On a hit, gain +1 on your next roll. On a strong hit with a match, also find a piece of gear: a weapon, med kit or toolbox.
2. **Make do:** 1 AP and 1 material, roll Wits. On a hit, make a fragile melee weapon (+1 to melee rolls) or tool (+1 to locked-cabinet and safe searches). It breaks when its user rolls a 1 on the action die while using it.
3. **Check your pack:** Once per mission, 1 AP, roll Wits to find overlooked leftovers in your pack. Strong hit: gain 1 medicine or 2 ammunition shots. Weak hit: gain 2 ammunition shots. On any hit, gain +1 on your next roll.

## 5. Open questions for the player

1. Should the campaign end after a fixed 28 days with an escape to safety, or continue indefinitely with escalating pressure?
2. Is daily hunger acceptable pressure, and is 1 food per survivor per day a good starting point?
3. Should the opening be an EMP, as in the game brief, or the gradual collapse in the story draft?
4. Should recruits be built by the player on the creator screen, or arrive fully generated?
5. Do the reworked cards replace the existing ones in the soldier docs and creator?
