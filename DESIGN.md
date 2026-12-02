# Junkyard Tycoon: Design (7 areas: Phases 1–3)

**Live:** https://bfhappyboy-stack.github.io/ (repo `bfhappyboy-stack/bfhappyboy-stack.github.io`, branch `main`).

> The pre-rebuild design (4 zones, prestige, Certificate Shop, Collection Book) is still in git history on `main`
> (commit `2170c50`). The user finished it once and found it became trivially fast on repeat runs, so the game was
> rebuilt around a finite, climbing junkyard. **Phase 1 (areas 1–3), Phase 2 (The Summit) and Phase 3 (the three denser
> areas: Quarantine Tip, Condemned Heights, Contempt Peak)** are live. No more climb areas are planned (user, 2 Dec 2026).

## Story
The Department of Waste Enforcement has found Ridgeback Junkyard in breach of the Clean Land Act. You must
**clear and recycle the whole yard or go to prison**. Your equipment was seized, so you start with bare hands.
Government letters drive the story: the enforcement notice, the council allowance, inspection reports at each
blocker, permits, the hazmat warning, the bond notice, and the Phase 1 certificate.

## Core loop
1. Walk up to junk. Work happens automatically while you're in reach (a progress ring shows the tool).
2. **Bare hands carry 1 item.** Carrying upgrades add space, and heavy items (TV 3, fridge 4, engine 5) take more.
   With an empty pack you can always lift one item, however heavy.
3. Drop items on the ♻️ **conveyor anywhere along the built belt** (not only at the hopper). The belt carries them to the depot.
4. **Crafting stations** on the belt pull in matching materials and output better products.
5. Raw junk turns into cash at the depot. **Goods and valuable finds go to your shop shelves**, and customers buy
   them at a markup.
6. **Nothing respawns.** Every area has a fixed, seeded layout. Clearance % is what you've removed.
7. Spend money on tools (to reach new kinds of junk), the conveyor (to bring the belt into the yard), stations,
   the shop, staff, and tools (the walls are what you climb).

## The three areas (terraces climbing north)
| Area | Height | Size | What's there | To enter |
|---|---|---|---|---|
| 1. The Foothills | y 0 | 40×40 m | 148 loose items (bags, cans, bottles, boxes, toys, tyres, scrap), 14 buried mounds (🪏), 5 litter patches (🌀 teaser), a Gold Watch find | start |
| 2. The Slopes | y 3 | 46×44 m | scrap, tyres, microwaves, TVs, copper pipe, bikes, fridges, 16 mounds, 18 litter patches, 4 car wrecks + 6 bales (🚜), Antique Vase + Gold Watch finds | 🧱 Trash Wall (🪏, 28 s) — no cash fee. Slow by hand (~3 min), 28 s with a shovel |
| 3. The Ridge | y 6 | 52×50 m | laptops, copper coils, car batteries, alloy wheels, 14 car wrecks, 18 bales, 14 toxic barrels (☣️, $300 bounty each), 16 mounds, 16 litter, Vintage Guitar / Gold Bar / Lost Painting finds | 🚧 Wreck Pile-up (🚜, 40 s) — no cash fee. Slow by hand (~7 min), 40 s with a digger |

**Phase certificates** (optional honour, not a gate): lodge the $25,000 Clean Land Bond after The Ridge is 90% cleared, and the $120,000 Summit Bond after The Summit is 90% cleared. Neither bond locks the next area. The Fallen Crane is the only gate to The Summit.
Behind the Ridge is a closed "Phase 2: The Summit, coming soon" gate with a junk-mountain terrace.

Total junk value (raw, before crafting/markup, incl. barrel bounties): Foothills ≈ $1.6K (211 pieces), Slopes ≈ $7.1K (259), Ridge ≈ $29.4K (367).

## Phase 2: The Summit (area 4, y 10, 58×54 m)
- Opens after **Phase 1 is certified**. The ramp from the Ridge is blocked by a **🏗️ Fallen Crane** (🚜 digger,
  55 s), then a **no cash fee**. Allowance $4/s.
- Contents: solar panels, air-con units, server racks, steel beams, electric motors, transformers, copper, laptops,
  batteries; 14 mounds, 12 litter patches, **16 📦 shipping containers** (🧲, 34 s → server, air-con, motor,
  transformer), **18 🏗️ steel beam stacks** (🧲, 18 s → 2 beams + scrap), 6 wrecks, 8 bales, 10 toxic barrels.
  Finds: 🏆 Gold Trophy ($5K, container), 🔐 Old Safe ($8K, container), ☄️ Meteorite ($12K, mound).
  Raw value ≈ $70K over 402 pieces.
- **🧲 Crane Magnet**: $12,000 × 2.0ⁿ, max 6, ×1.3 per level, available once The Summit is open. Lifts containers and beam
  stacks (magnet-crane vehicle animation) and pulls **metal** junk of any weight within 2.4 m + 0.4 m/level.
- New items map onto existing stations: solar → Glass Kiln, air-con/server → Repair Bench, beam/motor/transformer → Metal Forge.
- **Phase 2 ends** at Summit 90% + the **$120,000 Summit Bond** (Permits tab). A closed "Phase 3: Beyond the
  Summit" gate sits at the far end. The conveyor gets 11 more segments ($700 × 1.16ⁿ) up the Summit.
- Pacing (bot): Summit opens at ~69–71 min, Phase 2 certified at 103–119 min (`shift-notes/pace-n2-final-{a,b}.txt`).
  Bond sizing: the Summit pays roughly $300K+ in total with crafting and shop markup; the bond must stay well
  below that, because nothing respawns (a $200K bond stranded the bot on the allowance for 80 min).

## Phase 3: three crackdown areas above the Summit (2026-12-02)

Each new terrace is bigger than the last and far denser. Loose junk is packed into overlapping, stacked piles
on dirt mounds (72% in piles, the rest strewn tightly). Much of it is heavy, the big objects need new tools,
and wading through a pile slows you to as little as ×0.45 walking speed. Junk never respawns.

| Area | y | Size (m) | vs Summit | Pieces of junk | Loose items | Raw value | Wall (tool) |
|---|---|---|---|---|---|---|---|
| The Summit (for reference) | 10 | 58×54 | 1.0× | 402 | 71 | $70K | Fallen Crane (Digger) |
| 5. The Quarantine Tip | 15 | 66×64 | 1.35× | 1,406 | 838 | $111K | 🚫 Quarantine Barrier (🔨 Jackhammer) |
| 6. The Condemned Heights | 21 | 76×74 | 1.8× | 2,217 | 1,305 | $208K | 🌋 Junk Landslide (🛻 Bulldozer) |
| 7. Contempt Peak | 28 | 88×84 | 2.36× | 3,056 | 1,869 | $353K | ⛓️ Scrap Barricade (⚡ Plasma Cutter) |

Density (pieces/m²): Summit 0.13 → 0.33 → 0.39 → 0.41.

- **Walls** (no cash to enter): tool time is `work / tool value`; hand time is `handWork × max(handFloor, Gloves)`.
  Gloves cannot speed these walls up past ×0.6, so they stay slow by hand.
  - Barrier: tool work 70 s at Lv 1; 1,080 s by hand (648 s even with max Gloves).
  - Landslide: 90 s; 1,500 s (900 s).
  - Barricade: 110 s; 2,100 s (1,260 s).
  - Each wall spills 12 pieces of junk when it comes down.
- **New objects:**
  - 🧱 Concrete Slab (Jackhammer, 4 pieces).
  - 🗑️ Packed Junk Heap (Bulldozer, 6 pieces).
  - 🚌 Scrapped Bus (Plasma Cutter, 8 pieces).
- **New junk:**
  - Rubble Sack w2 $18, Clinic Scrap w1 $26, Glass Panes w2 $60, Office Printer w2 $85, Gas Cylinder w3 $95.
  - Truck Tyre w4 $80, Washing Machine w4 $150, Anchor Chain w5 $240, Vending Machine w6 $380, Diesel Generator w6 $460.
  - Finds: Vintage Jukebox $18K, Warden's Gold Keys $25K, Bronze Statue $35K, Lost Crown Jewel $60K.
- **Conveyor:**
  - SEG_MAX gains 15 / 15 / 17 segments.
  - Catch-up bundle to each new area's entrance costs $400 / $900 / $2,000 per segment. From a full Summit belt that is $1,600 / $2,700 / $8,000.
  - In-area segments cost $1,200 / $2,000 / $3,500 × 1.16ⁿ.
  - The full belt ends at z −430, 16 m short of Contempt Peak's far edge (−446).
- **New pickup upgrades and tools** (🛒 Tools):
  - 🦾 Grabber Arm: $6,000 × 1.95ⁿ, max 6, needs the Summit. Reach 1.25 m → 1.25 + 0.3/Lv.
  - 🤲 Multi-Grab Rake: $15,000 × 2.2ⁿ, max 5, needs the Quarantine Tip. Each grab also scoops up to Lv more nearby items.
  - 🛸 Auto-Grab Drone: $60,000 × 2.3ⁿ, max 5, needs the Quarantine Tip. Grabs junk of weight ≤ 3 on its own, at 0.6·Lv items/s within 4 + 0.6·Lv m.
  - 🔨 Jackhammer: $30,000 × 1.9ⁿ (Summit). 🛻 Bulldozer: $90,000 (Quarantine Tip). ⚡ Plasma Cutter: $200,000 (Condemned Heights). Each is max 6, ×1.3 per level.
  - Carry gains 5 levels: Skip Truck 44, Tipper Lorry 54, Roll-off 66, Hook-lift 80, Mega Hauler 96 (max Lv 14).
  - Vacuum max rises 8 → 12 and Magnet max 6 → 9. Gloves stay at max 12.
- **New staff** (🛒 Shop → Staff, or hire at the camps):
  - 🦺 Heavy Hauler: $20,000 × 2.4ⁿ, max 3. Lifts weight ≤ 6, carries 8 and prefers heavy junk.
  - 🧮 Belt Sorter: $12,000 × 2.3ⁿ, max 5. Raw junk sells for +6%/Lv at the depot.
  - 📋 Foreman: $25,000 × 2.5ⁿ, max 4. Yard Hands and Haulers get +20% speed and +1 carry per level.
- **New store upgrades:**
  - 🏬 Back-Room Warehouse: $8,000 × 2.1ⁿ, max 5. +8 stock slots per level.
  - 🪧 Motorway Billboard: $10,000 × 2.2ⁿ, max 4. +1 queue and +8 s patience per level.
  - 💎 VIP Collectors: $20,000 × 2.3ⁿ, max 5. 10%/Lv chance that a customer buys a second item.
- **New characters:**
  - Quarantine Tip: Quinn (buys pack junk ×1.2) and Harlan (hires Heavy Haulers).
  - Condemned Heights: Old Morris (crafts ×2.1) and Suki (hires Belt Sorters).
  - Contempt Peak: Warden Vale (pawns ×1.3) and Big Bertha (hires Foremen).
  - Every area has a branch shop on the right.
- **Performance:**
  - Dense junk uses one merged, vertex-coloured mesh per item, with cached geometry and no shadows.
  - Yard objects more than ~40 m away are hidden every 0.25 s.
  - Placement uses a spatial hash (identical layouts for areas 1–4).
- **Pacing:** see `shift-notes/pace-p3-run1.txt`. The bot starts from a strong Phase 2 kit with $40K, at sim speed:
  - It broke the Barrier by hand in ~11 min.
  - Quarantine Tip reached 90% at 45 min, Condemned Heights at 87 min and Contempt Peak at 145 min.
  - By then it had earned ~$2.5M in Phase 3 and bought the new upgrades as it went. For comparison, the Summit takes the bot ~35–48 min.

## Prestige: Ministry contracts (2026-12-02)
Prestige must never turn the next run into a speedrun (user feedback 1 Dec). Each new contract is the same 7-area mountain at a
higher **tier**, with no new climb area. You always start with 1 pickup at a time. Items never respawn within a run.

- **Unlock:** Contempt Peak (area 6) is open and ≥85% cleared (`PRESTIGE.clear`). A Ministry letter ("The Ministry is impressed")
  announces it. The objective chain ends with "Sign a new Ministry contract (🏛️ Yard tab)". Before that the card is **Locked** and
  buy('prestige') does nothing.
- **Confirm:** a danger dialog with what you keep, what you lose and the new tier's difficulty. "Sign & start over" does nothing
  unless the "I understand this yard resets" box is ticked; Cancel keeps everything.
- **Merit Badges 🎖️** = 4 + round(10 × whole-yard cleared fraction) + 2 × current tier + bonds lodged (0–2). A typical first
  contract is about 14; a full clear of tier 0 with both bonds is 16.
- **Tier scaling (t = tier, 0 = first contract):**
  - Prices: tools, shop, staff, stations, belt segments, catch-up and bonds ×(1 + 0.4t).
  - Item and bounty values: ×(1 + 0.1t).
  - Loose junk count: ×(1 + 0.2·min(t,3)). Heavy objects, piles and mounds: ×(1 + 0.1·min(t,3)). Capped at tier 3 for phone performance.
  - Wall work (tool and by hand): ×(1 + 0.3t). Other pickup and break time: ×(1 + 0.12t).
  - Tier II units: 248/296/411/454/1630/2572/3548 (tier I: 211/259/367/402/1406/2217/3056).
- **Kept:** tier, badges, perks, contract history (runs), lifetime earnings, letters read, mute. **Lost:** cash, tools,
  stations, shop upgrades and stock, staff, belt, open areas and all yard progress.
- **Perks** (47 badges for the whole tree, all small and capped):

  | Perk | Cost per level | Max | Effect |
  |---|---|---|---|
  | 💰 Haggler | 3 / 5 / 8 | 3 | +4% sell value per level (max +12%) |
  | ⏩ Head-Start Belt | 2 | 1 | Belt Speed Lv 1 at contract start |
  | 💵 Rainy-Day Fund | 2 / 3 / 4 | 3 | $100 start cash per level (max $300) |
  | ✋ Calloused Hands | 4 / 6 | 2 | −5% hand-dig time on walls per level (max −10%) |
  | 🤝 Old Friends | 3 / 5 | 2 | +0.05 trader rate per level (max +0.10) |
  | 👷 Golden Hard Hat | 1 | 1 | cosmetic |
  | 🦺 Ministry Hi-Vis | 1 | 1 | cosmetic (blue vest) |

- **Pacing check** (tools/pace-run.mjs, autoplay bot, sim minutes until Contempt Peak 85%): tier I with no perks took **249.0 min**.
  Tier II with **every perk maxed** took **284.7 min** (+14%), and was behind at every milestone (e.g. Condemned 50%: 152.6 vs 176.7 min).
- Applied with a full reload: the save is written, saves are frozen, the page reloads, and `applyTier(state.tier)` scales the
  shared definitions before the world is generated (seed includes the tier).
- The HUD shows a tier chip (🎖️ TI, TII…) left of the area name.

## Mini-game spots and timed boosts (2026-12-02, save v6)
A way to speed up that you *find* in the yard, not buy. It must stay an option, never a permanent win, and never trivialise walls.

- **Spots:** broken machines hidden among the junk: 🕹️ Broken Arcade Cabinet, 🎰 Rusty Slot Machine, 🧰 Locked Toolbox,
  🎱 Old Pinball Table, 🛞 Tyre-Stack Toss. Counts per area: **2 / 3 / 3 / 4 / 6 / 7 / 9** (Foothills … Contempt Peak, 34 in all),
  so denser areas hold more. Every area has at least one Strength spot and one Speed spot. About 40% are **buried** (1/1/1/2/2/3/4
  per area): they sit under a pile of junk, are half sunk and locked until the junk within 2.3 m is cleared down to a third of what
  was there. Spots are placed by their own seeded rng (area + tier), *after* the yard is generated, so the junk layout, unit counts and
  every existing test are untouched. They keep clear of the belt corridor, shops, camps, solid junk and each other. You can walk through them (making them solid trapped the pacing bot and cost ~30% pace). They are not yard objects: not counted in area %, never "cleared".
- **Finding them:** a spot glows (ring + bobbing beacon) and shows a label within 9 m. The first time you get that close, a
  "🎮 You found…" toast. Tapping a spot (or its label) walks you over and opens it; a tap on a character, shop till or plain ground
  keeps its old behaviour (characters and tills are checked first, and spots keep 7.5 m away from shops and camps).
- **Mini-games** (5–20 s, all by touch; the yard is paused and the 3D draw is skipped while one is open):
  | Game | Spots | How | Score |
  |---|---|---|---|
  | Stop the needle | 🛞 tyres (Strength), 🎰 slot (Lucky) | stop a swinging needle in the green zone, 3 throws, faster and narrower each time | mean of 3 throws (1.0 centre / 0.8 zone / partial just outside / 0 timeout) |
  | Tap rush | 🕹️ arcade (Speed) | mash a big button for 8 s | taps / 40 |
  | Pattern | 🧰 toolbox (Strength) | watch the bolts light up, repeat: 3 then 5 lights | correct taps / 8 |
  | Whack | 🎱 pinball (Speed) | tap the 🔩 as they pop out of 9 holes, avoid the 💣 (−1) | points / 8 |
- **Boosts** (score s from 0 to 1; below 0.2 the machine just sputters and gives nothing). Multiplier = 1 + max × (0.35 + 0.65 s),
  duration = base + span × s:
  | Boost | Multiplier | Duration | Cap | Applies to |
  |---|---|---|---|---|
  | ⚡ Speed | ×1.22 – ×1.45 | 20 – 80 s | 120 s | walking and item pickup speed |
  | 💪 Strength | ×1.38 – ×1.80 | 15 – 60 s | 90 s | breaking/digging speed on **everything** that isn't an item: walls by tool and by hand, heavy objects, mounds, litter, slabs, buses, containers… |
  | 🍀 Lucky | ×1.10 – ×1.20 | 30 – 90 s | 120 s | sell value of junk and goods |
  Same boost again: the time is added up to the cap and the multiplier is the better of the two (never multiplied together). Different
  boosts coexist but each only touches its own thing. Timers run in play time only: they pause while a mini-game or the page is
  closed, so there is no offline gain.
- **Limits:** each spot has a **5:00 cooldown** (play time) and **3 plays**, then it is worn out for the run. Pressing Play spends the
  play (leaving mid-game doesn't refund it). 34 spots × 3 plays is a lot of option value, but a boost lasts seconds against jobs that
  last minutes: a full 60 s Strength boost saves about 48 s on a 1,080 s hand-dug Barrier (4%).
- **HUD:** a chip per active boost with its multiplier and a countdown (blinks under 8 s), under the area bar.
- **Pacing check** (tools/pace-run.mjs, autoplay bot, sim minutes to Contempt Peak 85%; the bot plays a ready spot in its area within 16 m
  when a boost is about to run out, scoring 0.7; bot-to-bot noise is about ±12%, so each condition was run 3-4 times):
  tier I, no spots: 291 / 248 / 284 / 289 / 251 / 269 (mean 272); tier I with boosts: 221 / 254 / 238 / 227 (**mean 235, about 13% faster**);
  tier II, every perk maxed, with the same boost policy: 302 / 311 / 300 / 299 (**mean 303, 29% slower than tier I with boosts**, and
  slower than every tier I run). Notes: shift-notes/pn-*.txt, pm-*.txt. Making spots solid trapped the bot (+30% time), so they are walk-through.
- **Prestige:** spot state and boosts reset with the contract (a new tier rolls a new layout). Not a perk and not scaled by tier.
- **Save v6:** `spots['k:i'] = {u: plays, cd: play-time ready, seen}` and `boosts[id] = {m, left}`; v5 saves migrate with both empty.

## Old-save players
The pre-rebuild game saved under `junkyard-save-v1`. It is never modified. On first boot of the new game, if that
key exists, a one-off **💌 welcome letter** (after the enforcement notice) explains the rebuild, says the old save
is kept on the device, and pays a **$150 veteran's grant** (`legacySeen`, `vetGift`).

## Yard objects
| Object | Tool | Base work | Yields |
|---|---|---|---|
| Loose item | hands (🧤 faster) | 0.35 + 0.22×weight s | itself |
| Buried mound | 🪏 Shovel | 3.5 s | 2 items (+ sometimes a find) |
| Litter patch | 🌀 Vacuum | 2.6 s | 2 litter sacks + 1 bonus |
| Car wreck | 🚜 Digger | 18 s | engine, battery, wheels, scrap (Ridge) / engine, wheel, scrap (Slopes) |
| Compacted bale | 🚜 Digger | 12 s | scrap, copper, cans, pipe |
| Toxic barrel | ☣️ Hazmat | 6 s | $300 council bounty |
| Trash Wall / Wreck Pile-up | 🪏 / 🚜 | 28 s / 40 s | opens the ramp |

The vacuum also pulls light (weight 1) loose junk into your pack within 2.55 m + 0.35 m per level.

## Walls, not permits (2026-12-01 late)
There is **no cash fee** to reach the next area. The $600 / $2,000 / $2,500 permits are gone, and the
Phase bonds no longer lock the next terrace.

The gate is the wall itself (Trash Wall, Wreck Pile-up, Fallen Crane):
- **Bare hands** can always start digging. It is slow and tough (about 3, 7 and 9 minutes).
- The **right tool** is many times faster (28 s / 40 s / 55 s at level 1), and higher tool levels are faster still.
- When a wall comes down, **junk spills out** (about $140 / $425 / $800), so a player who has already picked
  the area clean and is broke can still earn and walk up.
- Existing saves migrate to v3: unpaid permits are simply dropped (if the wall is already down, the next
  area opens at once); already-paid permit fees are refunded once ($600 / $2,000 / $2,500).

## Tools (cost = base × growth^level)
| Tool | Base | Growth | Max | Effect |
|---|---|---|---|---|
| 🪣 Carrying | $12 | 2.05 | 9 | space 1 → 3 → 5 → 8 → 12 → 16 → 20 → 25 → 30 → 36 (Bucket … Dumper) |
| 🧤 Work Gloves | $15 | 1.65 | 12 | pick time ×0.86 per level |
| 👟 Work Boots | $30 | 1.75 | 10 | 4.0 m/s, +8% per level |
| 🪏 Shovel | $150 | 1.9 | 8 | dig speed ×1.3 per level |
| 🌀 Junk Vacuum | $1,000 | 1.9 | 8 | suction ×1.3 per level, bigger pull radius |
| 🚜 Mini Digger | $2,000 | 1.9 | 6 | ×1.35 per level |
| ☣️ Hazmat Suit | $8,000 | 2.2 | 4 | ×1.4 per level |
| 🧲 Crane Magnet | $12,000 | 2.0 | 6 | ×1.3 per level; lifts containers/beams, pulls metal junk (once The Summit is open) |

## Conveyor & stations
- The belt runs north from the depot (z 19.7) along x = 0. Each **segment** moves the hopper 5 m further in:
  8 segments in the Foothills ($20 × 1.16ⁿ), 10 in the Slopes ($120 × 1.16ⁿ, after the Trash Wall),
  10 in the Ridge ($400 × 1.16ⁿ). It climbs the ramps with the terrain.
- Once an area is open, if the hopper has not yet reached that area's **entrance**, the Extend button buys every
  remaining segment to that start as one bundle, at a catch-up rate of $35 / $70 / $140 per segment (Slopes /
  Ridge / Summit). Reaching the Slopes start from the depot is $350; reaching the Ridge start from the end of
  the Foothills is $840. Further segments *inside* the area keep the normal prices, so the rest of the belt is
  still a progression, not free.
- You can **drop your pack onto any built segment**, not only the green hopper at the north end. Items land
  at that point and ride south through any stations still ahead (dropping after a station skips it). You cannot
  drop on unbuilt belt past the hopper. Yard hands use the nearest built point too.
- **Belt speed**: 1.0 m/s, +0.45 per level ($40 × 1.8ⁿ, max 10).
- **Stations** (in the yard entrance, on the belt). Items of a matching material are pulled in if there's buffer
  space (2 + 2×level), processed in 3.2 × 0.8^(L−1) s and put back on the belt worth value × (mult + 0.3×(L−1)).

| Station | Input | Output | Mult | Goes to | Cost |
|---|---|---|---|---|---|
| 🗜️ Can Crusher | cans | Aluminium Bale | ×2.5 | depot cash | $120 |
| 🔥 Glass Kiln | bottles | Glassware | ×3 | shop | $400 |
| ♻️ Tyre Shredder | tyres, wheels | Rubber Mats | ×2.5 | shop | $900 |
| 🔧 Repair Bench | radios, microwaves, TVs, fridges, laptops | Refurbished … | ×3 | shop | $1,500 (needs The Slopes open) |
| ⚒️ Metal Forge | scrap, pipe, bikes, copper, engines | Scrap Art | ×3 | shop | $3,500 (needs The Slopes open) |

All stations ×1.9 per level, max level 6.

## Shop & staff
- Goods and finds go on the shelves (4 + 4×level slots, $100 × 1.9ⁿ). When the shelves are full, extras are sold
  at the depot for their crafted value (no markup) and a toast tells you to buy shelves.
- **Customers** walk in from the road every 20 × 0.84^ads s (if there's stock), queue (max 3) with 30 s patience,
  and pay value × (1.5 + 0.15×display level).
- **Serving:** without a cashier you must stand on the yellow ring by the till (0.9 s per sale).
  🧑‍💼 Cashier ($300 × 2.2ⁿ) serves automatically (2.4 s × 0.8^(L−1)).
- 👷 **Yard Hands** ($600 × 2.4ⁿ, max 4) collect light loose junk (weight ≤ 3) anywhere you've opened and carry
  it to the nearest built stretch of conveyor.
- A **branch shop** sits on the **right** (east) of every area, so a till stays in view as you climb. Branches
  share the same stock. Customers may visit any open branch. A hired cashier serves every till; without one
  you can stand at any branch to serve.
- A **wayside camp** sits on the **left** (west) of every area, with distinct characters you can hire or trade
  with (stand close and tap their name — walking past does not auto-sell):
  - Foothills: **Pip** buys pack junk at ×1.15 depot (less than shop markup or stations); **Ned** hires as a Yard Hand at the normal staff price.
  - Slopes: **Greta** crafts matching junk into goods at ×2 (stations pay ×2.5–3); **Mina** hires as the Cashier at the normal staff price.
  - Ridge: **Cora** pawns a find or shop good instantly at ×1.25 (shop markup starts at ×1.5); **Brick** hires as another Yard Hand.
  - Summit: **Ivo** buys pack junk at ×1.2; **Lila** hires as a Yard Hand.
  Hiring uses the same `staff` prices as 🛒 Shop → Staff. Trading is convenient when the belt is a long walk, but it is always worse than crafting + selling in your shop, and cannot print infinite money.
- A tap or touch on a character, their stall, or their floating name label opens trade or hire (it does not walk
  you there). Empty-ground taps still walk. If you have nothing they want, they tell you what to bring.

## Income safety: council allowance
The only renewable income is a small allowance: $0.40/s (Foothills), $1/s (Slopes open), $3/s (Ridge open).
It also accrues offline at 50% for up to 6 h. It means a player who overspends can never be permanently stuck,
but waiting on it is slow, so planning purchases matters.

## Pacing (autoplay bot, two runs, sim time)
| Milestone | Run A | Run B |
|---|---|---|
| Shovel | 3.6 m | 3.6 m |
| Foothills, then Trash Wall → Slopes | 10.0 m | 9.5 m |
| Vacuum | 17.6 m | 18.0 m |
| Digger → Wreck Pile-up cleared | 33.8 m | 31.1 m |
| Wreck Pile-up → Ridge | 36.5 m | 35.0 m |
| Hazmat | 57.4 m | 43.0 m |
| Ridge 90% | 63.4 m | 62.5 m |
| **Phase 1 certified (bond)** | **67.7 m** | **67.3 m** |

Per area: Foothills ≈ 10 min, Slopes ≈ 25 min, Ridge ≈ 31 min for the bot, which walks optimally and never
hesitates. A real player should take roughly 1.5–2× that (≈ 1.5–2 h for Phase 1). The Ridge is the longest and
most expensive area: $8K hazmat suit and optional $25K bond, with digger-heavy wrecks and bales.

Tuning history (`shift-notes/pace-run*.txt`): early runs stalled for 20–60 min on cash permits. Those fees are now gone; the walls are the gate.

## Controls & UI
Drag anywhere for a floating joystick, or tap to walk there. HUD: cash, pack space, area name + clearance %,
allowance rate, shop chip (stock / waiting customers; glows when you need to serve), objective card (tap to open
the right Upgrades tab). World labels on gates, blockers, unbuilt station pads and the till. A green ground arrow
points to the nearest built stretch of conveyor when your pack is full; a yellow arrow points to the nearest workable junk when it's far.

## Saves
`localStorage['junkyard-yard-v1']`, version 2 (v2 adds the 4th area to every per-area array, `phase2Done`,
`vetGift`, `stats.lifted`; v1 migrates by padding). Fields: cash, tools, shop/staff/stations, belt segments and speed, open
areas, cleared blockers, cleared object ids per area, yields picked, loose items on the ground, pack, shop stock,
items on the belt and in stations, letters seen, stats, position. The pre-rebuild save (`junkyard-save-v1`) is
left untouched. Now **version 6** (v5→v6 adds `spots` and `boosts`, both empty). Version 5: v3→v4 added the 7-area arrays; v4→v5 adds `tier`, `badges`, `perks`, `prestiges`,
`runs` (tier 0, nothing earned, all progress kept) and `lifeEarned`.

## Customer wishes (2026-12-02 afternoon)
- On arrival, a customer has a 45% chance of a wish: `find` or the `src` of a goods station that is built (or whose goods are in
  stock). With no goods stations yet, half of those collectors don't come.
- The waiting bubble shows the wish emoji above the patience bar, with a green ring when the shelves have it.
- When served, they take the matching item and pay ×1.3 (`WISH.tip`). Otherwise they take a random item at the normal markup, so wishes only add.
- `state.stats.wishes` counts tipped sales. Nothing new is saved per customer (customers aren't persisted).

## Roadmap (not built yet) — what's next
- **Next up (afternoon shift suggestions):** station chains (bench output → forge), and wish-aware cashier staff (a "Shop
  Assistant" that restocks wanted items to the front). Also a Summit-tier station (precious-metal refinery), a sound pass
  (ambient yard loop, per-tool hit sounds), haptics, and instanced junk meshes for the dense areas (200–240 draw calls in Contempt Peak).
- **Decision for the user:** the Ministry-contract prestige loop (Merit Badges, perks) shipped on 2 Dec early morning, but the
  brief says not to rebuild the old prestige / certificate-shop loop. It is left as is (it's optional and only unlocks after
  Contempt Peak 85%). Keep it, or remove it with a fair in-game notice?
- ~~Beyond Contempt Peak~~: **not planned.** The user asked for exactly three denser areas after The Summit, and no more climb areas. Polish the 7 live areas instead.
- **Station chains** (bench output → forge for premium goods) and a Summit-tier station (e.g. ⚗️ precious-metal
  refinery for servers/laptops), so the late game has more crafting decisions.
- ~~Customer types with wish lists~~: shipped as customer wishes (2026-12-02 afternoon).
- Sound pass, haptics, achievements, cloud save.

## Testing
- `node tools/pm-test.mjs [url]`: 2026-12-02 pm checks (pad labels, till tap, customer wishes, HUD fit, toast placement, reload).
- `node tools/am-play.mjs [url] [prefix]`: long real-touch review tour with screenshots (drop on belt, shops, characters, broke wall, catch-up, stations, store, dense areas, reload).
- `node tools/gate-test.mjs [port] [base]`: 26 checks for the no-permit walls, a $0 cleared-area softlock, pack HUD, and v2→v3 save migration (root and `/junkyard-tycoon/`).
- `node tools/lots-test.mjs [port] [base]`: drop-anywhere on the built belt, no drop on unbuilt belt, right-side shops, left-side hire/trade (rates and staff prices), at 390×844.
- `node tools/v2-test.mjs [port] [base]`: 18 functional checks at 390×844 (touch joystick, 1-item limit, hopper
  → belt → cash, no respawn, wall/vacuum gating, kiln crafting, cashier sales, save/reload). Passes at `/`
  and `/junkyard-tycoon/`.
- `node tools/pace2.mjs [speed] [maxMin]`: headless autoplay pacing sim (`?autoplay=1&speed=60&norender=1`).
- `node tools/v2-shots.mjs`: screenshot tour into `screenshots-review/p1-*.png`.
- `node tools/summit-test.mjs [port|url]`: 23 Phase 2 / veteran / migration checks, screenshots `n2-*.png`.
- `node tools/live-check.mjs <url> <shot>`: boot smoke test (console errors, HTTP ≥ 400) + screenshot.

## Publishing (no gh auth; GitHub connector only)
The connector pushes text files only, at most 4 per commit. To avoid a half-updated live site, new code goes into
a **new versioned folder** (`game2/` now; next breaking deploy: `game3/`), pushed first, then `index.html`,
`sw.js` and the manifest in the last commit. Bump the SW cache name each deploy. Icons are inlined as data URIs.
