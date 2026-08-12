# TWF DBU Fixes — Complete Change Log

**Current module version:** 0.1.85

- Adds Cooking & Hunger race interactions and the Leftover Planner/Snack rules. Saiyans double Food Group bonuses and gain 2 Hunger after encounters; Namekians double Beverage bonuses and suppress other Food Group bonuses unless a Beverage is present; Androids and Bio Androids gain no Hunger and suppress other Food Group bonuses unless a Beverage is present. Their published Cooking racial traits (plus a text-only Sugar Rush entry for Majins) are registered in the native racial catalog and shown when Cooking is enabled. Leftover Planner is added to the Talent catalog, successful meals create Snack Basic Items, and all characters receive a themed Snack Maneuver control that restores 1d10(bT) Life and Ki Points, adding the Cooking Skill Bonus for Leftover Planner owners.

- Improves the Inventory cooking display: pantry rows now show grade, food group, quality, substitutions, notes, and uses; recipe rows show their requirements and notes; prepared meals show their food-group effects, recipe/quality benefits, ingredient details, hunger reduction, and quantity. Add/Eat controls are constrained to compact buttons, with delete controls reduced to icon-sized actions instead of consuming the row width.

- Fixes the optional Cooking skill row being hidden even when Cooking & Hunger is enabled. Native DBU-generated Cooking rows are now retained and shown, while the row is hidden only when the character explicitly disables the optional rule.

- Moves the full Cooking & Hunger interface from the Bio tab to the bottom of the Equipment/Inventory tab. Pantry, Recipes, and Prepared Meals now use inventory-width section headers with their Add Ingredient, Add Recipe, and Cook Meal controls on the same rows; meal details are compactly arranged for the wider tab while all existing cooking, eating, quantity, hunger, recipe, and buff behavior is preserved.

- Repairs Cooking row placement: when the native context emits Cooking, the module now reuses and moves that row into the Concealment → Cooking → Craft order instead of hiding it behind a clone. When the native row is absent, it still creates a visible fallback row even at 0 ranks.
- Ensures the optional Cooking skill always receives its own visible Skills-tab row. When the native sheet omits the newly registered skill row, the module now builds Cooking from the standard skill-row template and places it alphabetically after Concealment and before Craft, without replacing or layering over Craft specialty rows.

- Adds the old-rules Minion races **Saibamen**, **Animals**, **Robots**, and **Oni** to the native Race dropdown and racial-trait catalog. Their published attribute modifiers, Racial Life Modifiers, proficient saves, sizes, primary/secondary traits, and selectable trait options are available through the existing DBU sheet controls. Animals also receive the existing source-aware Bestial Trait picker with three selections. Undead remains unchanged.

- Adds the opt-in **Easy Game Difficulty** character Optional Rule. It doubles only Life Points from Racial Life Modifiers (base race, RLM-specific effects, and RLM buffs) and the standard Tenacity Life Point contribution; unrelated Maximum Life Point effects remain unchanged.
- Adds **Cooking** as a fully conditional DBU Skill. Enabling Cooking & Hunger adds it to the Skills tab, Progression and other rank-selection menus; disabling the rule hides it and suppresses saved Cooking ranks without deleting them. Cooking uses normal Scholarship-based skill math, ranks, prerequisites, universal skill bonuses, direct Cooking bonuses/ranks from enabled Traits or Talents, Misc/Natural bonuses, and the same themed Skill Check chat card used by all other skills.
- Places the visible Cooking row alphabetically between Concealment and Craft using the existing inserted-skill-row styling, while keeping the catalog row hidden.
- Repairs cooked-meal Custom Buff persistence: every generated meal effect now has a stable numeric id, survives normal active toggles, can be deleted without being recreated, and normalizes older id-less meal rows before DBU validation.
- Rebuilds **Cooking & Hunger** as a dedicated Bio-tab pantry and prepared-meal inventory. Ingredients now have Food Group, Food Grade, uses, optional Quality, optional Recipe substitution, and notes; Recipes have rank-limited Food Group requirements and all published Recipe Bonus choices. Cooking Checks use the published escalating Apprentice-to-Grandmaster Difficulty Categories, consume Ingredients on success or failure, and create meals only on success.
- Prepared meals remain outside Equipment. Eating one reduces the displayed meal quantity by one, reduces Hunger by half the Ingredient count rounded up, and activates that meal’s next-Combat-Encounter benefits. Identical output configurations stack automatically; any prepared meal quantity is also directly editable.
- Implements Food Group Grade stacking (including the F4 cap), Big Portions, Incredibly Fresh, Versatile Ingredient, the published automatic Hunger increase after Combat Encounters, and temporary group/quality/recipe bonuses through the normal preparation/buff pipeline where the underlying effect is numeric and automatable. All other conditional encounter effects remain explicitly displayed with the active meal for normal player/GM handling.

- Corrects active Shapeshift Vehicle Dodge handling: Vehicle Defense now overrides the character’s normal Defense/Apparel contribution and uses the Vehicle base 4 plus Volume and Output modifiers. The resulting Vehicle Override is shown in Misc Aptitudes and the Dodge source display.
- Adds independent Low/Standard/High Apparel Grades, Craftsmanship-based maximum-grade limits, Craft DC/TN indicators, and corrected layer-based Apparel Bonus, Armor Defense/DR, Combat Clothing Defense, and Weights penalties.
- Corrects Apparel Grade gating to the old Craftsmanship requirements: Low/Qualified, Standard/Expert, High/Master. Master craftsmanship now permits High grade. Adds the missing Novice (TN 6) Craftsmanship choice for Apparel; Novice is stored as a module override while preserving the base system’s valid 1–5 field range.
- Refines the new level controls to inherit Basic Information typography and use a text-edit cursor, while matching the Progression summary’s bold 20px gold level styling (including during editing).
- Adds inline character-level editing to the Main tab Basic Information row and the Progression summary. Values commit on blur/outside click, clamp to the legal 1–30 range, and update the actor through the native level field so tier and all level-dependent sheet calculations refresh together. The Main tab also displays the derived Tier of Play beside Level.
- Gravity enforcement now applies the configured Strike/Dodge/Wound penalty to the temporary combat preparation snapshot (without accumulating it on the actor), and failed automatic checks set the native `prone` Combat Condition while applying the configured Life Point loss. Gravity checks now use the DBU attack/skill chat-card layout and inherit per-actor Chat Card theme colors. Tension Automated mode blocks the Duel action below Tension 4 with a Foundry notification; Warnings mode adds visible notices to the Combat section and Duel chat cards.
- Tension restriction summaries now exclude all Manifested Power transformations and the new Temporary State category from both individual Transformation Maneuver locks and combined-transformation calculations. Shapeshift is categorized as a Temporary State, and the catalog/type dropdown now exposes Temporary State for other temporary tracked powers; existing Shapeshift entries are migrated automatically.
- Adds a compact chat-header override (`10px` line height) and forces chat flavor/whisper header fields to `width: 100%`, preventing Gravity Check flavor text from overflowing the chat panel.

## Unreleased — optional old-rules systems

- Adds GM-facing **DBU Environment** controls for local-rules Gravity and Tension, with per-character opt-out switches. Gravity supports degree selection, automatic start-of-round checks, prone/Life Point failure consequences, and chat cards. Tension supports Manual, Warnings, and Automated modes plus current/maximum tracking.
- Adds persistent Bio-tab panels for **Injuries**, **Roles**, and **Cooking & Hunger**. Injuries can be enabled/disabled individually, include regeneration detection, and expose separate Roll Injury and Apply Injury chat-card actions that require a targeted actor. Cooking stores hunger, ingredient count, and meal effects; Roles store selectable role assignments and active state.
- Fixes an actor-sheet render failure in the downtime history overlay (the hook now receives the actor it passes), so Bio-tab panels and downstream Active Effects can finish rendering. Cooked-meal benefits now create schema-valid Custom Buff entries with numeric IDs, names, defaults, and duplicate-ID repair before applying them. Elite role attribute allocations are applied to prepared Attribute Scores while the role is active and are surfaced in the Main-tab Attributes effects group.
- Shows active world Gravity and Tension effects inside each character's Main-tab Combat Conditions panel, honoring that character's optional-rule toggles. Saving DBU Environment settings now refreshes open character sheets so the displayed effects update immediately.
- Tension summaries now list the exact restrictions still locked at the current level (Duel, Weights, Ultimate Signatures, and applicable Transformation thresholds), removing each entry automatically once its threshold is reached.

## Unreleased — preparation-order and resource synchronization

- Favored TP is now consumed **before** ordinary Free TP and before the native 8-TP floor, so it can reduce a Signature Technique below 8 TP (including to zero) without changing its KP calculation or normal TP limits. The Techniques panel shows the consumed amount compactly as `Fav. TP`; redundant pool/combat notices were removed, and the `Favored +1` charge note now sits after the editable charge field.
- Removes the redundant `Unique Profile KP` line from the right-side cost breakdown; the applied Profile surcharge is reflected only in Final KP and the applied-profile rules card.
- Corrects Signature Technique KP calculation to round `1/5` of the actual Technique Point value **up**, per the old rules (`Math.ceil`), while preserving the Profile minimum and Free TP behavior.
- Restores the supplied old-rules Profile metadata and effects at the overlay layer, including the old Damage Categories and corrections for Beam/Mega Flare Energy Charges, Explosion Strike, and Kiai Critical Targets. Existing conditional battlefield effects remain represented in the Profile rules text where they require a target or encounter decision.
- Fixes Talent deletion for progression-granted Talents: deleting one now clears its matching progression source at the same time, preventing the native progression synchronizer from recreating it. Energy Control target selections are saved through a direct actor flag update and are cleared when Energy Control is removed.
- Implements **Favored Technique** selection. The selected Signature Technique gains its automatic `+1` Energy Charge (shown in Base Energy Charges while preserving the editable stored value), and receives a calculated `4(bT)` Favored TP pool that reduces displayed Signature TP without altering KP calculations or the actual Technique TP value.
- Implements **Unique Technique**. The Favored Technique receives a clearly marked second Profile selector with the same Foundation/Magical Flavor options as its normal Profile selector, a visible applied-profile rules card, and the correct `½` applied Profile KP surcharge. Naturally Ultimate Favored Techniques waive that surcharge and upgrade their Energy Charge dice by one category; the implemented profile mechanics cover charge, Cutting, Crushing, Powered, Mega Flare, and damage-category effects, while the displayed profile rules retain the remaining conditional/encounter effects for play.
- **Rules correction — Shapeshift Weapon form:** removes the self-applied Might-to-Wound bonus from the Shifter's own Signature Techniques and other attacks. Shapeshift grants that bonus only to a different character wielding the Shifter as a Weapon.
- **Rules correction — Energy Control and Technique Master:** both now target only Signature Techniques and **Technical** Unique Abilities. Magical Unique Abilities, including Shapeshift and Illusion, no longer receive either reduction; stale prior selections are retained but have no effect.
- Restored the Skills-table enhancement after a render-hook argument mismatch prevented the **Traits**, **Natural**, and **Misc** columns from being rebuilt. Its layout now totals 100% width so all eight columns remain visible.
- Moves **Dark Evolution** Monster Trait selection to the Traits tab. Its complete Monster Form trait list is available there, excluding only the rules-prohibited Mutating Beast.
- **Bestial Monster** selected through Dark Evolution now creates its own source-aware Bestial Trait allocation in the Traits tab and feeds the chosen Trait into DBU’s active Bestial automation while Mutation is active.
- Adds a saved, per-Mutation expand/collapse chevron to the Dark Evolution Monster Trait panel.
- Adds **EPIC**, a mutually exclusive alternate sheet header with red Life Points and blue Ki Pool power-up energy silhouettes. EPIC reuses the ALT1 portrait zoom control and in-place resource editing, while rendering only the active alternate layout.
- Moves all character-sheet appearance controls into a new **Customize** action in the Foundry window header. Adds Header Themes, persistent Color Themes, named saved configurations, and import/export configuration hashes.
- Extends the customizer with resettable Background and Plain Text colors, live chat-card colors/previews, a Bright/Text chat-color match action, and compact preset action rows. Bright Color now correctly drives alternate-header portrait rings and Skills final bonuses.
- Ensures every customizer workflow (save, delete, load, and import) returns to the current full-featured Customize panel rather than an obsolete dialog layout.
- Extends Color Themes to the Base cards, Transformation Trait dialogs, Unique Ability cards, and Downtime Period History benefit/choice controls. Skills final totals now consistently use Bright Color, while the Attribute contribution value uses Text Color.
- Completes Chat Card recoloring: applied-effect and advantage panels use Chat Card 2, Strike/Wound labels and result plates use Bright Color, and Pay Ki buttons use the Ki Pool color.
- ALT1 Life Points and Ki Pool values now edit in place: only the current value becomes an unboxed text field, while `/maximum` remains visible. Clicking anywhere outside that value, including another sheet tab or outside the sheet, commits and closes the edit.
- Re-prepares every DBU character actor once after the module finishes its ready-time actor and sheet patches. This prevents the first displayed sheet from retaining derived data calculated before the overlay was installed.
- Adds a guarded resource reconciliation pass: if Life Points or Ki Pool was full before an automation-driven maximum changes, its current value is updated to the new maximum. Damaged resources and explicit current-resource edits are never overwritten.
- Runs the same full-resource reconciliation after later actor updates, covering active Trait, Talent, Transformation, and Downtime changes without requiring repeated browser refreshes.
- Ensures completed Downtime Attribute rewards are present in the early preparation pass before native derived values such as Scholarship, Gifted Student, resources, and Skills are calculated.

## 0.1.77 — Active Shapeshift Weapon Signature effects

- An active Shapeshift **Weapon** now treats matching Weapon-based or Weapon Assisted Signature Techniques as attacks made with the integrated Shapeshift Weapon.
- **Superseded by the Unreleased Shapeshift rules correction:** this initially applied a Weapon-form Might Wound bonus to the Shifter's own attacks. The current module does **not** apply that bonus; Weapon Size modifiers, **Artisan**, **High-Tech**, **Giant Weapon**, **Super Heavy**, and **Targeting System** effects remain for qualifying Signature Techniques.
- Applies **Magic Staff**’s `-2(T)` Signature KP reduction to matching Magic techniques and **Warding Weapon**’s `+4(bT)` Damage Reduction to Status while the form is active.
- Adds a per-technique Shapeshift Weapon breakdown in the Techniques tab. Target-, action-, or encounter-dependent Weapon Quality effects remain visible as rules references and are not falsely applied as permanent bonuses.

## 0.1.76 — Energy Control selected target match

- Fixes Energy Control’s active-rule text match to recognize the actual “for your **selection**” wording. Its chosen Signature Technique or Unique Ability now receives its own `-2(T)` reduction in addition to Technique Master where applicable.

## 0.1.75 — Maximum Charge Energy Charge dice

- Implements **Maximum Charge** for Ultimate Signature Techniques. Each Energy Charge’s Wound die advances one category: the normal Signature `d8(T)` becomes `d10(T)`.
- Adds a capped DBU die-category ladder for this and later die-size effects: `d4`, `d6`, `d8`, `d10`, `d10+d4`, `d10+d6`, `d10+d8`, `2d10`, through `3d10`.

## 0.1.74 — Restore v0.1.70 catalog cleanup

- Restores the shared catalog initialization helper and Magical Flavor’s shared authoritative TP lookup after confirming that the base system—not this cleanup—enforces the 8-TP Signature Technique minimum.

## 0.1.73 — Targeted rollback of v0.1.70

- Restores the pre-v0.1.70 direct catalog initialization sequence at both module initialization and ready-up.
- Restores Magical Flavor’s literal `2 TP` initialization value instead of resolving it through the shared Signature Technique cost map.
- Preserves v0.1.71 and v0.1.72 Shapeshift functionality unchanged.

## 0.1.72 — Shapeshift Vehicle status and Unique Ability KP corrections

- Corrects **Shapeshift** Final KP to independently apply its active sources: **Shapeshift Diploma** `-2(T)`, selected **Energy Control** `-2(T)`, **Technique Master** `-2(T)`, and active **Spirit Control — Body, Mind and Spirit L3** `-Z(T)`. The Final KP tooltip now identifies each applied source. Shapeshift maintenance always uses one-half of the final cost, rounded down.
- Applies the same separate Energy Control / Technique Master accounting to Signature Techniques, so a selected Technique covered by Technique Master receives both rule sources without double-counting either one.
- While an active Shapeshift has a Vehicle effect, applies its selected Output speed to both Status speed fields, applies Output and Vehicle Size Defense values using base Tier scaling, and shows a clear active Vehicle summary in Status.
- Implements repeatable **Armor Plating** ranks (up to 3, budget-checked) for a Shapeshift Vehicle and applies `2(bT)` Damage Reduction per selected rank while that Vehicle form is active.
- Restyles Vehicle Weaponry add/remove controls and adds a compact Armor Plating rank control to better match the DBU sheet design.
**System target:** Dragon Ball Universe RPG - Old System (`DBU-MRR-OLD`) 1.0.3  
**Foundry compatibility:** Foundry VTT v13 (verified through v13.351)  
**Document status:** Maintained feature inventory — update this file whenever the module gains, changes, or removes functionality.

## 0.1.71 — Shapeshift Vehicle Weaponry

- Makes Vehicle **Weaponry** repeatable at `2 BP` per purchase. Each purchase opens its own ranged Weapon configuration using the same Type, Size, Category, and up-to-three-Qualities controls as Shapeshift’s Weapon effect.
- Vehicle Weaponry is limited to **Energy** and **Magic** Weapons. Existing legacy Weaponry checkbox selections safely migrate to one default Energy ranged weapon when next opened or saved.
- Adds active Shapeshift Vehicle Weapons to the Combat tab’s attack-source list only; they never create or copy Signature Techniques.
- Vehicle Weaponry uses the Pilot’s normal armed Strike formula. For Energy Weapons, it replaces the ordinary Force contribution to Wound with the Vehicle Output bonus: Very Low `1(bT)`, Low `2(bT)`, Average `3(bT)`, High `4(bT)`, or Extremely High `5(bT)`.

## 0.1.70 — Catalog initialization maintenance refactor

- Consolidates the repeated catalog setup sequence used during module initialization and ready-up, without changing its timing or behavior.
- Makes **Magical Flavor** read its TP cost from the same authoritative Signature Technique cost map used by the rest of the module, eliminating a duplicate hard-coded value.
- Audit confirmed that active DBU sheet wrappers have unique targets; no duplicate active wrapper or function declaration was removed. The unused legacy script remains preserved but is not loaded by `module.json`.

## 0.1.69 — Signature Technique Advantage & Disadvantage rule-cost reconciliation

- Reconciles every Advantage and Disadvantage listed in the supplied old-rules document to its exact per-rank TP cost and rank cap, for both new selections and existing Signature Techniques.
- Leaves every unlisted system option visible and available.
- Adds the four listed Advantages missing from the base catalog: **Ki Extension**, **All Consuming**, **Katchin Throw**, and **Magic Barrage**.
- Recalculates each existing selected row's displayed TP without writing a migration into actor documents; calculations and displayed Signature TP use the corrected values immediately.
- Restores the native **KP Reduction** display to the absolute total TP granted by the selected Disadvantages, while retaining the corrected Final KP formula so those TP reductions cannot be subtracted a second time.

## 0.1.68 — Correct Inefficiency rank scaling

- Corrects **Inefficiency** to add `+4(T)` KP per rank. Two ranks now add `+8(T)` KP total, rather than incorrectly adding `+8(T)` for each rank.

## 0.1.67 — Inefficiency Signature KP increase

- Adds **Inefficiency**’s explicit KP increase after calculating the Signature’s base KP. This is intentionally distinct from ordinary negative TP disadvantages: Inefficiency changes KP directly, while a normal negative TP Cost does not receive a second KP subtraction.

## 0.1.66 — Do not double-count Signature disadvantages as KP reductions

- Fixes Final KP subtracting every negative **TP Cost** from a Technique’s disadvantages a second time. Those values already shape the actual TP total used in the KP formula; they are not standalone KP reductions. Profile Signature reductions and active Energy Control/Technique Master reductions remain applied normally.

## 0.1.65 — Signature KP wrapper activation fix

- Fixes the v0.1.63/0.1.64 Signature KP correction not activating: the module deliberately permits only one wrapper per sheet method, so the second overlay never ran. The floor-based KP calculation is now consolidated into the active Technique preparation wrapper.

## 0.1.64 — Signature KP fifths round down

- Changes the Signature Technique KP formula from `ceil(actual TP / 5)` to `floor(actual TP / 5)`. For example, an 8-TP Beam is now `10 + floor(8/5) = 11(T)` before reductions; no supplied profile rule specified rounding up.

## 0.1.63 — Signature Technique KP order of operations

- Corrects Signature Technique KP calculations to use the listed Profile KP cost plus `ceil(actual TP / 5)` before any reduction. **Free TP** now reduces only the paid TP total, never the Technique value used for KP.
- Initially applied the native Profile Signature reductions (Blitz `−3(T)`, Launching `−2(T)`, Explosion `−3(T)`), disadvantages, and Energy Control afterward. v0.1.66 subsequently removed the generic Disadvantage second subtraction; the `½ listed Profile KP` minimum remains enforced last for every Profile except Sphere and Spell.
- Corrects Energy Control’s `−2(T)` to reduce the displayed KP coefficient once, rather than incorrectly multiplying the reduction by Tier a second time.

## 0.1.62 — Individual Talent collapse control

- Adds a per-Talent expand/collapse chevron immediately left of the right-aligned Remove Talent control. It uses the same compact visual language as Trait controls, hides only that Talent’s details, and remembers each Talent’s chosen state.

## 0.1.61 — Prepared Downtime Attribute baseline

- Moves completed Period History Attribute rewards into the prepared raw Attribute score before DBU performs its own modifier, resource, aptitude, and Gifted Student calculations. Studying’s `+2 Scholarship` and Resting’s `+2 Personality` now behave as fully functional core Attribute increases while retaining History as the reversible source of truth.

## 0.1.60 — Downtime Craft specializations

- Sets the Period History labels to fixed readable columns: period `80px` wide in bold grey and DT `50px` wide in orange.
- Gives every **Studying** Craft Skill Rank its full Craft specialty list: Basic Item, Apparel, Weapons, Vehicles, and Custom. Selecting Custom reveals a persistent editable specialty-name field; the completed activity only applies after that name is supplied.

## 0.1.59 — Downtime Scholarship and Gifted Student status

- Fixes **Studying**’s `+2 Scholarship` timing: the benefit now refreshes both Gifted Student derived values after all Downtime Attribute rewards apply, so crossing Scholarship 4/8 immediately grants the correct Skill and TP bonuses.
- Adds an automatic **Attributes** Active Effects group. When Scholarship qualifies, it displays Gifted Student with the current Scholarship score, Skill Check bonus, and TP-per-Skill-Improvement bonus.

## 0.1.58 — Gifted Student and persistent Downtime choices

- Enforces **Gifted Student**’s skill bonus directly from Scholarship: `+2` at Scholarship 4–7 and `+4` at 8+. This applies to every regular Skill and its rolls.
- Rebuilds each module-created **Craft specialization** row from its own rank, attribute, and Gifted Student value, so Craft and Craft (Specialization) receive the same correct `+2/+4` bonus and show an accurate breakdown.
- Makes every limited Downtime activity’s current **lifetime use count** directly editable. The normal maximum remains displayed and the new value is used by the native availability checks.
- Removes the temporary **Downtime Benefits & Choices** panel. Choice controls now live inside the matching finalized **Period History** entry, remain editable after the period is over, and apply their ledger-backed effects whenever their selections become complete.
- Allows a Downtime period to be finalized before all choices are selected; incomplete entries simply provide no benefit until their History controls are completed. Preserves Mentor/Deep Focus **Use Again** controls during an active period.

## 0.1.57 — Surgency and Rapid Learner

- Applies every active passive that says it increases **Surgency** to the displayed Healing Surge formula, including `X(T)` and `X(bT)` scaling. Archetype Focus L2 therefore contributes its active `+2(T)` Surgency bonus. Toggling the passive off in Active Effects removes it immediately.
- Reworks **Rapid Learner** TP to use the active-passive state and actual current Skill Improvement rows. It grants `+3` per qualifying Skill Improvement on Progression and the shared available-TP total used by Techniques, Auras, and Unique Abilities; switching it off removes all of those bonuses.

## 0.1.56 — Progression Skill Improvement TP cleanup

- Prevents a Level 1 (or later) **Skill Improvement** default TP amount from surviving after that Progression row is changed to Talent Addition, Attribute Addition, or Character Perk. The stale TP field is cleared as part of the same sheet update.
- Corrects existing affected characters immediately during sheet preparation: TP stored on a row that is no longer a Skill Improvement is excluded from both Progression and shared Technique/Aura/Unique totals.
- Removes the module's custom Technique Point source-inspector overlay and restores the normal sheet hover behavior.

## 0.1.55 — Technique Point inspector placement

- Anchors the Technique Point source inspector just to the **right of the mouse pointer**, preventing the card from being positioned off-screen to the left. The card contracts to the remaining viewport width when necessary.

## 0.1.54 — Technique Point source inspector

- Adds a hover- and keyboard-focusable **Technique Point source inspector** to the Total Tech Points summary on Progression and the shared Total Technique Points/Total TP summaries on Techniques, Auras, and Unique Abilities.
- The inspector itemizes traceable sources: level-specific Progression entries, the shared starting pool where that native summary uses it, Gifted Student, Custom Buff TP-per-Skill-Improvement effects, Rapid Learner, and completed Downtime rewards.
- Preserves the DBU system's displayed total exactly. If the native summary contains a value it does not expose as an individual source, the inspector reports that reconciliation explicitly as **Native system adjustment not itemized by DBU** instead of inventing a source.

## 0.1.53 — Downtime rewards and stable Modify Ki

- Makes every native **Downtime Activity** apply its actual rules benefit through a module-owned, source-tagged reward ledger.
  - Basic Training allocates two non-Scholarship/Personality Attribute Points; Technique Training grants +15 TP; Transformation Training grants +1 Stress Bonus.
  - Reinforcing Form selects Mastery for an Alternate/Legendary Form or Control/Surpass Power Improvement for an Enhancement Power; Heartbeat Training adds Heartbeat to a selected eligible Transformation.
  - Unlocking Form selects a catalog Transformation and adds it as a real inactive Transformation after the user verifies prerequisites, Tier, and racial requirement.
  - Resting grants +1 Karma, +2 Personality, and a selected Personality-skill rank; Studying grants +2 Scholarship and two selected skill ranks. Craft selections also select a Craft specialization and correctly appear/roll as that specialization.
  - Base Building selects a Base, grants it +2 usable Dev Points, and grants +1 Personality and +1 Scholarship.
- Adds choice controls for all choice-bearing **Downtime Modifiers** above Period History: Training Partner, Strenuous, Deep Focus, and Crafting. Training Partner's Technique option selects the individual Signature Technique or Aura receiving its +5 TP maximum. Mentor and Deep Focus also expose a **Use Again** control when their rules permit a repeated activity.
- Strenuous tracks its two-encounter Max Life penalty, removes one encounter when the sheet starts a new encounter, and applies its selected Attribute Point and TP. Crafting exposes its Equipment Point reward total (`2 × Craft ranks`).
- Downtime choices must be completed before ending their period. Undoing an activity, cancelling the period, or deleting its History entry removes the matching ledger rewards.
- Adds a **Modify Ki** companion to the baseline-aware Modify Life control. It displays `Base + Effects = Total`, exposes automated Ki sources, and edits only the manual baseline. Spirit Control and Unification Ki bonuses are applied before the sheet renders to prevent reload-time Ki-pool jumps.

## Scope and integration model

TWF DBU Fixes is an overlay module. It does **not** alter the DBU system’s source files. Instead, it wraps selected character-sheet and actor-preparation methods, injects sheet controls, adds local catalog entries, and stores module-owned state in actor flags. This makes the module useful as an implementation reference, but upstream adoption should preferably reimplement the behavior natively rather than copying DOM-dependent patches wholesale.

The module applies only to DBU character actors. Module-owned persistent data is stored under `flags.twf-dbu-fixes`, including talent selections, Craft specialties, trait display state, Bestial Trait selections, Genetic Majin selections, signature roll-link choices, sheet appearance, Balanced Energy sources, Bases, and Unification attribute allocations.

## Signature Techniques and combat rolls

- Adds a **Temporary Technique** tracking checkbox beside Limit Break. It is module-owned metadata only and intentionally has no rules effect.
- Adds a visible **Drag to sheet** handle to each owned Signature Technique. Dropping it onto a different owned character sheet copies the full technique with a fresh local ID, retaining the source safely.
  - The Signature Technique delete control is constrained to a 200px maximum width so the header remains usable with the transfer handle.
- Corrects **Free TP** so it reduces the full Signature Technique TP cost, including the normal base cost (8 TP) and Ultimate base increment where applicable, without allowing a negative total.
- Adds the missing **Magical Flavor** Magic-foundation technique advantage.
  - Adds selectable Energy-profile equivalents labelled `MF Sphere`, `MF Blast`, `MF Beam`, `MF Kiai`, `MF Cutting`, `MF Explosion`, and `MF Rapid Fire`.
  - Uses the selected underlying Energy profile’s effects, base Ki Point cost, and minimum Ki Point cost while keeping the technique Magic-based.
  - Displays a sheet hint explaining the Magical Flavor behavior.
- Makes the otherwise invisible **Base Energy Charges** and **Extra Energy Charges** fields readable and editable through the module’s sheet styling.
- Adds a Technique diagnostic line identifying wound-dice sources such as Energy Charges and Super Stacks, so unexpected wound dice are traceable.
- Corrects **Wound (Energy)** and **Wound (Magic)** custom Buff/Debuff values so they affect Energy and Magic Signature Technique wound rolls, like the existing Wound (All) behavior.
- Implements **Magic Blaster** while its passive is enabled: Magic attack wound rolls gain `+2(T)`.
- Implements **Energy Control** and **Technique Master** Ki Point reductions for Signature Techniques.
  - Energy Control can target one Signature Technique or Technical Unique Ability.
  - Technique Master extends that reduction to all Signature Techniques and Technical Unique Abilities.
  - Both reductions stop applying when their corresponding Active Effects toggle is disabled.
  - Final KP and maintenance KP shown on relevant techniques reflect the reduction.
- Implements **Archetype Focus** foundation selection (Physical, Energy, or Magic).
  - Applies `-1` Critical Target to Strike and Wound rolls for Signature Techniques of the selected foundation.
  - Adds a yellow, visible note in the affected Signature Technique roll section.
- Implements conditional Critical Target reductions from racial traits and caps all resulting Critical Targets at 7.
  - **Red Eye:** `-1` Strike and Wound CT for Signature Techniques.
  - **Transfiguration Beam:** `-1` Strike CT for Energy and Magic attacks only.
  - Conditional reductions stack when their conditions are all met, subject to the CT 7 floor.
- Adds per-technique **Twin-Linked** and **Dead-Link** roll choice controls.
  - A technique can select Strike *or* Wound for Twin-Linked and/or Dead-Link as allowed by the rules.
  - The two choices cannot conflict on the same Combat Roll.
  - Twin-Linked rolls twice and uses the higher result; Dead-Link rolls twice and uses the lower result.
  - Harsh Focus and normal system roll paths are preserved around this behavior.
- Prevents a Signature Technique roll while an active Aura has **Harsh Focus**, with a Foundry error notification.

## Skill system, Skill rolls, and Craft

- Replaces DBU character-sheet Skill Check rolls with DBU-styled chat cards matching the system’s attack-card presentation.
  - Shows formula, Natural Result, Critical Target, result, and applicable bonus breakdown.
  - Uses a single d10 Base Die for Skill Checks and no Tier of Power extra dice.
  - Uses the Skill Check critical result of `+1d4` rather than attack-style critical dice.
  - Uses the Skill Check botch penalty of `-2`.
  - Supports Dice So Nice when available.
- Enforces Natural Result rules for Skills:
  - Natural Result modifiers can change the d10’s Natural Result but clamp it to 1–10.
  - A Natural Result bonus can therefore turn a 9 into a 10, but never an 11.
  - Critical checks use the adjusted Natural Result.
- Calculates Skill Bonuses with the rules-based Attribute contribution: one-half of the assigned Attribute Score, rounded down, plus `+2` per rank.
- Extends the Skills table:
  - The **Attr** column shows the Attribute contribution in yellow (for example, `Scholarship +3`).
  - Adds **Traits**, **Natural**, and **Misc** columns.
  - Misc is a persistent, per-skill editable numeric bonus with sheet-matched controls.
  - The final Bonus cell has a hover breakdown that includes only non-zero sources, such as Attribute, Ranks, Traits, Natural, Misc, Buffs, equipment, or Aura penalties.
- Implements applicable skill modifiers in the table and rolls, including:
  - **Genetic Genius** Critical Target reduction for all Skill Checks.
  - **Red Eye** `+2` Perception.
  - **Distracting Aura** `-1` to all Skill Checks per rank while active.
  - Native Gifted Student bonuses are retained in the displayed calculation.
  - Straightforward Unique Ability bonuses: Down Burst (Bluff and Concealment), Healing Hands (Medicine), Illusion (Bluff), Metamoran Fusion Dance (Performance), and Para Para Dance’s Performance CT reduction.
- Adds full **Craft specialization** support.
  - When Craft is selected in a Progression Skill slot, adds a dedicated next-row specialty control for Basic Item, Apparel, Weapons, Vehicles, or Custom.
  - Custom exposes a text input for the specialty name.
  - Each Craft specialty is stored against its own Progression Skill slot rather than being shared or reset by another Craft entry.
  - The Skills tab displays one row per owned Craft specialty (for example, `Craft (Weapons)`), with ranks based on the corresponding specialty choices.
  - Craft roll resolution uses the applicable specialty rank.
- Implements **Genius Designer** Craft effects:
  - `+1` Natural Result to all Craft checks, both visibly in the Natural column and mechanically in the roll, subject to the Natural 10 cap.
  - Adds an owned-specialty selection control for its second effect.
  - While its applicable passive is enabled, all Craft checks use the highest owned Craft specialization rank/bonus as required.

## Racial Traits, Bestial Traits, and trait presentation

- Moves active **Racial Life Modifier** bonuses into the resource calculation phase instead of waiting for the system’s late racial-trait pass.
  - This prevents maximum Life Points from briefly loading without applicable trait bonuses and then shifting after a character sheet refresh.
  - The Status panel’s **Modify Life** control now shows the total Racial Life Modifier with an explicit `Base + Traits = Total` breakdown. Focusing it exposes the saved baseline for editing; trait-derived values remain automatic and cannot be accidentally baked into the baseline.
  - Native late-applied racial/Bestial life bonuses are de-duplicated after the early calculation, including Bio-Android Genetic Resilience, Majin Roomy Biology, and Environmental Adaptability.
- Fixes **Alternate Sight** automation.
  - Its `+1` Perception Skill Check bonus now flows into the Skills tab, Skill roll, and its breakdown.
  - Its Dodge Natural Result bonus is now evaluated before critical/botch results and is explicitly shown in the Dodge chat card (for example, `Nat 8 + 1 = 9`).
- Adds an interactive **Bestial Traits** section to the Traits tab, styled to match native trait cards.
  - Includes source tracking, add/remove controls, trait descriptions/effects, option selectors, proper trait-card styling, and a displayed source/maximum count.
  - Enforces the relevant individual source limits without imposing an incorrect character-wide cap on separate prebuilt Shapeshift forms.
- Separates Bestial Traits into distinct, labelled **source panels** rather than one combined card list.
  - Each racial source retains its own selector, selected Traits, count, and source name.
  - Each Shapeshift Exchange source is labelled with its actual Transformation name plus Exchange number, so multiple prebuilt Shapeshift forms remain distinct.
  - A Bestial Trait may be selected once for each distinct Shapeshift Transformation, including the same trait on different forms. Multiple Exchange effects belonging to one Transformation cannot select the same trait twice.
  - Adds a persistent **Minimize sources / Expand sources** control that collapses or restores all Bestial source selection panels at once.
- Adds a persistent **Show hidden** toggle beside Default collapsed in the Traits information bar.
  - On by default, it preserves the existing greyed inactive/disabled trait presentation.
  - When off, hides inactive/disabled racial, Bestial, and inherited Omega Trait cards instead of showing them greyed out.
  - Hides inactive Shapeshift Bestial source panels and their selection controls rather than merely greying them.
  - Also hides inactive module-provided Transformation Traits and Other/Bestial rows in the Main tab Active Effects panel.
- Detects and supplies Bestial Trait grants from implemented racial sources:
  - Part Beast — 2 traits.
  - Feline Build — 2 traits, with its allowed trait set and Feral Agility handling.
  - Dragonic Physique — 1 trait.
  - Monstrous — repeatable Bestial Trait selection where the trait option grants it.
  - Wonders Tech Zombie — 3 traits.
- Integrates **Shapeshift** exchanges with Bestial Traits.
  - Each selected Exchange Racial Trait effect grants a separate Bestial Trait selection.
  - Shapeshift-provided Bestial Traits appear in the Traits tab and Active Effects’ **Other** group.
  - They are greyed, disabled, and default-collapsed while the source Shapeshift transformation is inactive.
- Adds a persistent **Default collapsed** toggle on the Traits information bar.
  - Sets the default display state for trait cards without locking the user out of individual expansion/collapse.
  - Persists each card’s own expansion state by stable trait identity.
  - Includes compatibility handling for native trait collapse controls and Bestial Trait cards to prevent prior double-toggle/stutter and cross-card state errors.
- Implements the racial life modifier bridge for traits such as **Roomy Biology** / **Environmental Adaptability** where needed.
  - Applies `+2` Life per level when the applicable passive is enabled.
  - Supports Majin-style racial life modifiers acquired via Genetic Focus/Splicing without double-counting a base Majin.
  - Environmental Adaptability’s life increase is removed again when its own Active Effects toggle is disabled.
- Adds the currently selected option and option text to relevant Bestial Trait displays in Active Effects.
- Makes **Genetic Splicing** selections more compact and responsive (two columns at usable widths, one column when narrow).
- Adds Majin Secondary Racial Trait selectors for both **Genetic Splicing** and **Genetic Focus** when Majin is selected.
  - Adds the selected Majin trait to the actor’s racial traits.
  - Safely removes only module-added selections no longer referenced, preserving manually owned racial traits.
- Implements **Rapid Learner**’s `+3 TP` per Skill Improvement retroactively, while its passive is enabled.

## Transformations, Cybernetic Enhancements, Shapeshift, and Manifested stacks

- Adds per-row **move up / move down** controls immediately before a Transformation’s delete button.
  - Reordering preserves transformation-specific trait choices, Bestial source references, Active Effect toggle states, and Balanced Energy source references while remapping their index-based data.
- Adds a **Token Variant Art** picker to the Transformations tab’s Token Images header.
  - It opens Token Variant Art with the character’s own Token Album entries as its selectable image list, allowing an owner to use those images without manually configuring the module’s world image directories.
- Adds the missing **Cybernetic Enhancements** entry to the Transformation Catalog as a manifested power.
  - Supports its stack limit and base attribute effects.
  - Provides a native-style Cybernetic Traits dialog modeled after existing Transformation trait selection.
  - Supports Cybernetic Trait selection count progression (3 at first stack, then 2 additional per stack).
  - Includes Cloaking System, Rocket Sleeves, Emergency Energy Supplies, Signature Amplifier, Synthetic Muscle, Armor Plating, Life Support, Nanomachine Repair, Integrated Weapon, Robotic Limb, Onboard Computer, and Mental Supercomputer.
  - Shows Cybernetic Trait effects in the Main tab’s Transformation Traits Active Effects group rather than incorrectly placing Cybernetic Enhancements in the normal Traits list.
- Adds **Shapeshift** to the Transformation Catalog and provides a custom, sheet-styled Traits configuration dialog.
  - Presents Shapeshift as an information/configuration tool for the ability’s passive disguise and selected effects.
  - Allows up to three selected effects, matching the maximum Action expenditure: Exchange Racial Trait, Change Size Category, Vehicle, and Weapon.
  - Each Exchange effect has its own dropdown of eligible Secondary Racial Traits to temporarily disable. Bestial Trait selection remains in the Traits tab instead of that dropdown.
  - Change Size provides a direct Size Category selector.
  - Vehicle configuration provides size, Output, and an 8-BP budgeted quality checklist. It prevents selections that exceed the budget and displays selected configuration information.
  - Weapon configuration provides Type (Physical/Energy/Magic), Size, category appropriate to Type, up to three qualities, and marked Special/GM-approval qualities.
  - The configuration is summarized on the Transformation where applicable.
- Adds a **Stacks** numeric column beside Grade in the Transformations table for manifested powers.
  - Respects a manifested entry’s maximum stack count.
  - Shows an em dash for non-manifested transformations.
  - Uses the stack count as `Z` and expands `Z`/`Z(T)` text in Transformation Active Effects.
- Implements key **Spirit Control** behaviors.
  - Body, Mind and Spirit level 2 grants `Z × character level` maximum Ki while the transformation and effect are active.
  - Body, Mind and Spirit level 3 reduces Unique Ability KP by `Z(T)` while active.
  - **Balanced Energy** provides a Trait-dialog chooser: one previously unowned Unique Ability with base TP cost 15 or less per Spirit Control stack, added as Free.
  - Balanced Energy-granted abilities display `Added by Spirit Control — Balanced Energy` in the Unique Abilities tab.
- Adds Transformation Traits to the Main tab’s Active Effects area.
  - Includes toggles for generated Transformation trait effects.
  - Traits from inactive transformations are automatically greyed and their toggle is disabled.
  - Adds a separate **Other** group for Shapeshift-provided Bestial Traits and similar nonstandard sources.
- Reduces Transformation Traits button width to 100px and centers it without retaining an unnecessarily wide fixed cell.

## Unification and Omega (v0.1.47)

- Adds **Unification** as a Fusion Type in the Fusion tab.
  - Uses the system’s ordinary `fusedCharacterIds` links, rather than a parallel actor list, so linked Secondary Characters remain recognizable Fusion data.
  - Lets the GM/player link any character actor; racial, Dragon Ball set, Reclusive Form, adjacency, consent, and level requirements deliberately remain table-enforced rules.
  - Presents an in-sheet Unify Maneuver reference: 3 Actions, no KP cost, and the Primary/Secondary Character result.
  - Provides a separate card for every Unified Secondary Character, including its level and base Tier.
  - Provides persistent per-secondary allocation of `2(bT)` Attribute Points, using that Secondary Character’s base Tier. Allocations are limited to that character’s available points and apply to Attribute Scores.
  - Mechanically applies the unambiguous Primary Character benefits for every linked Secondary Character: Max Life Points and Max Ki Points as if the Primary had gained one Power Level, Capacity Rate as if one Power Level had been gained, and `+1` Stress Test Dice Score.
  - Shows the aggregate applied Max LP, Max KP, Capacity, and Stress Test values in the Unification panel.
- Adds a custom **Omega Traits** dialog for the Omega manifested transformation.
  - Provides one Star Character dropdown per current Omega stack (up to six), drawing only from the actor’s linked Unification Secondary Characters.
  - Prevents the same linked character from being selected as more than one Star Character.
  - Shows the selected target’s Supernatural Power and its key follow-up effect directly below the corresponding Star Character selector.
  - Clearly reports `The chosen Unify target does not have a Supernatural Power selected` when a selected target has no recorded power, and identifies a missing Supernatural Powers trait as the cause when applicable.
- Adds an **Omega — Inherited Supernatural Powers** section in the Traits tab.
  - Shows every resolved, non-duplicate Supernatural Power separately from the character’s own Supernatural Powers trait.
  - Grey-disables the inherited cards while the owning Omega transformation is inactive or its Power Absorption L2 Active Effect is disabled.
  - Applies inherited Sinister Dragon passive Natural Result effects and inherited Ominous Dragon conditional combat bonus while the relevant Omega effect is active.
  - When a selected Star Character’s Supernatural Power is already possessed, applies the rules replacement of `+1` Maximum Life Point per Power Level; this stacks for each qualifying duplicate while Omega is active.

## Auras

- Corrects Aura advantage TP cost progressions:
  - Flashy Aura: 4 / 5 / 6.
  - Range Extension: 2 / 3 / 4.
  - Burst Aura: 7 / 8 / 9.
- Enforces **Base Aura**: prevents activating it while an Alternate Form, Legendary Form, or Transcendent Enhancement is active, with a clear Foundry notification.
- Implements **Burnout** leave behavior: when leaving an active Burnout Aura, enables the Fatigued condition and notifies the user.
- Implements **Infusion** owner behavior: while infused, the owner loses the base Aura benefit and Aura Advantages but retains Aura Disadvantages.
- Implements **Distracting Aura**’s active Skill Check penalty (also reflected in Skills table/roll breakdowns).

## Unique Abilities

- Repairs Unique Ability Advancement controls, especially with multiple Unique Abilities.
  - Rebinds advancement controls to the correct owning Unique Ability and advancement index.
  - Ensures a newly added Advancement has usable catalog choices instead of a blank/nonfunctional name control.
  - Widens the Advancement name selector to approximately 100px.
  - Prevents the Free checkbox or removal actions for one ability’s advancement from acting on another ability’s same-index advancement.
- Displays final Unique Ability KP after applicable reductions.
  - Applies Energy Control/Technique Master when their Active Effects are enabled.
  - Applies active Spirit Control Body, Mind and Spirit level 3 reduction.
  - Applies Space-Time Connection’s Time Freeze reduction where applicable.
  - Shows the resulting `Final KP` and a source-aware hover explanation.
- Adds maintenance KP display for maintainable Unique Abilities.
  - Detects full-cost and half-final-KP maintenance rules from configured ability/advancement text.
  - Applies final cost reductions before calculating maintenance; half costs are rounded down.
  - Includes the relevant half-maintenance advancement handling, such as Illusion’s Expanded Illusion.
- Implements uncomplicated passive Unique Ability effects in actor preparation:
  - Down Burst: Bluff and Concealment +1.
  - Healing Hands: Medicine +1.
  - Illusion: Bluff +1.
  - Metamoran Fusion Dance: Performance +1.
  - Para Para Dance: Performance Skill Check CT reduction.
  - Hakai: Force and Magic modifier increase by Tier.
  - Precognition: Initiative increase by Tier.

## Bases (Bio tab)

- Adds a persistent **Bases** section beneath Bio Notes with a large add button and support for multiple Bases.
- Each Base supports edit and use modes, with stored configuration for:
  - Name.
  - Type: Normal, External Living, or Internal Living.
  - Size: Minor, Moderate, Major, or Massive.
  - Dev Point maximum.
  - Hardness 1–4.
  - Free Size toggle.
- Living Base setup defaults to 3 Dev Points and Free Size when appropriate.
- Calculates and displays a Dev Point ledger in both modes as `Used: X/Y DP`; visibly marks overspending.
  - Size costs: Minor 0, Moderate 2, Major 4, Massive 8 DP (unless Free Size).
  - Hardness costs: 1 = 0, 2 = 1, 3 = 2, 4 = 4 DP.
- Use mode displays Size-derived gameplay reference values:
  - Minor: DR 2(bT), 0 Life, 6×6 squares.
  - Moderate: DR 4(bT), 10(bT) Life, 12×12 squares.
  - Major: DR 8(bT), 20(bT) Life, 24×24 squares.
  - Massive: DR 16(bT), 40(bT) Life, 48×48 squares.
- Edit mode exposes a Rooms & Base Qualities area; Use mode presents only selected qualities and their rule reference information.
- Implements the Base Quality catalog with Dev Point cost, occupancy, prerequisite, description, special/GM-approval labeling, and optional additional-improvement DP where the quality supports it.
  - Normal qualities: Barracks, Recruitment Agency, Security Detail, R&R Space, Training Facilities, Medical Facilities, Culinary Facilities, Laboratory, Armory, Communications, Environmental Positioning, Hangar, Prison, Armament, Self-Defense System, Cloaking, Sub-Base, Multi-Floor Base, Traveling Base, Escape Pods, Global Radar, Weather Control, Deployable Robots, Protected Safe, Structural Reinforcement, Reinforced Entrance, Blutz Wave Generators, Library, Trap Door, and Battle Chamber.
  - Special / GM-approval qualities: Meta Core, Room of Spirit and Time, Magic Teleportation, Planetary Base, Base Empowerment, and Supercomputer.
- Provides targeted scroll-position retention for module-driven Base updates, including the historical near-bottom/bottom refresh case.

## Character-sheet appearance and usability

- Makes the Basic Information **Name** field editable with the exact same borderless, transparent resting state and gold-focus styling as the other Basic Information inputs.
- Adds per-character header appearance controls:
  - File-picker button to select a custom header background image.
  - Reset button to restore the default header image.
  - Persistent BG toggle to enable/disable the character-sheet background.
- Restyles the normal character name for greater size and contrast against the dark header.
- Adds the optional persistent **ALT1** header layout.
  - Hides the ordinary name, level/tier, Life, and Ki header layout while active.
  - Centers a large character portrait and editable yellow `Lv.X` marker.
  - Keeps the Tier indicator visible.
  - Adds mirrored curved Life (red) and Ki (blue) resource arcs, with current/max readouts sourced from the real actor resources.
  - Current Life and Ki values can be edited inline; maximum values remain read-only and current values are constrained to valid bounds.
  - Clicking the ALT1 portrait forwards to the normal portrait click handler, including Shift-click behavior used by Tokenizer.
  - ALT1’s zoom toggle is visible only in ALT1 mode and enables the alternate portrait crop/zoom.
- Adds a persistent vertical **ALT1 zoom slider** directly beneath the `+` toggle while zoom is enabled.
  - Keeps the prior 250% portrait zoom as its default.
  - Dragging upward zooms in; dragging downward zooms out (100%–400%).
  - Zoom changes preview immediately and are saved per character.
  - The crop remains anchored toward the top of the portrait, keeping face-focused images centered on the character rather than the image midpoint.
- Applies broad styling polish for the module’s controls, dialogs, traits, Bases, responsive lists, toggles, input focus, readable selects, and compatible dark-sheet visual language.

## Deletion safety

- Intercepts character-sheet delete/remove actions and requires a Foundry-styled confirmation dialog before deletion.
- The dialog names the affected type and, when available, the item name; it offers a blue Cancel button and red Delete button.
- Covers Traits, Villainous Traits, Weaknesses, Minion Traits, Talents, Signature Techniques, Auras, Transformations, Unique Abilities, Progression entries, Custom Buffs/Debuffs, technique/aura advantages and disadvantages, Unique Ability advancements/restrictions, Equipment and item qualities, Bases, Base Qualities, and Bestial Traits.

## Intentional implementation boundary

The module automates clear numeric/passive effects and sheet behavior. It deliberately does not attempt to adjudicate every target-, battlefield-, narrative-, GM-, or encounter-dependent rule in DBU (for example, most Vehicle/Weapon Shapeshift combat effects, special base effects, or stateful Unique Ability outcomes). Those controls currently serve as configuration and rules-reference tools unless explicitly listed above as mechanically automated.

## Maintenance instruction

For every future module change, update this file in the same change set:

1. Add or amend the relevant feature bullet above.
2. Update the module version at the top if `module.json` changes.
3. Record any newly supported persistence flag in the Scope section.
4. Move a behavior into or out of the Intentional implementation boundary when its automation status changes.
