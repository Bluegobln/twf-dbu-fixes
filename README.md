# TWF DBU Fixes

**TWF DBU Fixes** is a companion module for [Dragon Ball Universe RPG - Old System (DBU-MRR-OLD)](https://github.com/ArdillaTactica/dbu-mrr-old) on Foundry VTT. It is an overlay: it leaves the system's source files untouched while correcting automation gaps, adding missing sheet tools, and improving the character-sheet experience.

This module targets the classic/old DBU ruleset, not newer or work-in-progress DBU rules revisions.

This project was built with AI assistance, guided by human rules research, design decisions, and in-world testing.

## Compatibility

- **Foundry VTT:** v13 (verified through v13.351)
- **Required system:** `DBU-MRR-OLD` exactly version `1.0.3`
- **Module version:** `0.1.85`

The module is deliberately version-pinned to the system it was built and tested against. It should not be assumed compatible with forks or future DBU system releases without testing.

## Installation

Install from Foundry VTT using this **Manifest URL**:

```
https://raw.githubusercontent.com/Bluegobln/twf-dbu-fixes/main/module.json
```

For a manual installation instead:

1. Download or clone this repository.
2. Place the `twf-dbu-fixes` folder in Foundry's `Data/modules/` directory.
3. In the relevant world, enable **TWF DBU Fixes** under **Manage Modules**.
4. Reload the world after enabling or updating it.

> The repository root is the module folder. Do not place it inside another extra folder when installing manually.

## What it improves

<details>
<summary><strong>Signature Techniques and combat rolls</strong></summary>

- Corrects Free TP, Signature TP/KP ordering, KP reductions, minimum costs, and Inefficiency handling.
- Reconciles old-rules Advantage and Disadvantage costs and rank limits, while preserving unlisted native options.
- Adds Magical Flavor profiles, Maximum Charge die-category upgrades, Twin-Linked/Dead-Link roll choices, and readable Energy Charge fields.
- Applies and explains conditional critical-target reductions, weapon-form effects, Magic Blaster, Energy Control, Technique Master, and relevant Buff/Debuff wound modifiers.
- Adds Temporary Technique tracking, cross-sheet Signature Technique copy via drag handle, diagnostic Wound-dice notes, and Harsh Focus roll blocking.
</details>

<details>
<summary><strong>Skills, Craft, and skill chat cards</strong></summary>

- Replaces basic Skill rolls with DBU-styled chat cards, correct Skill critical (`+1d4`) and botch behavior, Natural Result clamping, and critical-target handling.
- Shows Attribute contribution, Traits, Natural, and editable Misc bonuses in the Skills table, with a complete non-zero bonus breakdown on hover.
- Implements Craft specializations (including Custom), separate Craft rows, progression and Downtime selections, and correct Craft roll resolution.
- Supports applicable effects such as Genetic Genius, Red Eye, Genius Designer, Gifted Student, Distracting Aura, and straightforward Unique Ability skill passives.
</details>

<details>
<summary><strong>Racial Traits, Bestial Traits, and Talents</strong></summary>

- Makes trait effects visible and controllable from Active Effects, with source-aware enabled/disabled states.
- Adds Bestial Trait availability by source, source-specific choices, transformation-aware greying/hiding, and reliable expand/collapse behavior.
- Implements or corrects common passive automation including racial Life/Ki modifiers, Perception, Surgency, Rapid Learner, Roomy Biology, and Environmental Adaptability details.
- Adds Talent controls and selections such as Archetype Focus, Energy Control, Genius Designer, and individual Talent collapse.
</details>

<details>
<summary><strong>Transformations, Shapeshift, and Manifested Powers</strong></summary>

- Adds Cybernetic Enhancements to the Transformation Catalog and makes its traits operate as transformation traits rather than ordinary racial traits.
- Adds a configurable Shapeshift transformation reference with exchange, size, vehicle, weapon, quality, BP, and Bestial Trait options.
- Applies active Shapeshift Vehicle speed, Defense, Damage Reduction, vehicle weapon sources, and qualifying active Weapon-form Signature effects.
- Adds Manifested stack control, Transformation ordering, inactive-transformation trait handling, and missing Transformation-related effect display.
</details>

<details>
<summary><strong>Unique Abilities, Auras, Fusion, and Omega</strong></summary>

- Corrects multiple Unique Ability entries, maintenance display/cost calculations, Energy Control and Technique Master reductions, and selected simple passive bonuses.
- Supports Balanced Energy ability choices, repair of multiple Unique Ability/Advancement controls, and per-ability advancement state.
- Implements requested Aura restrictions/effects including Distracting Aura, Burnout, Harsh Focus, Base Aura, Infusion behavior, and corrected listed Aura TP costs.
- Adds Unification support in Fusion and Omega's selected Unify targets/Supernatural Power handling.
</details>

<details>
<summary><strong>Downtime, Bases, and persistent character bookkeeping</strong></summary>

- Makes native Downtime activities and their finalized Period History choices apply persistent, editable benefits.
- Applies Downtime Attribute rewards before the system's derived calculations, so Scholarship/Personality rewards correctly affect Gifted Student and related values.
- Adds the optional Cooking Skill and Cooking & Hunger inventory workflow, including ingredients, recipes, Food Group/Quality effects, meal stacking and eating, race interactions, Leftover Planner, Snack Basic Items, and the Snack Maneuver.
- Adds a Bio-tab Bases section with editable/use modes, types, sizes, Dev Points, hardness, qualities, and rule-aware display.
- Tracks automated Life and Ki modifiers separately from manual baselines to avoid reload-time pool shifts.
- Prevents stale Skill Improvement Technique Point awards when a Progression row changes to a different option.
</details>

<details>
<summary><strong>Sheet usability, presentation, and safety</strong></summary>

- Adds sheet-header image/background controls and the optional ALT1 presentation mode with editable resources and image zoom.
- Improves responsive layout, dropdown legibility, trait/talent collapse state, scroll-position preservation, and active-effect grouping.
- Adds deletion confirmations for character-sheet records such as traits, talents, transformations, techniques, auras, abilities, equipment, progression entries, and bases.
</details>

See [CHANGELOG.md](CHANGELOG.md) for the complete version-by-version technical inventory and implementation boundaries.

## Scope and data handling

The module only runs on DBU character actors. Its persistent data is stored under `flags.twf-dbu-fixes`; it does not modify DBU system files. This makes it safe to disable or remove from a system-installation perspective, but module-owned controls and choices will naturally no longer render if it is disabled.

Most enhancements are implemented as runtime wrappers and sheet overlays. They are intended as a practical compatibility layer and a reference for native upstream implementation, not as a replacement for a maintained DBU system fork.

## Credits and rules

- **Dragon Ball Universe RPG rules and original Foundry system:** the DBU-RPG team and the DBU-MRR-OLD project by MRR / ArdillaTactica.
- **TWF DBU Fixes:** Bluegobln.

The original system is a free fan-made Foundry implementation, published with permission of the game authors. This companion module contains no rulebooks, scanned material, or artwork. Obtain and support the game rules through [dbu-rpg.com](https://dbu-rpg.com/).

## License

The TWF DBU Fixes source code is distributed under the [MIT License](LICENSE). DBU rules, names, and other underlying game content remain the property of their respective authors.
