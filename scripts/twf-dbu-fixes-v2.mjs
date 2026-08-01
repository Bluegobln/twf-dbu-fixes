/**
 * TWF DBU Fixes. Runtime-only improvements for DBU-MRR-OLD.
 * This module deliberately does not modify DBU system files or world data.
 */
const MODULE_ID = "twf-dbu-fixes";
const SYSTEM_ID = "DBU-MRR-OLD";
const MF_PREFIX = "MF ";
const DASH = "\u2013";
const ENERGY_PROFILES = ["Sphere", "Blast", "Beam", "Kiai", "Cutting", "Explosion", "Rapid Fire"];
// DBU's Extra Dice category progression. Keep this shared representation so
// an effect that improves a die category never incorrectly jumps from d10 to
// an invalid d12. The requested practical ceiling is 3d10.
const DICE_CATEGORY_STEPS = Object.freeze(["d4", "d6", "d8", "d10", "d10+d4", "d10+d6", "d10+d8", "2d10", "2d10+d4", "2d10+d6", "2d10+d8", "3d10"]);
// Listed Profile KP costs, before a Profile's Signature-Technique-only
// reduction. The base system stores three of these already discounted, which
// is unsuitable for applying the universal minimum-KP rule correctly.
const SIGNATURE_PROFILE_KP_RULES = Object.freeze({
  "Simple": { baseKP: 0 }, "Blitz": { baseKP: 6, signatureReduction: 3 }, "Combination": { baseKP: 4 }, "Crushing": { baseKP: 6 }, "Launching": { baseKP: 4, signatureReduction: 2 }, "Powered": { baseKP: 8 }, "Soaring": { baseKP: 8 }, "Sweeping": { baseKP: 4 },
  "Sphere": { baseKP: 2, noMinimum: true }, "Beam": { baseKP: 10 }, "Blast": { baseKP: 5 }, "Cutting": { baseKP: 6 }, "Explosion": { baseKP: 8, signatureReduction: 3 }, "Kiai": { baseKP: 5 }, "Rapid Fire": { baseKP: 5 },
  "Spell": { baseKP: 2, noMinimum: true }, "Elemental (Dark)": { baseKP: 6 }, "Elemental (Earth)": { baseKP: 5 }, "Elemental (Fire)": { baseKP: 8 }, "Elemental (Ice)": { baseKP: 8 }, "Elemental (Light)": { baseKP: 6 }, "Elemental (Lightning)": { baseKP: 8 }, "Elemental (Water)": { baseKP: 8 }, "Elemental (Wind)": { baseKP: 5 }, "Mega Flare": { baseKP: 10 }
});
// Authoritative Signature Technique Advantage / Disadvantage TP costs from
// the DBU rules. Values are individual-rank costs, not cumulative totals.
// Entries absent here deliberately remain available from the base system.
const OFFICIAL_TECHNIQUE_TP = Object.freeze({
  advantages: Object.freeze({
    "Accurate":[3,5,7], "Aura Gathering":[8], "Ascended Signature":[8], "Back Flip":[2], "Charging Assault":[10], "Condition":[14], "Counter":[5], "Delayed":[8], "Efficiency":[8,7], "Exploiting Technique":[7], "Express Ticket":[6], "Fake Out":[10], "High-Speed Dash":[3], "Hit and Run":[8], "Homing":[6,8,10], "Knockback":[6], "Long Shot":[3,4], "Low Stakes Attack":[5], "Penetration":[12,6,6], "Personal Bomb":[12], "Pinpoint Precision":[4], "Powerbomb":[11,4], "Power Shot":[4,6,8], "Rebound":[2], "Sustained":[6,6,6,6,6], "Staggering Attack":[6], "Transformation Flare":[4], "Trick Attack":[4], "Twin-Linked":[10], "Weapon Assisted":[4],
    "Alotta Lotta Attacks":[3,5,7], "Big Bang":[3,2], "Broad Beam":[2], "Brutal Blitz":[7], "Concentrated Strike":[8], "Controlled Blast":[5], "Deadly Drop":[8], "Explosion Sorcery":[12], "Forceful Launch":[4,6,8], "Hurricane Assault":[6], "Intense Blast":[6,14], "Ki Extension":[4], "Magical Flavor":[2], "Overwhelming Terror":[12], "Peppering Blows":[8], "Precise Strike":[4], "Shattering Blow":[4,6,6,8], "Splitting":[6], "Sudden Blast":[6], "Terrain Destruction":[3,5,7], "Throwing Technique":[5], "Two-Step Strike":[8], "Weather Calling":[8,8], "Widespread Magic":[6],
    "All Consuming":[2], "Aura Surge":[10], "Chain Attack":[11], "Final Chance":[4], "Giant Sphere":[10], "Karmic":[12], "Katchin Throw":[4], "Last Legs":[6], "Magic Barrage":[11], "Maximum Charge":[6], "Perfect Strike":[8], "Power Burst":[4,3,2], "Super Advantage":[11], "Transformation Boost":[12]
  }),
  disadvantages: Object.freeze({
    "All or Nothing":[-5], "Backlash":[-2,-3,-4,-4,-4], "Blind Karma":[-8], "Climax Attack":[-2,-3,-4], "Dead-Link":[-6], "Drop Down":[-2], "Exhaustive":[-6,-10], "Grappling":[-5], "Inaccurate":[-4,-5,-6], "Inefficiency":[-6,-7], "Lead Up":[-6], "Low Penetration":[-2,-3,-4], "Mandatory Charge":[-4,-8,-10], "Recoil":[-2], "Restricted – Aura":[-4], "Restricted – Environment":[-6], "Restricted – State":[-4], "Restricted – Transformation":[-2,-4], "Restricted – Untransformed":[-6], "Restricted – Weapon":[-2,-4], "Restricted – Weather":[-4], "Required Counter":[-5], "Short Delay":[-4], "Skyward Strike":[-8], "Special Set Up":[-4], "Stat Drain":[-5,-5,-5], "Time-Skipped":[-3], "Trick Technique":[-8], "United Attack":[-10], "Weapon Requirement":[-3],
    "Concentration":[-4], "Hostile Chase":[-7], "Self-Explosion":[-6], "Shoot and Pray":[-3,-4], "Short Range":[-2,-2,-2], "Volatile Explosion":[-8]
  })
});
const OFFICIAL_TECHNIQUE_REQUIREMENTS = Object.freeze({
  "All Consuming":"Sphere AoE, Ultimate Signature Technique, 3 ranks of Terrain Destruction",
  "Katchin Throw":"Elemental (Earth) Profile, Ultimate Signature Technique",
  "Magic Barrage":"Ultimate Signature Technique, Magic Foundation, no AoE"
});
const GENETIC_SPLICING_ID = "535d352a96774d48";
const GENETIC_FOCUS_ID = "039f2f30cf4752df";
const RAPID_LEARNER_ID = "52f48b6365dbe026";
const SUPERNATURAL_POWERS_ID = "f4c712e6b1200dcb";
const UNIFICATION_TYPE = "unification";
const ATTRIBUTE_KEYS = ["ag", "fo", "te", "sc", "in", "ma", "pe"];
const ATTRIBUTE_LABELS = { ag: "Agility", fo: "Force", te: "Tenacity", sc: "Scholarship", in: "Insight", ma: "Magic", pe: "Personality" };
const RACIAL_LIFE_MODIFIERS = { saiyan:3, earthling:4, namekian:5, android:4, bioAndroid:3, majin:3, arcosian:3, shinjin:4, cerealian:3, neoTuffle:4, nekoMajin:4, shadowDragon:7, undead:1, customSpecies:3 };
const SUPERNATURAL_POWERS = {
  sinister: { name: "Sinister Dragon", short: "Passive: Wound Natural Result +1; Wound Rolls against you have Natural Result -1.", choice: "Triggered/Power, 1/Round: Increase your Wound Rolls by 1(T) until end of turn." },
  hazy: { name: "Hazy Dragon", short: "2/Encounter: Create your selected Battle Weather and Weather Effect.", choice: "Passive: In your chosen Battle Weather, Wound Rolls +1(T)." },
  elemental: { name: "Elemental Dragon", short: "Use the chosen Elemental Profile without its Magic Score requirement; it may use Force for its listed calculations.", choice: "Passive: Selected Profile Strike +1(T), Wound +2(T)." },
  noble: { name: "Noble Dragon", short: "1/Round: Spend 1 Action for the listed Morale Clash and Compelled result.", choice: "Passive: While Compelled, Soak and Wound Rolls +1(T)." },
  regenerative: { name: "Regenerative Dragon", short: "Triggered: Create Dragon Slimes when you gain 2+ Negative Energy at once.", choice: "Triggered/Defeat: Resolve Dragon Slime defeat healing and a Healing Surge." },
  ominous: { name: "Ominous Dragon", short: "Passive: Against Shaken characters, Strike +1(T) and Wound +2(T).", choice: "Passive: If Personality is your highest Attribute, Combat Rolls +1(bT)." },
  natural: { name: "Natural Dragon", short: "1/Round: Transform into a Lookalike Dragon Ball.", choice: "Passive: Access Absorption while a Lookalike Dragon Ball, with its listed dominant Absorption benefit." }
};

const RACIAL_BESTIAL_SOURCES = {
  "979b43c2cb80c474": { name: "Part Beast", limit: 2 },
  "816970706bde0a30": { name: "Feline Build", limit: 2, allowed: ["bestial_build", "bestial_movement", "bestial_claws", "bestial_fangs"], forcedOptions: { bestial_movement: "feral_agility" } },
  "7905e38dd077bed8": { name: "Dragonic Physique", limit: 1 },
  "cs0000000000001d": { name: "Monstrous", limit: 1, optionLevel: "3", optionValue: "Bestial Trait", repeatable: true },
  "136ffa01ae1c06a2": { name: "Wonders of Technology — Zombie", limit: 3, optionLevel: "1", optionValue: "Zombie" }
};

const CYBERNETIC_TRAITS = [
  { id: "cloaking-system", name: "Cloaking System", attributes: ["ag"], description: "You have the ability to make yourself invisible to the naked eye.", effects: [["Passive", "Increase the Dice Score of your Stealth Skill Checks by 1."], ["Passive", "You gain the Camouflage Bestial Trait."]] },
  { id: "rocket-sleeves", name: "Rocket Sleeves", attributes: ["ag"], description: "You have the ability to move faster and farther while expending less energy.", effects: [["Passive", "You do not pay any Ki Points when you exceed your Normal Speed through the Movement Maneuver."], ["Triggered, 1/Round", "If you use the Movement Maneuver to move a number of Squares up to your Boosted Speed, increase your Wound Rolls by 3(T) until the end of your turn."]] },
  { id: "emergency-energy-supplies", name: "Emergency Energy Supplies", attributes: ["fo"], description: "Your battery backup makes it easier for you to recover your stamina and stay in the fight.", effects: [["Passive", "Increase Life and Ki Points regained through a Surge by 3(bT)."], ["1/Encounter", "Spend an Action to use a Power Surge."]] },
  { id: "signature-amplifier", name: "Signature Amplifier", attributes: ["fo"], description: "Your attacks are imbued with extra force thanks to your machine upgrades.", effects: [["Passive", "All of your Ultimate Signature Techniques of the Physical or Energy Attack Type gain a rank of Power Shot."], ["Triggered, 1/Round", "If you use the Signature Technique Maneuver to use a Signature Technique of the Physical or Energy Attack Type, you may spend up to 3(T) Ki Points to increase the Wound Roll by twice the amount of Ki Points you spent."]] },
  { id: "synthetic-muscle", name: "Synthetic Muscle", attributes: ["fo"], description: "Replacing your organic muscles with artificial ones, you have enhanced your strength significantly.", effects: [["Passive", "Increase your Soak Value and Wound Rolls of your Physical/Energy Attacks by 1(T) and 1d4(T) respectively."], ["Passive", "You cannot possess any number of Super Stacks."]] },
  { id: "armor-plating", name: "Armor Plating", attributes: ["te"], description: "Your skin has been reinforced against damage, allowing you to withstand stronger hits.", effects: [["Passive", "Gain 2(bT) Damage Reduction against Attacking Maneuvers that deal Standard Damage."], ["Triggered, 3/Encounter", "If you are hit by an Attacking Maneuver, reduce the Damage Category of that Attacking Maneuver by 1."]] },
  { id: "life-support", name: "Life Support", attributes: ["te"], description: "Your body is kept alive by machinery, rendering you far more durable than before.", effects: [["Passive", "You become Unnatural."], ["Passive", "Increase your Damage Reduction by Z(bT) and increase your Racial Life Modifier by Z (this effect applies retroactively)."]] },
  { id: "nanomachine-repair", name: "Nanomachine Repair", attributes: ["te"], description: "With nanites in your bloodstream constantly working to heal your wounds, you regenerate at an astonishing rate.", effects: [["Triggered/Start of Combat Round", "Regain 2(bT) Life Points. Increase this amount by 1(bT) for every Health Threshold you are below. This effect may occur even if you are Defeated."], ["Triggered/Defeated", "Reduce your Ki Points by 1/2. When the Initiative Order comes to your next turn, regain Life Points equal to the Ki Points lost and stop being Defeated (if you are still Defeated)."]] },
  { id: "integrated-weapon", name: "Integrated Weapon", attributes: ["in"], description: "A powerful weapon has been included in your cybernetic augmentations.", effects: [["Passive", "When you gain this Trait, create a Weapon with 3 Qualities and Integrate it."], ["Passive", "Increase the Wound Rolls of any Attacking Maneuvers made with an Integrated Weapon by Z(T)."]] },
  { id: "robotic-limb", name: "Robotic Limb", attributes: ["in"], description: "An extra limb has been added to your body beyond that of your original anatomy, and you have the ability to use it in battle.", effects: [["Passive", "Increase your Strike Rolls when using the Parry effect of the Defend Maneuver by 1(T)."], ["Passive", "Gain access to the Tail Attack Maneuver."]] },
  { id: "onboard-computer", name: "Onboard Computer", attributes: ["in"], description: "You have the ability to track targets with the computer built into your augments.", effects: [["Passive", "Integrate a Scouter with a Craft DC of Master."], ["Triggered/Start of Combat Round", "Target an Opponent. Increase either your Strike or Dodge Rolls against them by 2(T) for the duration of this Combat Round."]] },
  { id: "mental-supercomputer", name: "Mental Supercomputer", attributes: ["sc", "pe"], description: "Your inbuilt hardware is capable of running calculations at speeds well above and beyond your natural capabilities.", effects: [["Triggered, 1/Round", "When you use the Analysis or Hype Maneuver, increase the Strike and Wound Rolls of your next Attacking Maneuver by 1(T) and 2(T) respectively."], ["Triggered, 1/Round", "When you use the Command Maneuver, each targeted Minion has their Combat Rolls increased by 1(T) for the duration of their turn."]] }
];

const CYBERNETIC_CATALOG_ENTRY = {
  id: "cybernetic_enhancement", name: "Cybernetic Enhancement", category: "manifested_power", racialRequirement: "Any", tierRequirement: "1+", stressTest: 0, maxStacks: 3,
  attrBonuses: { ag: DASH, fo: "+1", te: "+1", sc: DASH, in: DASH, ma: DASH, pe: DASH }, aspects: [],
  traitGroups: [{ name: "Scientific Upgrade", effects: [{ level: 1, activationType: "passive", keyword: "Passive", usageLimit: null, maxUses: null, text: "Select and gain 3 Cybernetic Traits of your choice. For every stack of Cybernetic Enhancement gained after the first, select and gain an additional 2 Cybernetic Traits. Increase this Transformation's Attribute Modifier Bonuses by 1 for each listed Attribute among your selected Cybernetic Traits." }] }]
};
const SHAPESHIFT_CATALOG_ENTRY = {
  id: "twf_shapeshift", name: "Shapeshift", category: "manifested_power", racialRequirement: "Any", tierRequirement: "1+", stressTest: 0,
  attrBonuses: { ag: DASH, fo: DASH, te: DASH, sc: DASH, in: DASH, ma: DASH, pe: DASH }, aspects: [],
  traitGroups: [{ name: "Shapeshift Configuration", effects: [{ level: 1, activationType: "passive", keyword: "Reference", usageLimit: null, maxUses: null, text: "Use Traits to configure Shapeshift's passive disguise, exchanged racial traits, size change, vehicle, or weapon reference." }] }]
};

const n = value => Number.isFinite(Number(value)) ? Number(value) : 0;
function techniqueTPForRanks(name, ranks, group) {
  const catalogKey = group === "advantages" ? "techniqueAdvantagesData" : "techniqueDisadvantagesData";
  const costs = OFFICIAL_TECHNIQUE_TP[group]?.[name] ?? CONFIG.DBU?.[catalogKey]?.[name]?.tpPerRank;
  if (costs == null) return 0;
  const perRank = Array.isArray(costs) ? costs : [costs];
  const count = Math.max(1, n(ranks) || 1);
  let total = 0;
  for (let index = 0; index < count; index++) total += n(perRank[Math.min(index, perRank.length - 1)]);
  return total;
}
function correctedTechniqueTP(entry, group) { return techniqueTPForRanks(entry?.name, entry?.ranks, group); }
function officialDisadvantageTP(technique) { return (technique?.disadvantages ?? []).reduce((total, disadvantage) => total + Math.abs(correctedTechniqueTP(disadvantage, "disadvantages")), 0); }
function applyTechniqueTPOverrides() {
  for (const group of ["advantages", "disadvantages"]) {
    const catalogKey = group === "advantages" ? "techniqueAdvantagesData" : "techniqueDisadvantagesData";
    const catalog = CONFIG.DBU?.[catalogKey];
    if (!catalog) continue;
    for (const [name, costs] of Object.entries(OFFICIAL_TECHNIQUE_TP[group])) {
      catalog[name] = {
        ...(catalog[name] ?? { hasNotes: false, requirement: OFFICIAL_TECHNIQUE_REQUIREMENTS[name] ?? "", effect: "" }),
        tpPerRank: costs.length === 1 ? costs[0] : [...costs], maxRanks: costs.length
      };
    }
  }
}
const isCharacter = actor => game.system?.id === SYSTEM_ID && actor?.type === "character";
const hasMF = tech => tech?.foundation === "Magic" && (tech.advantages ?? []).some(adv => adv?.name === "Magical Flavor");
const hasMaximumCharge = tech => String(tech?.type ?? "").toLowerCase() === "ultimate" && (tech?.advantages ?? []).some(adv => String(adv?.name ?? "").trim().toLowerCase() === "maximum charge");
const nativeProfile = tech => String(tech?.profile ?? "").replace(new RegExp(`^${MF_PREFIX}`), "");
function diceCategoryExpression(count, category) {
  const multiplier = Math.max(0, n(count));
  if (!multiplier) return "";
  // A category is made of one or more die components. Upgrade each of the
  // charge dice individually, e.g. 2 charges at d10+d4 becomes 2d10+2d4.
  return category.split("+").map(component => {
    const match = component.match(/^(\d*)d(\d+)$/i); if (!match) return component;
    return `${multiplier * (n(match[1]) || 1)}d${match[2]}`;
  }).join("+");
}
function energyChargeExtraDice(charges, tier, categorySteps = 0) {
  const index = Math.min(DICE_CATEGORY_STEPS.length - 1, Math.max(0, DICE_CATEGORY_STEPS.indexOf("d8") + n(categorySteps)));
  const expression = diceCategoryExpression(Math.max(0, n(charges)) * Math.max(1, n(tier)), DICE_CATEGORY_STEPS[index]);
  return expression ? `+${expression}` : "";
}
function applyMaximumChargeWoundResult(result, tech, tier) {
  const charges = n(tech?.baseEnergyCharges) + n(tech?.extraEnergyCharges);
  if (!result?.formula || !charges || !hasMaximumCharge(tech)) return result;
  const regular = energyChargeExtraDice(charges, tier, 0), upgraded = energyChargeExtraDice(charges, tier, 1);
  return { ...result, formula: String(result.formula).replace(regular, upgraded) };
}
function signatureTPBeforeFree(tech) {
  let total = 8 + (tech?.type === "ultimate" ? 4 : 0);
  for (const advantage of tech?.advantages ?? []) total += correctedTechniqueTP(advantage, "advantages");
  for (const disadvantage of tech?.disadvantages ?? []) total += correctedTechniqueTP(disadvantage, "disadvantages");
  // Free TP reduces what is paid from the TP pool, never the Technique's
  // actual value for its KP calculation. A Signature's non-free TP value has
  // the normal 8 TP minimum.
  return Math.max(8, total);
}
function signatureExplicitKPIncrease(tech) {
  return (tech?.disadvantages ?? []).reduce((total, disadvantage) => {
    if (String(disadvantage?.name ?? "").trim().toLowerCase() !== "inefficiency") return total;
    // Inefficiency's TP reduction is separate from its +4(T) KP increase per
    // rank. Two ranks therefore add +8(T) KP in total, not +8(T) each.
    return total + (4 * Math.max(1, n(disadvantage?.ranks)));
  }, 0);
}
function signatureKPBreakdown(tech, profileCosts, energyControlReduction = 0) {
  const profile = nativeProfile(tech), rule = SIGNATURE_PROFILE_KP_RULES[profile] ?? {};
  const profileBaseKP = rule.baseKP ?? n(profileCosts?.[profile]);
  const actualTP = signatureTPBeforeFree(tech);
  const kpCost = profileBaseKP + Math.floor(actualTP / 5);
  const profileReduction = n(rule.signatureReduction);
  // A Disadvantage's listed negative TP changes actualTP above. It is not an
  // additional KP reduction unless its own rules explicitly say so.
  const disadvantageReduction = 0;
  // Energy Control is written as -2(T). finalKP is the coefficient that the
  // sheet later multiplies by Tier, so it subtracts 2 here, not 2 × Tier.
  const energyControlKPReduction = n(energyControlReduction);
  const kpReduction = profileReduction + disadvantageReduction + energyControlKPReduction;
  const kpIncrease = signatureExplicitKPIncrease(tech);
  const minimumKP = rule.noMinimum ? 0 : Math.ceil(profileBaseKP / 2);
  return { profile, profileBaseKP, actualTP, kpCost, profileReduction, disadvantageReduction, energyControlReduction: energyControlKPReduction, kpReduction, kpIncrease, minimumKP, finalKP: Math.max(minimumKP, kpCost + kpIncrease - kpReduction) };
}
const element = html => html instanceof HTMLElement ? html : html?.[0];
const escapeHTML = value => foundry.utils.escapeHTML(String(value ?? ""));

function wrap(prototype, method, callback) {
  const original = prototype?.[method];
  if (typeof original !== "function" || original[`_${MODULE_ID}`]) return;
  const replacement = function twfDBUWrapper(...args) { return callback.call(this, original.bind(this), ...args); };
  replacement[`_${MODULE_ID}`] = true;
  prototype[method] = replacement;
}

function addMagicalFlavor() {
  const advantages = CONFIG.DBU?.techniqueAdvantagesData;
  if (advantages && !advantages["Magical Flavor"]) advantages["Magical Flavor"] = { tpPerRank: OFFICIAL_TECHNIQUE_TP.advantages["Magical Flavor"][0], maxRanks: 1, hasNotes: false, requirement: "Magic Foundation, Spell Profile", effect: "Select an Energy Profile. This technique gains that profile's effects and uses its base Ki Point Cost and minimum Ki Cost." };
}

function addCyberneticEnhancement() {
  const catalog = CONFIG.DBU?.transformationsCatalog;
  if (catalog && !catalog[CYBERNETIC_CATALOG_ENTRY.id]) catalog[CYBERNETIC_CATALOG_ENTRY.id] = foundry.utils.deepClone(CYBERNETIC_CATALOG_ENTRY);
  if (catalog && !catalog[SHAPESHIFT_CATALOG_ENTRY.id]) catalog[SHAPESHIFT_CATALOG_ENTRY.id] = foundry.utils.deepClone(SHAPESHIFT_CATALOG_ENTRY);
}

function addAuraFixes() {
  const advantages = CONFIG.DBU?.auraAdvantagesData;
  if (!advantages) return;
  // These arrays are per-rank costs; the DBU sheet totals the selected ranks.
  advantages["Flashy Aura"] = { ...(advantages["Flashy Aura"] ?? {}), tpPerRank: [4, 5, 6], maxRanks: 3 };
  advantages["Range Extension"] = { ...(advantages["Range Extension"] ?? {}), tpPerRank: [2, 3, 4], maxRanks: 3 };
  advantages["Burst Aura"] = { ...(advantages["Burst Aura"] ?? {}), tpPerRank: [7, 8, 9], maxRanks: 3 };
}

// ----- Unification / Omega -------------------------------------------------
// Unification uses the native Fusion actor links so the player can see its
// Secondary Characters in the familiar Fusion tab. Only the allocation details
// live in a module flag; the DBU 1.0.3 schema has no Unification-specific fields.
function unificationState(actor) {
  const raw = actor.getFlag(MODULE_ID, "unification");
  return { allocations: {}, ...(raw && typeof raw === "object" ? raw : {}) };
}

function unificationSecondaryActors(actor) {
  const fusion = actor.system?.fusion ?? {};
  if (!fusion.isFusion || fusion.type !== UNIFICATION_TYPE) return [];
  return [...new Set(fusion.fusedCharacterIds ?? [])]
    .map(id => game.actors?.get(id)).filter(target => target?.type === "character" && target.id !== actor.id);
}

function unificationAllocation(state, target) {
  const maximum = Math.max(2, 2 * Math.max(1, n(target.system?.baseTier) || 1));
  const source = state.allocations?.[target.id] ?? {};
  const allocation = Object.fromEntries(ATTRIBUTE_KEYS.map(key => [key, Math.max(0, Math.min(maximum, n(source[key])))]));
  let remaining = maximum;
  for (const key of ATTRIBUTE_KEYS) { allocation[key] = Math.min(allocation[key], remaining); remaining -= allocation[key]; }
  return { allocation, maximum, used: maximum - remaining };
}

function unificationCapacityStep(system) {
  const level = Math.max(1, n(system.level) || 1);
  const powerMultiplier = 1 + (.25 * n(system.tracking?.powerStacks));
  const fatigue = (system.conditions ?? []).find(condition => condition.id === "fatigued")?.stacks ?? 0;
  const withFatigue = raw => { let value = Math.floor(raw * powerMultiplier); for (let i = 0; i < n(fatigue); i++) value = Math.floor(value / 2); return value; };
  let current = withFatigue(20 + ((level - 1) * 4));
  let next = withFatigue(20 + (level * 4));
  if (system.transformationRules?.kiMultiplierActive) { current = Math.floor(current * 1.5); next = Math.floor(next * 1.5); }
  return Math.max(0, next - current);
}

function unificationBonuses(actor, system) {
  const targets = unificationSecondaryActors(actor);
  if (!targets.length) return { targets, allocation: {}, life: 0, ki: 0, capacity: 0, stress: 0 };
  const state = unificationState(actor), allocation = Object.fromEntries(targets.map(target => [target.id, unificationAllocation(state, target)]));
  const rlm = RACIAL_LIFE_MODIFIERS[system.race] ?? 3;
  // Resolve each Secondary Character in order. This mirrors repeated uses of
  // Unify: a Tenacity point allocated from an earlier Unification is present
  // when calculating the later "as if you gained a Power Level" Life increase.
  let tenacity = n(system.attributes?.te?.score), life = 0;
  for (const target of targets) { tenacity += allocation[target.id].allocation.te; life += 12 + rlm + (2 * tenacity); }
  return { targets, allocation, life, ki: targets.length * 12, capacity: targets.length * unificationCapacityStep(system), stress: targets.length };
}

function supernaturalOption(target) {
  const options = target?.system?.racialOptionSelections ?? {};
  const raw = options[SUPERNATURAL_POWERS_ID]?.["1"] ?? options[SUPERNATURAL_POWERS_ID]?.[1] ?? target?.system?.supernaturalPowersOption ?? "";
  const value = typeof raw === "object" ? (raw.option ?? raw.selected ?? raw.value ?? "") : raw;
  const normalized = String(value ?? "").toLowerCase();
  return Object.keys(SUPERNATURAL_POWERS).find(key => normalized.includes(key)) ?? "";
}

function supernaturalResolution(target) {
  if (!(target?.system?.racialTraits ?? []).includes(SUPERNATURAL_POWERS_ID)) {
    return { target, error: "The chosen Unify target does not have a Supernatural Power selected. This is because it does not have the Supernatural Power trait." };
  }
  const key = supernaturalOption(target);
  if (!key) return { target, error: "The chosen Unify target does not have a Supernatural Power selected." };
  return { target, key, data: SUPERNATURAL_POWERS[key] };
}

function omegaPowerSelections(actor, system = actor.system) {
  const selected = [], possessed = new Set();
  if ((system.racialTraits ?? []).includes(SUPERNATURAL_POWERS_ID)) {
    const own = supernaturalOption(actor); if (own) possessed.add(own);
  }
  for (const [index, transformation] of (system.transformations ?? []).entries()) {
    if (transformation?.catalogKey !== "omega") continue;
    const options = system.transformationOptionSelections?.[index]?.omega ?? {};
    const ids = Array.isArray(options.starActorIds) ? options.starActorIds : [];
    const active = !!transformation.active && transformationEffectEnabled(system, index, "Power Absorption", 2);
    for (const targetId of ids.slice(0, manifestedStacks(transformation))) {
      const resolved = supernaturalResolution(game.actors?.get(targetId));
      const duplicate = !!resolved.key && possessed.has(resolved.key);
      selected.push({ ...resolved, targetId, index, transformation, active, duplicate });
      if (active && resolved.key && !duplicate) possessed.add(resolved.key);
    }
  }
  return selected;
}

function applyOmegaSupernaturalBonuses(actor, system) {
  const selected = omegaPowerSelections(actor, system);
  let duplicateLife = 0;
  for (const selection of selected) {
    if (!selection.active || !selection.key) continue;
    if (selection.duplicate) { duplicateLife += Math.max(1, n(system.level) || 1); continue; }
    if (selection.key === "sinister") {
      system.aptitudes.woundNaturalResultBonus = n(system.aptitudes?.woundNaturalResultBonus) + 1;
      system.aptitudes.woundDefendNaturalResultPenalty = n(system.aptitudes?.woundDefendNaturalResultPenalty) + 1;
    }
    if (selection.key === "ominous") {
      const personality = n(system.attributes?.pe?.score);
      const highestOther = Math.max(...ATTRIBUTE_KEYS.filter(key => key !== "pe").map(key => n(system.attributes?.[key]?.score)));
      if (personality > highestOther) {
        const bonus = Math.max(1, n(system.baseTier) || 1);
        system.aptitudes.strikeBuffTotal = n(system.aptitudes?.strikeBuffTotal) + bonus;
        system.aptitudes.dodgeBuffTotal = n(system.aptitudes?.dodgeBuffTotal) + bonus;
        system.aptitudes.woundBuffTotal = n(system.aptitudes?.woundBuffTotal) + bonus;
      }
    }
  }
  if (duplicateLife) system.lifePoints.max = n(system.lifePoints?.max) + duplicateLife;
  system.omegaSupernaturalPowers = { selections: selected, duplicateLife };
}

function unificationPanelHTML(actor) {
  const state = unificationState(actor), targets = unificationSecondaryActors(actor), bonuses = unificationBonuses(actor, actor.system);
  const cards = targets.map(target => {
    const detail = bonuses.allocation[target.id];
    const inputs = ATTRIBUTE_KEYS.map(key => `<label><span>${key.toUpperCase()}</span><input type="number" min="0" max="${detail.maximum}" value="${detail.allocation[key]}" data-twf-unification-actor="${escapeHTML(target.id)}" data-twf-unification-attr="${key}"></label>`).join("");
    return `<article class="twf-dbu-unification-card" data-twf-unification-card="${escapeHTML(target.id)}"><header><img src="${escapeHTML(target.img ?? "icons/svg/mystery-man.svg")}" alt=""><strong>${escapeHTML(target.name)}</strong><span>Lv.${n(target.system?.level) || 1} · Base Tier ${Math.max(1, n(target.system?.baseTier) || 1)}</span><button type="button" class="twf-dbu-unification-unlink" data-twf-unification-actor="${escapeHTML(target.id)}" title="Unlink Secondary Character">×</button></header><div class="twf-dbu-unification-allocation"><div><b>Attribute Points</b><small>${detail.used}/${detail.maximum} allocated · 2(bT) from this Secondary Character</small></div><div class="twf-dbu-unification-attrs">${inputs}</div></div></article>`;
  }).join("") || '<p class="empty-message">No Secondary Characters linked. Link any character actor, then let the GM and players verify Unify eligibility.</p>';
  return `<section class="fusion-onesided-panel twf-dbu-unification-panel"><div class="section-header"><i class="fas fa-dragon"></i> Unification <span class="twf-dbu-unification-count">${targets.length} Secondary ${targets.length === 1 ? "Character" : "Characters"}</span></div><div class="fusion-onesided-body"><div class="twf-dbu-unification-rules"><strong>Unify Maneuver</strong><span>3 Actions · no KP cost. The Secondary Character becomes part of the Primary Character. The GM and players confirm racial, Dragon Ball, Reclusive Form, and level requirements.</span></div><div class="twf-dbu-unification-benefits"><span><b>Per Secondary:</b> +2(bT) Attribute Points (using that character’s base Tier), Max LP as one Power Level, Max KP as one Power Level, Capacity Rate as one Power Level, and +1 Stress Test Dice Score.</span><span><b>Current applied:</b> +${bonuses.life} Max LP · +${bonuses.ki} Max KP · +${bonuses.capacity} Capacity · +${bonuses.stress} Stress Test</span></div><div class="fusion-linked-header"><span><i class="fas fa-user-shield"></i> Unified Secondary Characters</span><button type="button" class="action-btn twf-dbu-unification-link"><i class="fas fa-plus"></i> Link Actor</button></div><div class="twf-dbu-unification-list">${cards}</div></div></section>`;
}

function attachUnificationFusion(root, actor) {
  const typeSelect = root.querySelector('select[name="system.fusion.type"]');
  if (typeSelect && !typeSelect.querySelector(`option[value="${UNIFICATION_TYPE}"]`)) typeSelect.insertAdjacentHTML("beforeend", `<option value="${UNIFICATION_TYPE}">Unification</option>`);
  if (typeSelect && actor.system.fusion?.type === UNIFICATION_TYPE) typeSelect.value = UNIFICATION_TYPE;
  if (actor.system.fusion?.type !== UNIFICATION_TYPE || root.querySelector(".twf-dbu-unification-panel")) return;
  root.querySelector(".fusion-linked-section")?.classList.add("twf-dbu-native-unification-links");
  const anchor = root.querySelector(".fusion-setup-panel") ?? root.querySelector(".fusion-container");
  anchor?.insertAdjacentHTML("afterend", unificationPanelHTML(actor));
  if (!actor.isOwner) return;
  const updateState = async change => { const next = foundry.utils.deepClone(unificationState(actor)); change(next); await actor.setFlag(MODULE_ID, "unification", next); };
  root.querySelector(".twf-dbu-unification-link")?.addEventListener("click", () => {
    const used = new Set(unificationSecondaryActors(actor).map(target => target.id));
    const options = game.actors.filter(target => target.type === "character" && target.id !== actor.id && !used.has(target.id)).map(target => `<option value="${escapeHTML(target.id)}">${escapeHTML(target.name)} (Lv${n(target.system?.level) || 1} ${escapeHTML(target.system?.race ?? "")})</option>`).join("");
    if (!options) return ui.notifications.warn("No available character actors to link.");
    new Dialog({ title:"Link Unification Secondary Character", content:`<div class="twf-dbu-unification-dialog"><p>Link any character actor. Eligibility for Unify remains a GM/player rules check.</p><label>Character <select name="actorId">${options}</select></label></div>`, buttons:{ cancel:{label:"Cancel"}, link:{label:"Link", callback:async html => { const id = html.find('[name="actorId"]').val(); if (!id) return; const ids = [...new Set([...(actor.system.fusion?.fusedCharacterIds ?? []), id])]; await actor.update({ "system.fusion.fusedCharacterIds": ids }); } }, }, default:"link", classes:["dbu-old", "twf-dbu-unification-dialog"] }).render(true);
  });
  root.querySelectorAll(".twf-dbu-unification-unlink").forEach(button => button.addEventListener("click", async event => { const id = event.currentTarget.dataset.twfUnificationActor; await actor.update({ "system.fusion.fusedCharacterIds": (actor.system.fusion?.fusedCharacterIds ?? []).filter(value => value !== id) }); await updateState(state => { delete state.allocations?.[id]; }); }));
  root.querySelectorAll("[data-twf-unification-attr]").forEach(input => input.addEventListener("change", async event => {
    const target = game.actors?.get(event.currentTarget.dataset.twfUnificationActor); if (!target) return;
    await updateState(state => { state.allocations ??= {}; const current = unificationAllocation(state, target).allocation; current[event.currentTarget.dataset.twfUnificationAttr] = Math.max(0, n(event.currentTarget.value)); state.allocations[target.id] = unificationAllocation({ allocations: { [target.id]: current } }, target).allocation; });
  }));
}

function omegaDialogHTML(actor, transIndex) {
  const transformation = actor.system.transformations?.[transIndex], maximum = manifestedStacks(transformation), selected = actor.system.transformationOptionSelections?.[transIndex]?.omega?.starActorIds ?? [], targets = unificationSecondaryActors(actor);
  const chosen = new Set(selected);
  const rows = Array.from({ length: maximum }, (_, slot) => {
    const current = selected[slot] ?? "";
    const options = [`<option value="">Choose a Unification Secondary Character…</option>`, ...targets.map(target => `<option value="${escapeHTML(target.id)}" ${target.id === current ? "selected" : ""} ${target.id !== current && chosen.has(target.id) ? "disabled" : ""}>${escapeHTML(target.name)} (Lv${n(target.system?.level) || 1})</option>`)].join("");
    const resolution = current ? supernaturalResolution(game.actors?.get(current)) : null;
    const detail = !current ? "" : resolution.error ? `<p class="twf-dbu-omega-warning">${escapeHTML(resolution.error)}</p>` : `<p class="twf-dbu-omega-power"><b>${escapeHTML(resolution.data.name)}</b> — ${escapeHTML(resolution.data.short)}<br><small>${escapeHTML(resolution.data.choice)}</small></p>`;
    return `<section class="twf-dbu-omega-star"><div class="tf-trait-group-header">Star Character ${slot + 1}</div><label>Unification Secondary Character <select data-twf-omega-star="${slot}">${options}</select></label>${detail}</section>`;
  }).join("");
  return `<div class="tf-traits-detail twf-dbu-omega-dialog"><div class="tf-detail-header-info"><span class="tf-detail-meta"><strong>Omega stacks:</strong> ${maximum}/6</span></div><section class="twf-dbu-omega-group"><div class="tf-trait-group-header">Power Absorption — L1 Star Characters</div><p>Choose one linked Unification Secondary Character for each Omega stack. The same character cannot be selected twice.</p>${targets.length ? rows : '<p class="twf-dbu-omega-warning">No Unification Secondary Characters are linked in the Fusion tab.</p>'}</section><section class="twf-dbu-omega-group"><div class="tf-trait-group-header">Power Absorption — L2 Supernatural Powers</div><p>Each chosen Star Character grants their selected Supernatural Power. A duplicate power instead grants +1 Maximum Life Point per Power Level.</p></section><section class="twf-dbu-omega-group"><div class="tf-trait-group-header">Star Power</div><p>Increase Negative Energy’s maximum Life Point reduction by Z(bT). The remaining Star Power effects are available as listed in Omega’s catalog traits.</p></section></div>`;
}

function openOmegaDialog(sheet, event, transIndex) {
  event?.preventDefault(); const actor = sheet.actor;
  const dialog = new Dialog({ title:"Omega Traits", content:omegaDialogHTML(actor, transIndex), buttons:{ close:{label:"Close"} }, render:html => { html.on("change", "[data-twf-omega-star]", async change => { const slot = n(change.currentTarget.dataset.twfOmegaStar); const ids = [...(actor.system.transformationOptionSelections?.[transIndex]?.omega?.starActorIds ?? [])]; ids[slot] = change.currentTarget.value; const cleaned = []; for (const id of ids) if (id && !cleaned.includes(id)) cleaned.push(id); const selections = foundry.utils.deepClone(actor.system.transformationOptionSelections ?? {}); selections[transIndex] = { ...(selections[transIndex] ?? {}), omega: { ...(selections[transIndex]?.omega ?? {}), starActorIds: cleaned } }; await actor.update({ "system.transformationOptionSelections": selections }); dialog.close(); openOmegaDialog(sheet, null, transIndex); }); } }, { width:760, height:700, classes:["dbu-old", "tf-traits-window", "twf-dbu-omega-window"] });
  dialog.render(true);
}

function omegaTraitsHTML(actor) {
  const entries = omegaPowerSelections(actor).filter(entry => entry.key || entry.error);
  if (!entries.length) return "";
  const cards = entries.map(entry => {
    const name = entry.data?.name ?? entry.target?.name ?? "Unresolved Star Character";
    const body = entry.error ? entry.error : entry.duplicate ? `Already possessed: gain +${Math.max(1, n(actor.system.level) || 1)} Maximum Life Points while Omega is active.` : `${entry.data.short} ${entry.data.choice}`;
    return `<article class="trait-card twf-dbu-omega-power-card ${entry.active ? "" : "twf-dbu-omega-inactive"}"><div class="trait-header"><span class="trait-category-badge secondary">omega</span><span class="trait-name">${escapeHTML(name)}</span><span class="trait-race-tag">Star: ${escapeHTML(entry.target?.name ?? "Unknown")}</span><span class="twf-dbu-omega-state">${entry.active ? "Active" : "Inactive"}</span></div><div class="trait-description">${escapeHTML(body)}</div></article>`;
  }).join("");
  return `<section class="twf-dbu-omega-powers"><div class="section-header">Omega — Inherited Supernatural Powers</div><div class="traits-list">${cards}</div></section>`;
}

function auraHasEntry(aura, group, name) {
  return (aura?.[group] ?? []).some(entry => entry?.name === name);
}

function auraEntryRanks(aura, group, name) {
  return (aura?.[group] ?? []).filter(entry => entry?.name === name)
    .reduce((total, entry) => total + Math.max(1, n(entry?.ranks) || 1), 0);
}

function activeAuraSkillPenalty(actor) {
  return auraEntryRanks(actor._getActiveAura?.(actor.system), "disadvantages", "Distracting Aura");
}

function isCoreTransformationActive(system) {
  const coreTypes = new Set(["form_alternate", "form_legendary", "enhancement_transcendent"]);
  const catalog = CONFIG.DBU?.transformationsCatalog ?? {};
  return (system.transformations ?? []).some(transformation => {
    if (!transformation?.active) return false;
    if (coreTypes.has(transformation.transformationType)) return true;
    const aspects = transformation.aspects?.length ? transformation.aspects : catalog[transformation.catalogKey]?.aspects;
    return String(transformation.transformationType ?? "").startsWith("enhancement")
      && (aspects ?? []).some(aspect => String(aspect).toLowerCase().includes("transcendent"));
  });
}

function correctedAuraTP(entry, group) {
  const catalog = group === "advantages" ? CONFIG.DBU?.auraAdvantagesData : CONFIG.DBU?.auraDisadvantagesData;
  const data = catalog?.[entry?.name];
  if (!data) return n(entry?.tpCost);
  const costs = Array.isArray(data.tpPerRank) ? data.tpPerRank : [n(data.tpPerRank)];
  const ranks = Math.max(1, n(entry?.ranks) || 1);
  let total = 0;
  for (let index = 0; index < ranks; index++) total += n(costs[Math.min(index, costs.length - 1)]);
  return total;
}

function talentSelection(actor, key, fallback = "") { return actor.getFlag(MODULE_ID, "talentSelections")?.[key] ?? fallback; }
function hasPassiveText(system, pattern) { return activePassiveRuleText(system).some(text => pattern.test(String(text))); }
function energyControlReduction(actor, type, id) {
  // Energy Control applies to its one selected ability. Technique Master is
  // a separate benefit which applies that same -2(T) reduction to every
  // qualifying Signature Technique and Technical Unique Ability. Keeping
  // them separate matters when the selected ability is also covered by
  // Technique Master: it correctly receives both reductions.
  const tier = Math.max(1, n(actor.system?.tier));
  const energyControlActive = hasPassiveText(actor.system, /reduce the ki point cost for your (?:choice|selection) by\s*2\(t\)/i);
  const masterActive = hasPassiveText(actor.system, /apply the ki point cost reduction.*all.*(?:signature techniques|technical unique abilities)/i);
  const selected = talentSelection(actor, "energyControl", {});
  const selectedReduction = energyControlActive && selected?.type === type && String(selected?.id) === String(id) ? 2 * tier : 0;
  const techniqueMasterReduction = masterActive && ["tech", "unique"].includes(type) ? 2 * tier : 0;
  return { total: selectedReduction + techniqueMasterReduction, selected: selectedReduction, techniqueMaster: techniqueMasterReduction };
}
function energyControlApplies(actor, type, id) {
  return energyControlReduction(actor, type, id).total > 0;
}

function uniqueKPCost(data, tier) {
  const raw = String(data?.kpCost ?? "").trim();
  const match = raw.match(/^(\d+)\s*(\(T\))?$/i);
  if (!match) return null;
  return n(match[1]) * (match[2] ? Math.max(1, n(tier)) : 1);
}

function spiritControlUniqueReduction(actor) {
  const system = actor.system, tier = Math.max(1, n(system.tier));
  return (system.transformations ?? []).reduce((total, transformation, index) => {
    if (!transformation?.active || transformation.catalogKey !== "spirit_control") return total;
    if (!transformationEffectEnabled(system, index, "Body, Mind and Spirit", 3)) return total;
    return total + (manifestedStacks(transformation) * tier);
  }, 0);
}

function uniqueHasAdvancement(unique, data, id) {
  return (unique?.advancements ?? []).some(entry => {
    const advancement = (data?.advancements ?? []).find(candidate => candidate.id === entry?.advancementId);
    return entry?.advancementId === id || advancement?.id === id || advancement?.name === id;
  });
}

function shapeshiftDiplomaReduction(unique, data, tier) {
  if (unique?.abilityKey !== "shapeshift" || !uniqueHasAdvancement(unique, data, "shapeshift_diploma")) return 0;
  return 2 * Math.max(1, n(tier));
}

function uniqueKPReduction(actor, unique, data) {
  const tier = Math.max(1, n(actor.system.tier));
  const energyControl = energyControlReduction(actor, "unique", unique.id);
  const spiritControl = spiritControlUniqueReduction(actor);
  const shapeshiftDiploma = shapeshiftDiplomaReduction(unique, data, tier);
  const spaceTimeConnection = unique?.abilityKey === "time_freeze" && ownedUniqueAbility(actor.system, "space_time_connection") ? tier : 0;
  return { total: energyControl.total + spiritControl + shapeshiftDiploma + spaceTimeConnection, energyControl: energyControl.selected, techniqueMaster: energyControl.techniqueMaster, spiritControl, shapeshiftDiploma, spaceTimeConnection };
}

function uniqueMaintenanceInfo(unique, data) {
  if (unique?.abilityKey === "shapeshift") return { fraction: 0.5, label: "½ of final KP" };
  const mainText = String(data?.effect ?? "");
  const hasMaintenance = /(?:pay|paying).*?(?:KP|Ki Point) Cost.*?(?:maintain|at the start of)/i.test(mainText)
    || /(?:maintain|at the start of).*?(?:pay).*?(?:KP|Ki Point) Cost/i.test(mainText);
  if (!hasMaintenance) return null;
  const selected = (unique?.advancements ?? []).map(entry => (data?.advancements ?? []).find(advancement => advancement.id === entry.advancementId)?.effect ?? "").join(" ");
  const halfCost = /(?:only )?pay\s+1\/2\s+of\s+the\s+(?:KP|Ki Point) Cost.*?(?:maintain|at the start of)/i.test(`${mainText} ${selected}`);
  return { fraction: halfCost ? 0.5 : 1, label: halfCost ? "½ of final KP" : "full final KP" };
}

function ownedUniqueAbility(system, key) {
  return (system.uniqueAbilities ?? []).some(unique => unique?.abilityKey === key);
}

function simpleUniquePassiveBonuses(system) {
  const skill = { bluff: 0, concealment: 0, medicine: 0, performance: 0 };
  if (ownedUniqueAbility(system, "down_burst")) { skill.bluff += 1; skill.concealment += 1; }
  if (ownedUniqueAbility(system, "healing_hands")) skill.medicine += 1;
  if (ownedUniqueAbility(system, "illusion")) skill.bluff += 1;
  if (ownedUniqueAbility(system, "metamoran_fusion_dance")) skill.performance += 1;
  return {
    skill,
    performanceCT: ownedUniqueAbility(system, "para_para_dance") ? 1 : 0,
    forceMagicModifier: ownedUniqueAbility(system, "hakai") ? Math.max(1, n(system.tier)) : 0,
    initiative: ownedUniqueAbility(system, "precognition") ? Math.max(1, n(system.tier)) : 0
  };
}

function majinSecondaryTraits() {
  return (CONFIG.DBU?.racialTraitsCatalog?.majin ?? []).filter(trait => trait.traitCategory === "secondary");
}

function geneticMajinState(actor) {
  return { sources: {}, addedIds: {}, ...(actor.getFlag(MODULE_ID, "geneticMajinSelections") ?? {}) };
}

function geneticMajinChoice(actor, source) {
  const selections = actor.system.racialOptionSelections ?? {};
  const traitId = source === "splicing" ? GENETIC_SPLICING_ID : GENETIC_FOCUS_ID;
  return geneticMajinState(actor).sources?.[source] ?? selections[traitId]?.majinSecondary ?? "";
}

async function saveGeneticMajinChoice(actor, source, traitId) {
  const state = foundry.utils.deepClone(geneticMajinState(actor));
  const oldId = state.sources?.[source] ?? "";
  state.sources ??= {}; state.addedIds ??= {};
  state.sources[source] = traitId;
  const selections = foundry.utils.deepClone(actor.system.racialOptionSelections ?? {});
  const ownerTraitId = source === "splicing" ? GENETIC_SPLICING_ID : GENETIC_FOCUS_ID;
  selections[ownerTraitId] ??= {}; selections[ownerTraitId].majinSecondary = traitId;
  const racialTraits = [...(actor.system.racialTraits ?? [])];
  const referenced = new Set(Object.values(state.sources).filter(Boolean));
  if (oldId && oldId !== traitId && !referenced.has(oldId) && state.addedIds[oldId]) {
    const index = racialTraits.indexOf(oldId); if (index >= 0) racialTraits.splice(index, 1);
    delete state.addedIds[oldId];
  }
  if (traitId && !racialTraits.includes(traitId)) { racialTraits.push(traitId); state.addedIds[traitId] = true; }
  await actor.update({ "system.racialTraits": racialTraits, "system.racialOptionSelections": selections });
  await actor.setFlag(MODULE_ID, "geneticMajinSelections", state);
}

function geneticMajinSelectorHTML(source, selected) {
  const options = majinSecondaryTraits().map(trait => `<option value="${escapeHTML(trait.id)}" ${trait.id === selected ? "selected" : ""}>${escapeHTML(trait.name)}</option>`).join("");
  return `<div class="twf-dbu-genetic-majin-choice" data-twf-genetic-majin-source="${source}"><label>Majin Secondary Racial Trait <select><option value="">Choose a Majin Secondary Racial Trait…</option>${options}</select></label></div>`;
}

function attachGeneticMajinControls(root, actor) {
  const splicing = root.querySelector(`.trait-card[data-trait-id="${GENETIC_SPLICING_ID}"]`);
  const splicingSelected = actor.system.racialOptionSelections?.[GENETIC_SPLICING_ID]?.[2] ?? actor.system.racialOptionSelections?.[GENETIC_SPLICING_ID]?.["2"] ?? [];
  const hasMajinSplicing = (Array.isArray(splicingSelected) ? splicingSelected : [splicingSelected]).includes("Majin");
  if (splicing && hasMajinSplicing && !splicing.querySelector('[data-twf-genetic-majin-source="splicing"]')) {
    splicing.querySelector(".effect-options")?.insertAdjacentHTML("beforeend", geneticMajinSelectorHTML("splicing", geneticMajinChoice(actor, "splicing")));
  }
  const focus = root.querySelector(`.trait-card[data-trait-id="${GENETIC_FOCUS_ID}"]`);
  const focusSelected = actor.system.racialOptionSelections?.[GENETIC_FOCUS_ID]?.[1] ?? actor.system.racialOptionSelections?.[GENETIC_FOCUS_ID]?.["1"];
  if (focus && focusSelected === "Majin" && !focus.querySelector('[data-twf-genetic-majin-source="focus"]')) {
    const select = focus.querySelector(".option-select");
    (select?.closest(".effect-options") ?? focus.querySelector(".trait-effects-list"))?.insertAdjacentHTML("beforeend", geneticMajinSelectorHTML("focus", geneticMajinChoice(actor, "focus")));
  }
  if (!actor.isOwner) return;
  root.querySelectorAll("[data-twf-genetic-majin-source] select").forEach(select => select.addEventListener("change", event => saveGeneticMajinChoice(actor, event.currentTarget.closest("[data-twf-genetic-majin-source]")?.dataset.twfGeneticMajinSource, event.currentTarget.value)));
}

function talentDisplayPreferences(actor) { return actor.getFlag(MODULE_ID, "talentDisplay") ?? {}; }
function setTalentCardCollapsed(card, collapsed) {
  card.classList.toggle("twf-dbu-talent-collapsed", collapsed);
  const icon = card.querySelector(".twf-dbu-talent-expand i");
  if (icon) icon.className = collapsed ? "fas fa-chevron-right" : "fas fa-chevron-down";
}
function attachTalentControls(root, app) {
  const actor = app.actor;
  const selections = actor.getFlag(MODULE_ID, "talentSelections") ?? {};
  const display = talentDisplayPreferences(actor);
  const options = (items, selected) => items.map(([value, label]) => `<option value="${escapeHTML(value)}" ${value === selected ? "selected" : ""}>${escapeHTML(label)}</option>`).join("");
  const cards = root.querySelectorAll(".talent-card[data-talent-id]");
  for (const card of cards) {
    const id = card.dataset.talentId;
    if (!card.querySelector(".twf-dbu-talent-expand")) {
      const remove = card.querySelector(".talent-header [data-action='delete-talent']");
      remove?.insertAdjacentHTML("beforebegin", `<button type="button" class="trait-expand twf-dbu-talent-expand" data-twf-talent-expand title="Expand/Collapse"><i class="fas fa-chevron-down"></i></button>`);
    }
    setTalentCardCollapsed(card, !!display.cardStates?.[id]);
    if (card.querySelector(".twf-dbu-talent-choice")) continue;
    let html = "";
    if (id === "archetype_focus") html = `<div class="twf-dbu-talent-choice"><label>Foundation <select data-twf-talent-choice="archetypeFocus">${options([["Physical","Physical"],["Energy","Energy"],["Magic","Magic"]], selections.archetypeFocus ?? "Physical")}</select></label></div>`;
    if (id === "genius_designer") { const craftChoices = [["", "Select a Craft Specialization"], ...Object.values(activeCraftSpecialties(actor)).map(value => { const label = value.type === "Custom" ? String(value.custom || "Custom") : value.type; return [label, `Craft (${label})`]; })]; html = `<div class="twf-dbu-talent-choice"><label>Craft specialization <select data-twf-talent-choice="geniusDesigner">${options(craftChoices, selections.geniusDesigner ?? "")}</select></label></div>`; }
    if (id === "energy_control") {
      const choices = [["", "Select a Signature Technique or Technical Unique Ability"], ...(actor.system.signatureTechniques ?? []).map(t => [`tech:${t.id}`, `Signature: ${t.name}`]), ...(actor.system.uniqueAbilities ?? []).map(u => [`unique:${u.id}`, `Unique: ${CONFIG.DBU?.uniqueAbilitiesCatalog?.[u.abilityKey]?.name ?? u.abilityKey}`])];
      const selected = selections.energyControl?.type && selections.energyControl?.id !== undefined ? `${selections.energyControl.type}:${selections.energyControl.id}` : "";
      html = `<div class="twf-dbu-talent-choice"><label>Ki-cost reduction target <select data-twf-talent-choice="energyControl">${options(choices, selected)}</select></label></div>`;
    }
    if (html) card.insertAdjacentHTML("beforeend", html);
  }
  root.querySelectorAll("[data-twf-talent-expand]").forEach(button => {
    if (button.dataset.twfTalentExpandBound) return;
    button.dataset.twfTalentExpandBound = "true";
    button.addEventListener("click", async event => {
      event.preventDefault(); event.stopPropagation();
      const card = event.currentTarget.closest(".talent-card"); if (!card) return;
      const collapsed = !card.classList.contains("twf-dbu-talent-collapsed");
      setTalentCardCollapsed(card, collapsed);
      if (!actor.isOwner) return;
      const next = foundry.utils.deepClone(talentDisplayPreferences(actor));
      next.cardStates ??= {}; next.cardStates[card.dataset.talentId] = collapsed;
      await actor.setFlag(MODULE_ID, "talentDisplay", next);
    });
  });
  if (!actor.isOwner) return;
  root.querySelectorAll("[data-twf-talent-choice]").forEach(select => select.addEventListener("change", async event => {
    const target = event.currentTarget; const data = foundry.utils.deepClone(actor.getFlag(MODULE_ID, "talentSelections") ?? {});
    if (target.dataset.twfTalentChoice === "energyControl") { const [type, id] = target.value.split(":"); data.energyControl = type ? { type, id } : {}; }
    else data[target.dataset.twfTalentChoice] = target.value;
    await actor.setFlag(MODULE_ID, "talentSelections", data);
  }));
}

function racialBestialGrants(system) {
  const selected = Array.isArray(system.racialTraits) ? system.racialTraits : [];
  const options = system.racialOptionSelections ?? {};
  const grants = [];
  for (const [traitId, source] of Object.entries(RACIAL_BESTIAL_SOURCES)) {
    const instances = selected.filter(id => id === traitId).length;
    if (!instances) continue;
    const chosen = options[traitId] ?? {};
    if (source.optionLevel && chosen[source.optionLevel] !== source.optionValue) continue;
    grants.push({ ...source, traitId, key: traitId, limit: source.limit * (source.repeatable ? instances : 1) });
  }
  return grants;
}

function shapeshiftBestialGrants(system) {
  const selections = system.transformationOptionSelections ?? {};
  const grants = [];
  for (const [index, transformation] of (system.transformations ?? []).entries()) {
    if (transformation?.catalogKey !== SHAPESHIFT_CATALOG_ENTRY.id) continue;
    const config = normalizeShapeshift(selections[index]?.shapeshift ?? selections[String(index)]?.shapeshift ?? {});
    let exchangeNumber = 0;
    for (const effect of config.effects) {
      if (effect !== "exchange") continue;
      exchangeNumber += 1;
      if (!config.exchangeTraits[exchangeNumber - 1]) continue;
      grants.push({ key: `shapeshift:${index}:${exchangeNumber}`, name: `${transformation.name || "Shapeshift"} — Exchange ${exchangeNumber}`, limit: 1, shapeshiftIndex: index });
    }
  }
  return grants;
}
function bestialGrants(system) { return [...racialBestialGrants(system), ...shapeshiftBestialGrants(system)]; }
function isActiveShapeshiftBestialSource(system, source) {
  const match = String(source ?? "").match(/^shapeshift:(\d+):\d+$/);
  return !match || !!system.transformations?.[Number(match[1])]?.active;
}
function manifestedStacks(transformation) { return Math.max(1, n(transformation?.stackCount) || n(String(transformation?.gradeOrStacks ?? "").match(/\d+/)?.[0]) || 1); }
function transformationEffectEnabled(system, index, group, level) { const key = `twf_transformation_${index}_${String(group).replace(/[^a-z0-9]/gi, "_")}_${level}`; return system.effectTracking?.enabledPassives?.[key] !== false; }
function otherBestialEffectEnabled(system, source, traitId, level) { const key = `twf_other_bestial_${source}_${traitId}_${level}`.replace(/[^a-z0-9_:-]/gi, "_"); return system.effectTracking?.enabledPassives?.[key] !== false; }
function resolveZText(text, transformation, system) { const z = manifestedStacks(transformation), tier = n(system.tier) || 1; return String(text ?? "").replace(/Z\(T\)/g, String(z * tier)).replace(/\bZ\b/g, String(z)); }
function activeShapeshiftExchangedTraitIds(system) {
  const selections = system.transformationOptionSelections ?? {}; const disabled = new Set();
  for (const [index, transformation] of (system.transformations ?? []).entries()) {
    if (!transformation?.active || transformation.catalogKey !== SHAPESHIFT_CATALOG_ENTRY.id) continue;
    const config = normalizeShapeshift(selections[index]?.shapeshift ?? selections[String(index)]?.shapeshift ?? {});
    for (const traitId of config.exchangeTraits.slice(0, config.effects.filter(effect => effect === "exchange").length)) if (traitId) disabled.add(traitId);
  }
  return disabled;
}

function racialTraitPassivesDisabled(system, traitId) {
  const trait = Object.values(CONFIG.DBU?.racialTraitsCatalog ?? {}).flat().find(entry => entry.id === traitId);
  const passives = trait?.effects?.filter(effect => effect.activationType === "passive") ?? [];
  if (!passives.length) return false;
  const enabled = system.effectTracking?.enabledPassives ?? {};
  const slug = String(trait.name).toLowerCase().replace(/[^a-z0-9]/g, "_");
  return passives.every(effect => enabled[`racial_${trait.traitCategory || "secondary"}_${slug}_${effect.level}`] === false);
}

function traitDisplayPreferences(actor) { return actor.getFlag(MODULE_ID, "traitDisplay") ?? {}; }

function traitCardPreferenceKey(card) {
  const traitId = card.dataset.traitId ?? "unknown";
  const source = card.dataset.twfBestialSource ?? "";
  return source ? `bestial:${source}:${traitId}` : `racial:${traitId}`;
}

function isBestialTraitCard(card) { return !!card.dataset.twfBestialSource; }

function traitCardIsCollapsed(card) {
  const effects = card.querySelector(".trait-effects-list");
  return card.classList.contains("collapsed") || effects?.style.display === "none";
}

function setTraitCardCollapsed(card, collapsed) {
  // Bestial cards use the system's .collapsed CSS state.  Do not apply an
  // inline display override to them: that would prevent their own button
  // handler from revealing a card again.
  if (isBestialTraitCard(card)) {
    card.classList.toggle("collapsed", collapsed);
    return;
  }
  const effects = card.querySelector(".trait-effects-list"); const description = card.querySelector(".trait-description"); const icon = card.querySelector(".trait-expand i");
  if (!effects) return;
  card.classList.remove("collapsed");
  effects.style.display = collapsed ? "none" : "";
  if (description) description.style.display = collapsed ? "none" : "";
  if (icon) icon.className = collapsed ? "fas fa-chevron-right" : "fas fa-chevron-down";
}

function attachTraitDisplayControl(root, actor) {
  const info = root.querySelector(".traits-info"); if (!info || info.querySelector(".twf-dbu-trait-default-control")) return;
  const preferences = traitDisplayPreferences(actor), collapsed = preferences.defaultCollapsed ? "checked" : "", showHidden = preferences.showHidden !== false ? "checked" : "";
  info.insertAdjacentHTML("beforeend", `<span class="twf-dbu-trait-display-controls"><label class="twf-dbu-trait-default-control" title="When enabled, Traits open collapsed whenever this sheet is rendered."><span>Default collapsed</span><input type="checkbox" role="switch" class="twf-dbu-trait-default-toggle" ${collapsed}><span class="twf-dbu-toggle-track" aria-hidden="true"><span></span></span></label><label class="twf-dbu-trait-show-hidden-control" title="Show inactive or disabled traits. Turn off to hide them."><span>Show hidden</span><input type="checkbox" role="switch" class="twf-dbu-trait-show-hidden-toggle" ${showHidden}><span class="twf-dbu-toggle-track" aria-hidden="true"><span></span></span></label></span>`);
  if (!actor.isOwner) return;
  info.querySelector(".twf-dbu-trait-default-toggle")?.addEventListener("change", async event => {
    const preferences = foundry.utils.deepClone(traitDisplayPreferences(actor)); preferences.defaultCollapsed = event.currentTarget.checked;
    await actor.setFlag(MODULE_ID, "traitDisplay", preferences);
  });
  info.querySelector(".twf-dbu-trait-show-hidden-toggle")?.addEventListener("change", async event => {
    const preferences = foundry.utils.deepClone(traitDisplayPreferences(actor)); preferences.showHidden = event.currentTarget.checked;
    await actor.setFlag(MODULE_ID, "traitDisplay", preferences);
  });
}

function applyTraitDisplayState(root, actor) {
  const preferences = traitDisplayPreferences(actor);
  const defaultCollapsed = !!preferences.defaultCollapsed;
  const showHidden = preferences.showHidden !== false;
  const cardStates = preferences.cardStates ?? {};
  const shapeshiftDisabled = activeShapeshiftExchangedTraitIds(actor.system);
  for (const card of root.querySelectorAll(".traits-container .trait-card")) {
    const traitId = card.dataset.traitId; const source = card.dataset.twfBestialSource ?? "";
    const inactiveShapeshiftBestial = source.startsWith("shapeshift:") && !isActiveShapeshiftBestialSource(actor.system, source);
    const passiveDisabled = racialTraitPassivesDisabled(actor.system, traitId);
    const disabled = shapeshiftDisabled.has(traitId) || passiveDisabled || inactiveShapeshiftBestial;
    card.classList.toggle("twf-dbu-shapeshift-disabled", shapeshiftDisabled.has(traitId));
    card.classList.toggle("twf-dbu-bestial-inactive", inactiveShapeshiftBestial);
    card.classList.toggle("twf-dbu-passive-disabled", passiveDisabled);
    card.hidden = disabled && !showHidden;
    // Both the user default and an inactive trait establish only the initial
    // display state. A player's later per-card choice always wins.
    const key = traitCardPreferenceKey(card);
    const collapsed = Object.hasOwn(cardStates, key) ? !!cardStates[key] : (disabled || defaultCollapsed);
    setTraitCardCollapsed(card, collapsed);
  }
  for (const source of root.querySelectorAll(".twf-dbu-bestial-source-panel[data-twf-bestial-source]")) {
    const inactive = !isActiveShapeshiftBestialSource(actor.system, source.dataset.twfBestialSource);
    source.classList.toggle("twf-dbu-bestial-source-inactive", inactive);
    source.hidden = inactive && !showHidden;
  }
  for (const omegaCard of root.querySelectorAll(".twf-dbu-omega-power-card")) omegaCard.hidden = !showHidden && omegaCard.classList.contains("twf-dbu-omega-inactive");
}

function attachTraitDisplayStateListeners(root, actor) {
  if (!actor.isOwner) return;
  for (const button of root.querySelectorAll(".traits-container .trait-card .trait-expand")) {
    if (button.dataset.twfTraitStateBound) continue;
    button.dataset.twfTraitStateBound = "true";
    button.addEventListener("click", event => {
      const card = event.currentTarget.closest(".trait-card");
      if (!card) return;
      // Capture the requested state before either DBU's or our Bestial button
      // listener changes the DOM. This prevents a rerender from restoring the
      // previous visual state and makes the first click behave correctly.
      const requestedCollapsed = !traitCardIsCollapsed(card);
      queueMicrotask(async () => {
        const preferences = foundry.utils.deepClone(traitDisplayPreferences(actor));
        preferences.cardStates ??= {};
        preferences.cardStates[traitCardPreferenceKey(card)] = requestedCollapsed;
        await actor.setFlag(MODULE_ID, "traitDisplay", preferences);
      });
    }, { capture: true });
  }
}

function storedRacialBestial(actor) { const raw = actor.getFlag(MODULE_ID, "racialBestialTraits"); return Array.isArray(raw) ? raw.filter(entry => entry?.id && entry?.source) : []; }

// Shapeshift can grant more than one Bestial selection through its separate
// Exchange effects, but those selections all belong to the *same*
// transformation. A Bestial Trait may therefore be picked once per
// transformation, never once per Exchange. Different Shapeshift forms remain
// fully independent and may select the same trait.
function bestialSelectionScope(source) {
  const shapeshift = String(source ?? "").match(/^shapeshift:(\d+):\d+$/);
  return shapeshift ? `shapeshift:${shapeshift[1]}` : String(source ?? "");
}

function validRacialBestial(actor, system = actor.system) {
  const grants = bestialGrants(system); const byKey = new Map(grants.map(grant => [grant.key, grant])); const seen = new Set(); const usage = new Map(); const validIds = new Set((CONFIG.DBU?.bestialTraitsCatalog ?? []).map(trait => trait.id));
  return storedRacialBestial(actor).filter(entry => { const grant = byKey.get(entry.source); const scopedId = `${bestialSelectionScope(entry.source)}:${entry.id}`; if (!grant || !validIds.has(entry.id) || seen.has(scopedId) || (grant.allowed && !grant.allowed.includes(entry.id))) return false; const count = usage.get(entry.source) ?? 0; if (count >= grant.limit) return false; seen.add(scopedId); usage.set(entry.source, count + 1); return true; });
}

function bestialOptionKey(name) { return String(name).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, ""); }

function traitEffectHTML(effect, entry) {
  const options = Array.isArray(effect.options) ? effect.options : []; let optionsHTML = "";
  if (effect.activationType === "option" && options.length) { const chosen = entry?.option || bestialOptionKey(options[0].name); const shown = options.find(option => bestialOptionKey(option.name) === chosen) ?? options[0]; optionsHTML = `<div class="effect-options"><select class="twf-dbu-bestial-option" data-source="${entry.source}" data-trait-id="${entry.id}">${options.map(option => `<option value="${bestialOptionKey(option.name)}" ${bestialOptionKey(option.name) === bestialOptionKey(shown.name) ? "selected" : ""}>${escapeHTML(option.name)}</option>`).join("")}</select><div class="option-detail"><span class="option-keyword">[${escapeHTML(shown.keyword)}]</span><span class="option-text">${escapeHTML(shown.text)}</span></div></div>`; }
  else if (effect.activationType === "choice" && options.length) { const shown = options.find(option => bestialOptionKey(option.name) === entry?.option); if (shown) optionsHTML = `<div class="effect-options"><div class="option-detail choice-detail"><span class="option-name">${escapeHTML(shown.name)}</span><span class="option-keyword">[${escapeHTML(shown.keyword)}]</span><span class="option-text">${escapeHTML(shown.text)}</span></div></div>`; }
  return `<div class="trait-effect ${escapeHTML(effect.activationType)}"><span class="effect-level">Lv.${effect.level}</span><span class="effect-keyword ${escapeHTML(effect.activationType)}">[${escapeHTML(effect.keyword)}]</span><span class="effect-text">${escapeHTML(effect.text)}</span>${optionsHTML}</div>`;
}

function bestialCardHTML(trait, entry, sourceName, editable) {
  return `<div class="trait-card twf-dbu-bestial-card" data-twf-bestial-source="${entry.source}" data-trait-id="${trait.id}"><div class="trait-header"><span class="trait-category-badge bestial">bestial</span><span class="trait-name">${escapeHTML(trait.name)}</span><span class="trait-race-tag">${escapeHTML(sourceName)}</span><button type="button" class="trait-expand" data-twf-bestial-expand title="Expand/Collapse"><i class="fas fa-chevron-down"></i></button>${editable ? `<button type="button" class="delete-btn twf-dbu-bestial-remove" data-source="${entry.source}" data-trait-id="${trait.id}" title="Remove Bestial Trait"><i class="fas fa-trash"></i></button>` : ""}</div><div class="trait-description">${escapeHTML(trait.description)}</div><div class="trait-effects-list">${(trait.effects ?? []).map(effect => traitEffectHTML(effect, entry)).join("")}</div></div>`;
}

function bestialDefaultOption(traitId, grant) {
  if (grant.forcedOptions?.[traitId]) return grant.forcedOptions[traitId];
  const trait = (CONFIG.DBU?.bestialTraitsCatalog ?? []).find(candidate => candidate.id === traitId);
  const option = trait?.effects?.find(effect => effect.activationType === "option")?.options?.[0];
  return option ? bestialOptionKey(option.name) : null;
}

function bestialSection(actor) {
  const grants = bestialGrants(actor.system); if (!grants.length) return "";
  const chosen = validRacialBestial(actor), catalog = CONFIG.DBU?.bestialTraitsCatalog ?? [], owner = actor.isOwner, preferences = traitDisplayPreferences(actor), minimized = preferences.bestialSourcesCollapsed ? " twf-dbu-bestial-sources-collapsed" : "";
  const sourcePanels = grants.map(grant => {
    const selected = chosen.filter(entry => entry.source === grant.key), inactive = !isActiveShapeshiftBestialSource(actor.system, grant.key), scope = bestialSelectionScope(grant.key), available = catalog.filter(trait => !chosen.some(entry => bestialSelectionScope(entry.source) === scope && entry.id === trait.id) && (!grant.allowed || grant.allowed.includes(trait.id)));
    const add = owner && selected.length < grant.limit ? `<span class="twf-dbu-bestial-add"><select data-source="${grant.key}"><option value="">Choose a Bestial Trait…</option>${available.map(trait => `<option value="${trait.id}">${escapeHTML(trait.name)}</option>`).join("")}</select><button type="button" class="add-btn twf-dbu-bestial-add-button" data-source="${grant.key}" title="Add Bestial Trait"><i class="fas fa-plus"></i></button></span>` : "";
    const cards = selected.map(entry => { const trait = catalog.find(candidate => candidate.id === entry.id); return trait ? bestialCardHTML(trait, entry, grant.name, owner) : ""; }).join("");
    return `<section class="twf-dbu-bestial-source-panel${inactive ? " twf-dbu-bestial-source-inactive" : ""}" data-twf-bestial-source="${escapeHTML(grant.key)}"><header><span><strong>${escapeHTML(grant.name)}</strong><small>${selected.length}/${grant.limit} Bestial Traits${inactive ? " · Inactive transformation" : ""}</small></span>${add}</header><div class="twf-dbu-bestial-source-body"><div class="traits-list twf-dbu-bestial-list">${cards || '<div class="empty-message">No Bestial Trait selected from this source.</div>'}</div></div></section>`;
  }).join("");
  return `<section class="twf-dbu-bestial-section${minimized}"><div class="section-header">Bestial Traits <span class="twf-dbu-count">${chosen.length}/${grants.reduce((total, grant) => total + grant.limit, 0)}</span><button type="button" class="twf-dbu-bestial-collapse-all" title="Minimize or restore all Bestial Trait source panels"><i class="fas ${preferences.bestialSourcesCollapsed ? "fa-chevron-right" : "fa-chevron-down"}"></i> ${preferences.bestialSourcesCollapsed ? "Expand sources" : "Minimize sources"}</button></div><div class="twf-dbu-bestial-sources">${sourcePanels}</div></section>`;
}

async function updateRacialBestial(actor, change) { await actor.setFlag(MODULE_ID, "racialBestialTraits", change(validRacialBestial(actor))); }

function attachBestialListeners(root, app) {
  const actor = app.actor; if (!actor.isOwner) return;
  root.querySelector(".twf-dbu-bestial-collapse-all")?.addEventListener("click", async () => { const preferences = foundry.utils.deepClone(traitDisplayPreferences(actor)); preferences.bestialSourcesCollapsed = !preferences.bestialSourcesCollapsed; await actor.setFlag(MODULE_ID, "traitDisplay", preferences); });
  root.querySelectorAll("[data-twf-bestial-expand]").forEach(button => button.addEventListener("click", event => event.currentTarget.closest(".trait-card")?.classList.toggle("collapsed")));
  root.querySelectorAll(".twf-dbu-bestial-add-button").forEach(button => button.addEventListener("click", async event => { const source = event.currentTarget.dataset.source; const traitId = root.querySelector(`.twf-dbu-bestial-add select[data-source="${source}"]`)?.value; if (!traitId) return ui.notifications.warn("Choose a Bestial Trait first."); const grants = bestialGrants(actor.system); const grant = grants.find(item => item.key === source); const traits = validRacialBestial(actor); const scope = bestialSelectionScope(source); if (!grant || traits.filter(item => item.source === source).length >= grant.limit || traits.some(item => bestialSelectionScope(item.source) === scope && item.id === traitId)) return ui.notifications.warn("That Bestial Trait is already selected by this source."); await actor.setFlag(MODULE_ID, "racialBestialTraits", [...traits, { id: traitId, source, option: bestialDefaultOption(traitId, grant) }]); }));
  root.querySelectorAll(".twf-dbu-bestial-remove").forEach(button => button.addEventListener("click", async event => { const { source, traitId } = event.currentTarget.dataset; await updateRacialBestial(actor, traits => traits.filter(entry => entry.source !== source || entry.id !== traitId)); }));
  root.querySelectorAll(".twf-dbu-bestial-option").forEach(select => select.addEventListener("change", async event => { const { source, traitId } = event.currentTarget.dataset; await updateRacialBestial(actor, traits => traits.map(entry => entry.source === source && entry.id === traitId ? { ...entry, option: event.currentTarget.value } : entry)); }));
}

function cyberneticStacks(transformation) { const displayed = parseInt(String(transformation.gradeOrStacks ?? "").match(/^\d+/)?.[0] ?? "1", 10); return Math.max(1, displayed || 1); }
function cyberneticLimit(transformation) { return 3 + (cyberneticStacks(transformation) - 1) * 2; }
function cyberneticBonuses(selected) { const totals = { ag: 0, fo: 1, te: 1, sc: 0, in: 0, ma: 0, pe: 0 }; for (const id of selected) for (const attribute of CYBERNETIC_TRAITS.find(trait => trait.id === id)?.attributes ?? []) totals[attribute] += 1; return Object.fromEntries(Object.entries(totals).map(([key, value]) => [key, value ? `+${value}` : DASH])); }
function cyberneticDialogHTML(transformation, selection) {
  const selected = new Set(selection); const limit = cyberneticLimit(transformation);
  return `<div class="tf-traits-detail twf-dbu-cyber-dialog"><div class="tf-detail-header"><h3>Cybernetic Enhancement</h3><div class="tf-detail-meta-row"><span class="tf-detail-meta"><strong>Stacks:</strong> ${cyberneticStacks(transformation)}</span><span class="tf-detail-meta"><strong>Cybernetic Traits:</strong> ${selected.size}/${limit}</span></div></div><div class="tf-trait-group-detail"><div class="tf-trait-group-header">Scientific Upgrade — Cybernetic Traits (select up to ${limit})</div><p class="mutation-bwp-rules"><i>Each selected trait adds +1 to every Attribute listed in its title. The transformation’s Attribute Modifier Bonus cells update immediately.</i></p><div class="mut-checkbox-list">${CYBERNETIC_TRAITS.map(trait => { const checked = selected.has(trait.id); const disabled = !checked && selected.size >= limit; const attrs = trait.attributes.map(attribute => attribute.toUpperCase()).join(" / "); return `<label class="effect-option-checkbox twf-dbu-cyber-option ${checked ? "selected" : ""} ${disabled ? "disabled" : ""}"><input type="checkbox" class="twf-dbu-cyber-toggle" data-cyber-id="${trait.id}" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""}/><span class="option-name">${escapeHTML(trait.name)} <em>(${attrs})</em></span><span class="option-text">${escapeHTML(trait.description)}</span><span class="twf-dbu-cyber-effects">${trait.effects.map(([keyword, text]) => `<span><b>[${escapeHTML(keyword)}]</b> ${escapeHTML(text)}</span>`).join("")}</span></label>`; }).join("")}</div></div></div>`;
}
function openCyberneticDialog(sheet, event, transIndex) {
  event?.preventDefault(); const transformation = sheet.actor.system.transformations?.[transIndex]; if (!transformation) return; const selections = sheet.actor.system.transformationOptionSelections ?? {}; const selected = Array.isArray(selections[transIndex]?.cyberneticTraits) ? selections[transIndex].cyberneticTraits : []; const actor = sheet.actor;
  const dialog = new Dialog({ title: "Cybernetic Enhancement Traits", content: cyberneticDialogHTML(transformation, selected), buttons: { close: { label: "Close" } }, render: html => { html.on("change", ".twf-dbu-cyber-toggle", async event => { const values = [...html.find(".twf-dbu-cyber-toggle:checked")].map(input => input.dataset.cyberId); const current = actor.system.transformations?.[transIndex]; if (!current || values.length > cyberneticLimit(current)) { ui.notifications.warn(`Cybernetic Enhancement allows ${cyberneticLimit(current)} Cybernetic Traits at its current stack count.`); dialog.close(); return openCyberneticDialog(sheet, null, transIndex); } const allSelections = foundry.utils.deepClone(actor.system.transformationOptionSelections ?? {}); allSelections[transIndex] = { ...(allSelections[transIndex] ?? {}), cyberneticTraits: values }; const transformations = foundry.utils.deepClone(actor.system.transformations ?? []); transformations[transIndex].attrBonuses = cyberneticBonuses(values); await actor.update({ "system.transformationOptionSelections": allSelections, "system.transformations": transformations }); dialog.close(); openCyberneticDialog(sheet, null, transIndex); }); } }, { width: 700, height: 680, classes: ["dbu-old", "tf-traits-window", "twf-dbu-cyber-window"] });
  dialog.render(true);
}

const SHAPESHIFT_EFFECTS = [["exchange", "Exchange Racial Trait"], ["size", "Change Size Category"], ["vehicle", "Vehicle"], ["weapon", "Weapon"]];
const SHAPESHIFT_OUTPUTS = [
  { id: "very_low", name: "Very Low", bp: 2, speed: 4, defense: "+0", weaponryWound: 1 },
  { id: "low", name: "Low", bp: 3, speed: 8, defense: "+1(bT)", weaponryWound: 2 },
  { id: "average", name: "Average", bp: 4, speed: 12, defense: "+2(bT)", weaponryWound: 3 },
  { id: "high", name: "High", bp: 5, speed: 16, defense: "+3(bT)", weaponryWound: 4 },
  { id: "extremely_high", name: "Extremely High", bp: 6, speed: 20, defense: "+4(bT)", weaponryWound: 5 }
];
// Storage, remote-control and autopilot functions do not make sense when the
// character themself is the Vehicle, so those options are deliberately omitted.
const SHAPESHIFT_VEHICLE_QUALITIES = [
  { id: "hikou", name: "Hikou", bp: 1, effect: "Fly and ignore difficult terrain." },
  { id: "open", name: "Open", bp: 1, effect: "Characters in the Vehicle may use Attacking Maneuvers, but may also be targeted." },
  { id: "space_travel", name: "Space Travel", bp: 1, requires: "hikou", effect: "Travel through space. Requires Hikou." },
  { id: "life_systems", name: "Life Systems", bp: 1, effect: "Ignore outside environments, including deep space and oceanic depths." },
  { id: "living_space", name: "Living Space", bp: 1, effect: "Provides home amenities and uses 2 aligned Squares." },
  { id: "scanner", name: "Scanner", bp: 1, effect: "+1d6 Perception to find a specific item while in the Vehicle." },
  { id: "weaponry", name: "Weaponry", bp: 2, effect: "Create one Ranged Weapon usable while piloting. Repeatable; Energy Weapon Wound gains the Output value in brackets as x(bT)." },
  { id: "armor_plating", name: "Armor Plating", bp: 1, effect: "Reduce Vehicle damage by 2(bT)." },
  { id: "brutal_design", name: "Brutal Design", bp: 1, effect: "Increase Vehicle Hardness by 2." },
  { id: "turbo_boost", name: "Turbo Boost", bp: 1, effect: "Once per encounter, raise Output up to 2 categories and move out-of-sequence." },
  { id: "favored_environment", name: "Favored Environment", bp: 1, effect: "Choose a Battle Environment: +1(bT) Defense and +1 Output category there." },
  { id: "adjustable", name: "Adjustable", bp: 1, requires: "favored_environment", effect: "Choose two additional Favored Environments." },
  { id: "energy_shield", name: "Energy Shield", bp: 2, effect: "Counter Action when hit: reduce damage by the Defense from Output." },
  { id: "countermeasures", name: "Countermeasures", bp: 1, effect: "Once per encounter, opponents treat the Vehicle as Long Range until your next turn." },
  { id: "blutz_wave_generator", name: "Blutz Wave Generator", bp: 2, approval: true, effect: "ARC approval required; enables a qualifying Saiyan to use Oozaru." },
  { id: "sidecar", name: "Sidecar / Extra Seat", bp: 1, effect: "Increase Square Occupancy by 1." }
];
const SHAPESHIFT_WEAPON_EXTRAS = [
  { id: "pondering_orb", name: "Pondering Orb", types: ["physical", "energy", "magic"], effect: "This Weapon also serves as a Crystal Ball.", special: true },
  { id: "sealing", name: "Sealing", types: ["physical", "energy", "magic"], effect: "Can be used for Mafuba without a Sealing Talisman; requires GM adjudication.", special: true }
];

function shapeshiftEffectList(effects) {
  const result = [];
  for (const effect of Array.isArray(effects) ? effects : []) {
    if (!SHAPESHIFT_EFFECTS.some(([id]) => id === effect)) continue;
    if (effect !== "exchange" && result.includes(effect)) continue;
    if ((effect === "vehicle" && result.includes("weapon")) || (effect === "weapon" && result.includes("vehicle"))) continue;
    result.push(effect);
    if (result.length === 3) break;
  }
  return result;
}
function shapeshiftOutputId(value) {
  const text = String(value ?? "").toLowerCase().replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
  const direct = SHAPESHIFT_OUTPUTS.find(output => output.id === text);
  if (direct) return direct.id;
  return SHAPESHIFT_OUTPUTS.find(output => text.startsWith(output.id))?.id ?? "average";
}
function shapeshiftWeaponQualities() {
  const existing = Object.values(CONFIG.DBU?.weaponQualities ?? {});
  return [...existing, ...SHAPESHIFT_WEAPON_EXTRAS.filter(extra => !existing.some(quality => quality.id === extra.id))];
}
function shapeshiftQualityIds(values, qualities) {
  const byName = new Map(qualities.map(quality => [String(quality.name).toLowerCase(), quality.id]));
  return [...new Set((Array.isArray(values) ? values : []).map(value => {
    const key = String(value ?? "");
    return qualities.some(quality => quality.id === key) ? key : byName.get(key.toLowerCase());
  }).filter(Boolean))];
}
function normalizeShapeshiftWeapon(raw = {}, rangedOnly = false) {
  const type = rangedOnly ? (raw.type === "Magic" ? "Magic" : "Energy") : (raw.type ?? "Physical");
  const categories = type === "Physical" ? ["Bludgeoning", "Slashing", "Piercing", "Shield"] : type === "Energy" ? ["Pinpoint", "High Power"] : ["Magic Staff", "Elemental Tool"];
  return {
    type,
    size: raw.size ?? "Standard",
    category: categories.includes(raw.category) ? raw.category : categories[0],
    qualities: shapeshiftQualityIds(raw.qualities, shapeshiftWeaponQualities()).slice(0, 3)
  };
}
function normalizeShapeshift(raw = {}) {
  const legacy = raw.mode && raw.mode !== "none" ? [raw.mode] : [];
  const effects = shapeshiftEffectList(raw.effects?.length ? raw.effects : legacy);
  const legacyVehicleQualities = shapeshiftQualityIds(raw.vehicle?.qualities ?? raw.vehicleQualities, SHAPESHIFT_VEHICLE_QUALITIES);
  const legacyWeaponry = legacyVehicleQualities.filter(id => id === "weaponry").length;
  const vehicleQualities = legacyVehicleQualities.filter(id => id !== "weaponry");
  const rawWeaponry = Array.isArray(raw.vehicle?.weaponry) ? raw.vehicle.weaponry : (Array.isArray(raw.vehicleWeaponry) ? raw.vehicleWeaponry : []);
  // A previous configuration could only store Weaponry as a checkbox. Preserve
  // that purchase as one default Energy ranged weapon when loading it.
  const weaponry = (rawWeaponry.length ? rawWeaponry : Array.from({ length: legacyWeaponry }, () => ({ type: "Energy" }))).map(entry => normalizeShapeshiftWeapon(entry, true));
  return {
    effects,
    exchangeTraits: Array.isArray(raw.exchangeTraits) ? raw.exchangeTraits : (Array.isArray(raw.swaps) ? raw.swaps : []),
    size: raw.size ?? "Medium",
    vehicle: {
      size: raw.vehicle?.size ?? raw.vehicleSize ?? "Moderate",
      output: shapeshiftOutputId(raw.vehicle?.output ?? raw.output),
      qualities: vehicleQualities,
      // Armor Plating is the one repeatable non-Weaponry Vehicle Quality.
      // Existing single-checkbox selections cleanly migrate as rank 1.
      qualityRanks: { armor_plating: Math.max(1, Math.min(3, n(raw.vehicle?.qualityRanks?.armor_plating) || (vehicleQualities.includes("armor_plating") ? 1 : 1))) },
      weaponry
    },
    weapon: normalizeShapeshiftWeapon(raw.weapon ?? { type: raw.weaponType, size: raw.weaponSize, category: raw.weaponCategory, qualities: raw.weaponQualities })
  };
}
function shapeshiftVehicleBP(data) {
  const output = SHAPESHIFT_OUTPUTS.find(entry => entry.id === data.vehicle.output) ?? SHAPESHIFT_OUTPUTS[2];
  return output.bp + data.vehicle.qualities.reduce((total, id) => {
    const quality = SHAPESHIFT_VEHICLE_QUALITIES.find(entry => entry.id === id);
    const ranks = id === "armor_plating" ? Math.max(1, Math.min(3, n(data.vehicle.qualityRanks?.armor_plating) || 1)) : 1;
    return total + ((quality?.bp ?? 0) * ranks);
  }, 0) + (data.vehicle.weaponry?.length ?? 0) * 2;
}
function shapeshiftSecondaryTraits(actor) {
  const catalog = Object.values(CONFIG.DBU?.racialTraitsCatalog ?? {}).flat();
  return (actor.system.racialTraits ?? []).map(id => catalog.find(trait => trait.id === id)).filter(trait => trait && trait.traitCategory === "secondary");
}
function shapeshiftReadForm(form, prior) {
  const data = normalizeShapeshift(prior);
  data.effects = shapeshiftEffectList([0, 1, 2].map(index => form.querySelector(`[data-twf-shape-effect="${index}"]`)?.value).filter(Boolean));
  const exchangeTraits = [...form.querySelectorAll("[data-twf-shape-exchange]")].sort((a, b) => n(a.dataset.twfShapeExchange) - n(b.dataset.twfShapeExchange));
  // Preserve each Exchange slot's position. A later Exchange must not slide
  // into an earlier empty slot when the dialog is redrawn.
  data.exchangeTraits = exchangeTraits.map(input => input.value);
  const size = form.querySelector("[data-twf-shape-size]"); if (size) data.size = size.value;
  const vehicleSize = form.querySelector("[data-twf-shape-vehicle-size]"); if (vehicleSize) data.vehicle.size = vehicleSize.value;
  const output = form.querySelector("[data-twf-shape-output]"); if (output) data.vehicle.output = shapeshiftOutputId(output.value);
  const vehicleQualities = form.querySelectorAll("[data-twf-shape-vehicle-quality]:checked"); if (vehicleQualities.length || data.effects.includes("vehicle")) data.vehicle.qualities = [...vehicleQualities].map(input => input.value);
  const armorRanks = form.querySelector("[data-twf-shape-vehicle-quality-rank='armor_plating']");
  data.vehicle.qualityRanks.armor_plating = Math.max(1, Math.min(3, n(armorRanks?.value) || 1));
  const vehicleWeaponRows = [...form.querySelectorAll("[data-twf-shape-vehicle-weapon-row]")].sort((a, b) => n(a.dataset.twfShapeVehicleWeaponRow) - n(b.dataset.twfShapeVehicleWeaponRow));
  if (vehicleWeaponRows.length || data.effects.includes("vehicle")) data.vehicle.weaponry = vehicleWeaponRows.map((row, index) => normalizeShapeshiftWeapon({
    type: row.querySelector("[data-twf-shape-vehicle-weapon-type]")?.value,
    size: row.querySelector("[data-twf-shape-vehicle-weapon-size]")?.value,
    category: row.querySelector("[data-twf-shape-vehicle-weapon-category]")?.value,
    qualities: [...row.querySelectorAll("[data-twf-shape-vehicle-weapon-quality]:checked")].map(input => input.value)
  }, true));
  const weaponType = form.querySelector("[data-twf-shape-weapon-type]"); if (weaponType) data.weapon.type = weaponType.value;
  const weaponSize = form.querySelector("[data-twf-shape-weapon-size]"); if (weaponSize) data.weapon.size = weaponSize.value;
  const weaponCategory = form.querySelector("[data-twf-shape-weapon-category]"); if (weaponCategory) data.weapon.category = weaponCategory.value;
  const weaponQualities = form.querySelectorAll("[data-twf-shape-weapon-quality]:checked"); if (weaponQualities.length || data.effects.includes("weapon")) data.weapon.qualities = [...weaponQualities].map(input => input.value).slice(0, 3);
  return normalizeShapeshift(data);
}
function shapeshiftEffectChoices(index, data) {
  const selected = data.effects[index] ?? ""; const previous = data.effects.slice(0, index);
  const options = SHAPESHIFT_EFFECTS.map(([id, name]) => {
    const unavailable = (id !== "exchange" && previous.includes(id)) || ((id === "vehicle" && previous.includes("weapon")) || (id === "weapon" && previous.includes("vehicle")));
    return `<option value="${id}" ${selected === id ? "selected" : ""} ${unavailable ? "disabled" : ""}>${name}${unavailable ? " (already incompatible)" : ""}</option>`;
  }).join("");
  return `<div class="twf-dbu-shape-effect-slot"><span class="twf-dbu-shape-step">Effect ${index + 1}</span><select data-twf-shape-effect="${index}"><option value="">Choose an Effect…</option>${options}</select></div>`;
}
function shapeshiftExchangeHTML(actor, data, index) {
  const exchangeIndex = data.effects.slice(0, index + 1).filter(effect => effect === "exchange").length - 1;
  const selected = data.exchangeTraits[exchangeIndex] ?? ""; const used = new Set(data.exchangeTraits.filter((id, idx) => idx !== exchangeIndex));
  const traits = shapeshiftSecondaryTraits(actor).filter(trait => trait.id === selected || !used.has(trait.id));
  return `<section class="tf-trait-group-detail twf-dbu-shape-card"><div class="tf-trait-group-header">Exchange Racial Trait ${exchangeIndex + 1}</div><p class="mutation-bwp-rules"><i>While Shapeshift is active, the selected Secondary Racial Trait is disabled. This grants one Bestial Trait selection in the Traits tab.</i></p><label class="twf-dbu-shape-field">Secondary Racial Trait <select data-twf-shape-exchange="${exchangeIndex}"><option value="">Choose a Secondary Racial Trait…</option>${traits.map(trait => `<option value="${trait.id}" ${trait.id === selected ? "selected" : ""}>${escapeHTML(trait.name)}</option>`).join("")}</select></label>${selected ? `<p class="twf-dbu-shape-selection">Selected: <strong>${escapeHTML(traits.find(trait => trait.id === selected)?.name ?? selected)}</strong></p>` : ""}</section>`;
}
function shapeshiftSizeHTML(data, sizes, baseSize) {
  return `<section class="tf-trait-group-detail twf-dbu-shape-card"><div class="tf-trait-group-header">Change Size Category</div><p class="mutation-bwp-rules"><i>Base Size: ${escapeHTML(baseSize)}. This effect uses one Action regardless of the selected size.</i></p><label class="twf-dbu-shape-field">New Size <select data-twf-shape-size>${sizes.map(size => `<option value="${escapeHTML(size)}" ${String(size) === String(data.size) ? "selected" : ""}>${escapeHTML(size)}</option>`).join("")}</select></label></section>`;
}
function shapeshiftVehicleHTML(data) {
  const selected = new Set(data.vehicle.qualities); const used = shapeshiftVehicleBP(data); const output = SHAPESHIFT_OUTPUTS.find(entry => entry.id === data.vehicle.output) ?? SHAPESHIFT_OUTPUTS[2];
  const qualityRows = SHAPESHIFT_VEHICLE_QUALITIES.filter(quality => quality.id !== "weaponry").map(quality => {
    const checked = selected.has(quality.id); const requirementMet = !quality.requires || selected.has(quality.requires);
    const armorRanks = Math.max(1, Math.min(3, n(data.vehicle.qualityRanks?.armor_plating) || 1));
    const extraArmorCost = quality.id === "armor_plating" ? Math.max(0, armorRanks - 1) * quality.bp : 0;
    const disabled = !checked && (!requirementMet || used + quality.bp > 8);
    const rankControl = quality.id === "armor_plating" && checked ? `<span class="twf-dbu-shape-quality-rank">Ranks <select data-twf-shape-vehicle-quality-rank="armor_plating">${[1, 2, 3].map(rank => `<option value="${rank}" ${rank === armorRanks ? "selected" : ""} ${rank > armorRanks && used + ((rank - armorRanks) * quality.bp) > 8 ? "disabled" : ""}>${rank}</option>`).join("")}</select> <em>${armorRanks * quality.bp} BP</em></span>` : "";
    return `<label class="effect-option-checkbox twf-dbu-shape-quality ${checked ? "selected" : ""} ${disabled ? "disabled" : ""}"><input type="checkbox" data-twf-shape-vehicle-quality value="${quality.id}" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""}><span class="option-name">${escapeHTML(quality.name)} <em>${quality.bp} BP${quality.id === "armor_plating" && checked && extraArmorCost ? ` + ${extraArmorCost} BP ranks` : ""}</em>${quality.approval ? " <b>GM approval</b>" : ""}</span>${rankControl}<span class="option-text">${escapeHTML(quality.effect)}</span></label>`;
  }).join("");
  const weaponry = (data.vehicle.weaponry ?? []).map((weapon, index) => shapeshiftWeaponHTML(data, { weapon, rangedOnly: true, vehicleWeaponIndex: index })).join("");
  const canAddWeaponry = used + 2 <= 8;
  return `<section class="tf-trait-group-detail twf-dbu-shape-card"><div class="tf-trait-group-header">Vehicle — 8 BP</div><div class="twf-dbu-shape-fields"><label class="twf-dbu-shape-field">Vehicle Size <select data-twf-shape-vehicle-size>${["Minor", "Moderate", "Major", "Massive"].map(size => `<option ${data.vehicle.size === size ? "selected" : ""}>${size}</option>`).join("")}</select></label><label class="twf-dbu-shape-field">Output <select data-twf-shape-output>${SHAPESHIFT_OUTPUTS.map(entry => `<option value="${entry.id}" ${entry.id === output.id ? "selected" : ""}>${entry.name} (${entry.bp} BP, ${entry.speed} Squares, ${entry.defense} Defense, Weaponry +${entry.weaponryWound}(bT) Energy Wound)</option>`).join("")}</select></label></div><p class="twf-dbu-shape-budget ${used > 8 ? "over" : ""}"><strong>BP Used: ${used}/8</strong> — ${Math.max(0, 8 - used)} BP remaining.</p><div class="mut-checkbox-list twf-dbu-shape-quality-list">${qualityRows}</div><div class="tf-trait-group-header twf-dbu-shape-subheader">Weaponry — 2 BP each</div><p class="mutation-bwp-rules"><i>Each Weaponry purchase creates one ranged Energy or Magic Weapon. The pilot uses their own Strike Roll. Energy Weapon Wound gains the selected Output’s listed x(bT) bonus.</i></p>${weaponry}<button type="button" class="add-btn twf-dbu-shape-weaponry-add" ${canAddWeaponry ? "" : "disabled"}><i class="fas fa-plus"></i> Add Weaponry (2 BP)</button></section>`;
}
function shapeshiftWeaponHTML(data, options = {}) {
  const rangedOnly = !!options.rangedOnly, vehicleWeaponIndex = options.vehicleWeaponIndex;
  const weapon = normalizeShapeshiftWeapon(options.weapon ?? data.weapon, rangedOnly);
  const selected = new Set(weapon.qualities), type = String(weapon.type).toLowerCase(), allowed = shapeshiftWeaponQualities().filter(quality => (quality.types ?? ["physical", "energy", "magic"]).includes(type));
  const attribute = field => vehicleWeaponIndex === undefined ? `data-twf-shape-weapon-${field}` : `data-twf-shape-vehicle-weapon-${field}`;
  const rows = qualities => qualities.map(quality => { const checked = selected.has(quality.id); const disabled = !checked && selected.size >= 3; return `<label class="effect-option-checkbox twf-dbu-shape-quality ${checked ? "selected" : ""} ${disabled ? "disabled" : ""}"><input type="checkbox" ${attribute("quality")} value="${quality.id}" ${checked ? "checked" : ""} ${disabled ? "disabled" : ""}><span class="option-name">${escapeHTML(quality.name)}${quality.special ? " <b>GM approval</b>" : ""}</span><span class="option-text">${escapeHTML(quality.effect ?? "")}</span></label>`; }).join("");
  const categories = weapon.type === "Physical" ? ["Bludgeoning", "Slashing", "Piercing", "Shield"] : weapon.type === "Energy" ? ["Pinpoint", "High Power"] : ["Magic Staff", "Elemental Tool"];
  const types = rangedOnly ? ["Energy", "Magic"] : ["Physical", "Energy", "Magic"];
  const remove = vehicleWeaponIndex === undefined ? "" : `<button type="button" class="delete-btn twf-dbu-shape-weaponry-remove" data-twf-shape-vehicle-weapon-remove="${vehicleWeaponIndex}" title="Remove Weaponry"><i class="fas fa-times"></i></button>`;
  const rowAttribute = vehicleWeaponIndex === undefined ? "" : ` data-twf-shape-vehicle-weapon-row="${vehicleWeaponIndex}"`;
  const heading = rangedOnly ? `Weaponry ${vehicleWeaponIndex + 1} — Ranged Weapon` : "Weapon — up to 3 Qualities";
  return `<section class="tf-trait-group-detail twf-dbu-shape-card"${rowAttribute}><div class="tf-trait-group-header">${heading}${remove}</div><div class="twf-dbu-shape-fields"><label class="twf-dbu-shape-field">Weapon Type <select ${attribute("type")}>${types.map(value => `<option ${weapon.type === value ? "selected" : ""}>${value}</option>`).join("")}</select></label><label class="twf-dbu-shape-field">Weapon Size <select ${attribute("size")}>${["Small", "Standard", "Big"].map(value => `<option ${weapon.size === value ? "selected" : ""}>${value}</option>`).join("")}</select></label><label class="twf-dbu-shape-field">Weapon Category <select ${attribute("category")}>${categories.map(value => `<option ${weapon.category === value ? "selected" : ""}>${value}</option>`).join("")}</select></label></div><p class="twf-dbu-shape-budget"><strong>Qualities: ${selected.size}/3</strong>${selected.size >= 3 ? " — maximum selected." : ""}</p><div class="tf-trait-group-header twf-dbu-shape-subheader">Standard Qualities</div><div class="mut-checkbox-list twf-dbu-shape-quality-list">${rows(allowed.filter(quality => !quality.special))}</div><div class="tf-trait-group-header twf-dbu-shape-subheader">Special Qualities — GM Approval Required</div><p class="mutation-bwp-rules"><i>Special Weapon Qualities require GM approval before use.</i></p><div class="mut-checkbox-list twf-dbu-shape-quality-list">${rows(allowed.filter(quality => quality.special))}</div></section>`;
}
function shapeshiftDialogHTML(actor, data) {
  const sizes = CONFIG.DBU?.sizeCategories ?? ["Nano", "Tiny", "Small", "Medium", "Large", "Enormous", "Gigantic", "Colossal"]; const baseSize = String(actor.system.baseSize ?? "medium").replace(/^./, c => c.toUpperCase());
  const slots = [0, 1, 2].map(index => index === 0 || data.effects[index - 1] ? shapeshiftEffectChoices(index, data) : "").join("");
  const details = data.effects.map((effect, index) => effect === "exchange" ? shapeshiftExchangeHTML(actor, data, index) : effect === "size" ? shapeshiftSizeHTML(data, sizes, baseSize) : effect === "vehicle" ? shapeshiftVehicleHTML(data) : shapeshiftWeaponHTML(data)).join("");
  return `<div class="tf-traits-detail twf-dbu-shapeshift-dialog"><div class="tf-detail-header"><h3>Shapeshift</h3><div class="tf-detail-meta-row"><span class="tf-detail-meta"><strong>Effects:</strong> ${data.effects.length}/3</span><span class="tf-detail-meta"><strong>Passive:</strong> Disguise any known Character outside combat</span></div></div><p class="mutation-bwp-rules">Choose up to three Effects—the number of Actions spent when using Shapeshift. Each Effect only reveals its relevant settings.</p><div class="twf-dbu-shape-effects">${slots}</div>${details ? `<div class="twf-dbu-shape-details">${details}</div>` : ""}</div>`;
}
function shapeshiftSummary(data) {
  const vehicleNames = data.vehicle.qualities.map(id => SHAPESHIFT_VEHICLE_QUALITIES.find(entry => entry.id === id)?.name ?? id); const weaponNames = data.weapon.qualities.map(id => shapeshiftWeaponQualities().find(entry => entry.id === id)?.name ?? id); const pieces = data.effects.map((effect, index) => {
    if (effect === "exchange") { const number = data.effects.slice(0, index + 1).filter(entry => entry === "exchange").length; return `Exchange ${number}`; }
    if (effect === "size") return `Size: ${data.size}`;
    if (effect === "vehicle") { const weaponry = data.vehicle.weaponry ?? []; const weapons = weaponry.length ? `; Weaponry: ${weaponry.map(weapon => `${weapon.type} ${weapon.size} ${weapon.category}`).join(", ")}` : ""; return `Vehicle: ${data.vehicle.size}, ${SHAPESHIFT_OUTPUTS.find(entry => entry.id === data.vehicle.output)?.name ?? data.vehicle.output}${vehicleNames.length ? ` (${vehicleNames.join(", ")})` : ""}${weapons}`; }
    return `Weapon: ${data.weapon.type} ${data.weapon.size} ${data.weapon.category}${weaponNames.length ? ` (${weaponNames.join(", ")})` : ""}`;
  });
  return `Shapeshift — ${pieces.join(" | ") || "Passive disguise"}`;
}
function formulaWithModifier(formula, modifier) {
  if (!modifier) return formula || "1d10";
  return `${formula || "1d10"}${modifier > 0 ? "+" : ""}${modifier}`;
}
function appendShapeshiftWeaponrySources(sheet, context, system) {
  const sources = [];
  const activeBuffs = (sheet._trackerSourceGroups ?? []).flatMap(group => group.sources ?? []).find(source => source.activeBuffs)?.activeBuffs ?? [];
  const currentTier = n(system.tier) || 1, baseTier = n(system.baseTier) || currentTier;
  for (const [transIndex, transformation] of (system.transformations ?? []).entries()) {
    if (!transformation?.active || transformation.catalogKey !== SHAPESHIFT_CATALOG_ENTRY.id) continue;
    const config = normalizeShapeshift(system.transformationOptionSelections?.[transIndex]?.shapeshift ?? system.transformationOptionSelections?.[String(transIndex)]?.shapeshift ?? {});
    if (!config.effects.includes("vehicle")) continue;
    const output = SHAPESHIFT_OUTPUTS.find(entry => entry.id === config.vehicle.output) ?? SHAPESHIFT_OUTPUTS[2];
    for (const [weaponIndex, weapon] of (config.vehicle.weaponry ?? []).entries()) {
      const virtualSystem = { ...system, attackRefs: [{ name: "Weaponry", foundation: weapon.type, profile: "", weaponEquipped: "Vehicle Weapon", energyCharges: 0, kiWager: 0, powerShot: 0, targetRange: 0 }] };
      const virtualContext = {};
      // Reuse DBU's own Attack Reference preparation so the Pilot's normal
      // Strike/Wound dice, states, pools, buffs, and critical targets stay
      // identical to a regular armed attack.
      sheet._prepareAttackRefData(virtualContext, virtualSystem);
      const prepared = virtualContext.attackRefs?.[0];
      if (!prepared) continue;
      const sizeStrike = weapon.size === "Small" ? currentTier : weapon.size === "Big" ? -currentTier : 0;
      const sizeWound = weapon.size === "Small" ? -2 * currentTier : weapon.size === "Big" ? 2 * currentTier : 0;
      // Weaponry replaces (rather than adds to) the ordinary Force Modifier
      // for Energy attacks with the selected Vehicle Output's x(bT) bonus.
      const outputWound = weapon.type === "Energy" ? output.weaponryWound * baseTier : 0;
      const forceReplacement = weapon.type === "Energy" ? outputWound - n(prepared.damageAttr) : 0;
      const name = `${transformation.name || "Shapeshift"} — Weaponry ${weaponIndex + 1} (${weapon.type} ${weapon.category})`;
      const cts = sheet._calcCombatCTs(system, { isWeapon: true, foundation: weapon.type, profile: "" });
      sources.push({
        key: `twf_shapeshift_weaponry_${transIndex}_${weaponIndex}`,
        name, kiCost: 0,
        strikeFormula: formulaWithModifier(prepared.strikeFormula, sizeStrike),
        woundFormula: formulaWithModifier(prepared.woundFormula, sizeWound + forceReplacement),
        strikeCT: cts.strikeCT, woundCT: cts.woundCT,
        damageCat: "Standard", foundation: weapon.type, profile: weapon.category,
        energyCharges: 0, powerShot: 0, defaultWager: prepared.maxWager || 0,
        activeBuffs,
        weaponryOutput: weapon.type === "Energy" ? outputWound : 0,
        weaponryQualities: weapon.qualities
      });
    }
  }
  if (!sources.length) return;
  const group = { label: "Shapeshift Weaponry", sources };
  sheet._trackerSourceGroups = [...(sheet._trackerSourceGroups ?? []), group];
  context.duelSourceGroups = [...(context.duelSourceGroups ?? []), group];
}
function openShapeshiftDialog(sheet, event, transIndex, draft = null) {
  event?.preventDefault(); const actor = sheet.actor; const saved = actor.system.transformationOptionSelections?.[transIndex]?.shapeshift ?? {}; const current = normalizeShapeshift(draft ?? saved);
  let dialog;
  dialog = new Dialog({ title: "Shapeshift Traits", content: shapeshiftDialogHTML(actor, current), buttons: { save: { label: "Save", callback: async html => {
    const data = shapeshiftReadForm(html[0], current); const used = data.effects.includes("vehicle") ? shapeshiftVehicleBP(data) : 0;
    if (used > 8) return ui.notifications.warn("The selected Vehicle qualities exceed its 8 BP budget.");
    const selections = foundry.utils.deepClone(actor.system.transformationOptionSelections ?? {}); selections[transIndex] = { ...(selections[transIndex] ?? {}), shapeshift: data };
    const transformations = foundry.utils.deepClone(actor.system.transformations ?? []); transformations[transIndex].traits = shapeshiftSummary(data);
    await actor.update({ "system.transformationOptionSelections": selections, "system.transformations": transformations });
  } }, close: { label: "Close" } }, render: html => {
    const redraw = next => { dialog.close(); openShapeshiftDialog(sheet, null, transIndex, next); };
    html.on("change", "[data-twf-shape-effect], [data-twf-shape-exchange], [data-twf-shape-output], [data-twf-shape-vehicle-size], [data-twf-shape-vehicle-quality], [data-twf-shape-vehicle-quality-rank], [data-twf-shape-weapon-type], [data-twf-shape-weapon-size], [data-twf-shape-weapon-category], [data-twf-shape-weapon-quality], [data-twf-shape-vehicle-weapon-type], [data-twf-shape-vehicle-weapon-size], [data-twf-shape-vehicle-weapon-category], [data-twf-shape-vehicle-weapon-quality]", () => redraw(shapeshiftReadForm(html[0], current)));
    html.on("click", ".twf-dbu-shape-weaponry-add", event => { event.preventDefault(); const next = shapeshiftReadForm(html[0], current); if (shapeshiftVehicleBP(next) + 2 > 8) return ui.notifications.warn("Weaponry costs 2 BP and would exceed the Vehicle's 8 BP budget."); next.vehicle.weaponry.push(normalizeShapeshiftWeapon({ type: "Energy" }, true)); redraw(next); });
    html.on("click", "[data-twf-shape-vehicle-weapon-remove]", event => { event.preventDefault(); const next = shapeshiftReadForm(html[0], current); next.vehicle.weaponry.splice(n(event.currentTarget.dataset.twfShapeVehicleWeaponRemove), 1); redraw(next); });
  } }, { width: 760, height: 760, classes: ["dbu-old", "tf-traits-window", "twf-dbu-shapeshift-window"] });
  dialog.render(true);
}

/** Return enabled passive rule text from selected racial traits and talents. */
function activePassiveRuleText(system) {
  const enabled = system.effectTracking?.enabledPassives ?? {};
  const result = [];
  const racialCatalog = CONFIG.DBU?.racialTraitsCatalog ?? {};
  const racialTraits = Object.values(racialCatalog).flat();
  const shapeshiftDisabled = activeShapeshiftExchangedTraitIds(system);
  const slug = name => String(name).toLowerCase().replace(/[^a-z0-9]/g, "_");
  const addEffect = (effect, effectId, selection) => {
    if (enabled[effectId] === false) return;
    if (effect.activationType === "passive") result.push(effect.text ?? "");
    if (["option", "choice", "multi-option"].includes(effect.activationType)) {
      const choices = Array.isArray(selection) ? selection : [selection];
      for (const choice of choices) {
        const option = (effect.options ?? []).find(entry => entry.name === choice);
        if (option?.activationType === "passive") result.push(option.text ?? "");
      }
    }
  };
  for (const traitId of system.racialTraits ?? []) {
    if (shapeshiftDisabled.has(traitId)) continue;
    const trait = racialTraits.find(entry => entry.id === traitId);
    if (!trait) continue;
    for (const effect of trait.effects ?? []) {
      const effectId = `racial_${trait.traitCategory || "secondary"}_${slug(trait.name)}_${effect.level}`;
      addEffect(effect, effectId, system.racialOptionSelections?.[traitId]?.[effect.level]);
    }
  }
  const talentCatalog = CONFIG.DBU?.talentsCatalog ?? [];
  for (const talentId of system.talents ?? []) {
    const talent = talentCatalog.find(entry => entry.id === talentId);
    if (!talent) continue;
    for (const effect of talent.effects ?? []) addEffect(effect, `talent_${slug(talent.name)}_${effect.level || 0}`, null);
  }
  return result;
}

function rapidLearnerTP(system) {
  if (!hasPassiveText(system, /increase the amount of tp gained through skill improvements by\s*3\.?/i)) return 0;
  const currentLevel = n(system.level) || 1;
  const rows = system.progressionRows?.length ? system.progressionRows : (CONFIG.DBU?.progressionRows ?? []);
  return 3 * rows.filter(row => n(row.level) <= currentLevel && row.perkType === "skill_improvement").length;
}

function surgencyTraitBonus(system, tier, baseTier) {
  let total = 0;
  for (const text of activePassiveRuleText(system)) {
    const match = String(text ?? "").match(/increase the bonus from surgency by\s*(\d+)\s*\((b?)t\)/i);
    if (!match) continue;
    total += n(match[1]) * (match[2] ? (n(baseTier) || n(system.baseTier) || 1) : (n(tier) || n(system.tier) || 1));
  }
  return total;
}

function addFlatBonusToFormula(formula, amount) {
  if (!amount) return String(formula ?? "");
  const current = String(formula ?? ""), match = current.match(/([+-])(\d+)$/);
  if (!match) return `${current}+${amount}`;
  const flat = (match[1] === "-" ? -1 : 1) * n(match[2]) + amount;
  return `${current.slice(0, -match[0].length)}${flat >= 0 ? `+${flat}` : flat}`;
}

function passiveRollBonuses(system) {
  const bonuses = { perception: 0, skillCT: 0, perceptionSkillCT: 0, signatureCT: 0, energyMagicStrikeCT: 0, sources: [] };
  for (const rawText of activePassiveRuleText(system)) {
    const text = String(rawText).replace(/\s+/g, " ").trim();
    const findBonus = pattern => Number(text.match(pattern)?.[1] ?? 0);
    const perception = findBonus(/increase(?: the dice score of)? your perception skill checks by\s*(\d+)/i);
    const allSkillCT = findBonus(/reduce the critical target for all skill checks by\s*(\d+)/i);
    const perceptionCT = findBonus(/perception skill checks.*?reduce their critical target by\s*(\d+)/i);
    const signatureCT = findBonus(/reduce the critical target for your strike and wound rolls when using signature techniques by\s*(\d+)/i);
    const energyMagicCT = findBonus(/reduce the critical target of your strike rolls for your energy and magic attacks by\s*(\d+)/i);
    if (perception) bonuses.perception += perception;
    if (allSkillCT) bonuses.skillCT += allSkillCT;
    if (perceptionCT) bonuses.perceptionSkillCT += perceptionCT;
    if (signatureCT) bonuses.signatureCT += signatureCT;
    if (energyMagicCT) bonuses.energyMagicStrikeCT += energyMagicCT;
    if (perception || allSkillCT || perceptionCT || signatureCT || energyMagicCT) bonuses.sources.push(text);
  }
  // The system's Bestial automation correctly prepares Alternate Sight here,
  // but its generic Skill-roll code never reads this prepared value.
  bonuses.perception += n(system._bestialPerceptionBonus);
  return bonuses;
}

function clampCriticalTarget(value) { return Math.max(7, Math.min(10, value)); }

function skillTraitBonus(system, skillKey) {
  const racial = skillKey === "perception" ? passiveRollBonuses(system).perception : 0;
  return racial + n(simpleUniquePassiveBonuses(system).skill[canonicalSkillKey(skillKey)]);
}

// The database calls this skill "crafting" even though its displayed name is
// Craft. Keep the display-only specialty suffix out of every rules lookup.
function canonicalSkillKey(skillKey) {
  return String(skillKey ?? "").startsWith("crafting:") ? "crafting" : String(skillKey ?? "");
}

function giftedStudentSkillBonus(system) {
  const scholarship = n(system?.attributes?.sc?.score);
  return scholarship >= 8 ? 4 : (scholarship >= 4 ? 2 : 0);
}

function giftedStudentTPPerSkillImprovement(system) {
  const skillBonus = giftedStudentSkillBonus(system);
  return skillBonus >= 4 ? 6 : (skillBonus ? 3 : 0);
}

function naturalSkillBonus(system, skillKey) {
  if (canonicalSkillKey(skillKey) !== "crafting") return 0;
  return (system.talents ?? []).includes("genius_designer") || activePassiveRuleText(system).some(text => /increase the natural result of all craft skill checks by\s*1/i.test(String(text))) ? 1 : 0;
}

function skillMiscBonus(actor, skillKey) {
  return n(actor.getFlag(MODULE_ID, "skillMiscBonuses")?.[skillKey]);
}

function signed(value) { return value >= 0 ? `+${value}` : `${value}`; }

function updateVisibleSkillBonus(row, trait, misc, auraPenalty = 0, actor = null) {
  const bonusCell = row.querySelector(".skill-bonus");
  if (!bonusCell) return;
  const base = n(bonusCell.dataset.twfBaseBonus ?? bonusCell.textContent);
  bonusCell.dataset.twfBaseBonus = base;
  bonusCell.textContent = signed(base + trait + misc - auraPenalty);
  if (!actor) return;
  const skillKey = canonicalSkillKey(row.dataset.skill);
  const def = (CONFIG.DBU?.skillsData ?? []).find(skill => skill.id === skillKey);
  const attr = Math.floor(n(actor.system.attributes?.[def?.attribute]?.score) / 2);
  const ranks = n(row.querySelector(".skill-ranks")?.textContent) * 2;
  const pieces = [`Attr: ${signed(attr)}`, ...(ranks ? [`Ranks: ${signed(ranks)}`] : [])];
  let unexplained = base - attr - ranks;
  const gifted = giftedStudentSkillBonus(actor.system);
  if (gifted && unexplained) { const applied = Math.sign(unexplained) * Math.min(Math.abs(unexplained), Math.abs(gifted)); pieces.push(`Gifted Student: ${signed(applied)}`); unexplained -= applied; }
  if (unexplained) pieces.push(`Other: ${signed(unexplained)}`);
  const uniqueSkill = n(simpleUniquePassiveBonuses(actor.system).skill[skillKey]);
  const racialTrait = trait - uniqueSkill;
  if (racialTrait) pieces.push(`Traits: ${signed(racialTrait)}`);
  if (uniqueSkill) pieces.push(`Unique Abilities: ${signed(uniqueSkill)}`);
  if (misc) pieces.push(`Misc: ${signed(misc)}`);
  if (auraPenalty) pieces.push(`Distracting Aura: -${auraPenalty}`);
  const natural = n(row.querySelector(".twf-dbu-skill-natural")?.textContent);
  if (natural) pieces.push(`Nat: ${signed(natural)} (d10)`);
  bonusCell.title = pieces.join(" | ");
}

function attachSkillColumns(root, app) {
  const actor = app.actor;
  const table = root.querySelector(".skills-container .skills-table");
  if (!table) return;
  const header = table.querySelector("thead tr");
  const rankHeader = [...(header?.children ?? [])].find(cell => cell.textContent.trim() === "Ranks");
  if (rankHeader && !header.querySelector(".twf-dbu-skill-traits-header")) {
    rankHeader.insertAdjacentHTML("afterend", '<th class="twf-dbu-skill-traits-header">Traits</th><th class="twf-dbu-skill-natural-header">Natural</th><th class="twf-dbu-skill-misc-header">Misc</th>');
  }
  const passive = passiveRollBonuses(actor.system);
  const auraPenalty = activeAuraSkillPenalty(actor);
  for (const row of table.querySelectorAll("tbody tr[data-skill]")) {
    const skillKey = row.dataset.skill;
    const baseSkillKey = canonicalSkillKey(skillKey);
    const skillDef = (CONFIG.DBU?.skillsData ?? []).find(skill => skill.id === baseSkillKey);
    const attributeKey = skillDef?.attribute ?? "";
    const attributeBonus = Math.floor(n(actor.system.attributes?.[attributeKey]?.score) / 2);
    const attrCell = row.querySelector(".skill-attr");
    if (attrCell && !attrCell.querySelector(".twf-dbu-skill-attr-bonus")) attrCell.insertAdjacentHTML("beforeend", ` <span class="twf-dbu-skill-attr-bonus" title="${escapeHTML(skillDef?.name ?? baseSkillKey)} uses half of ${attributeKey.toUpperCase() || "its"} score">${signed(attributeBonus)}</span>`);
    const trait = skillTraitBonus(actor.system, baseSkillKey);
    const natural = naturalSkillBonus(actor.system, baseSkillKey);
    const misc = skillMiscBonus(actor, skillKey);
    const rankCell = row.querySelector(".skill-ranks");
    if (rankCell && !row.querySelector(".twf-dbu-skill-traits")) {
      const disabled = actor.isOwner ? "" : "disabled";
      rankCell.insertAdjacentHTML("afterend", `<td class="twf-dbu-skill-traits" title="Active trait bonuses for this skill">${signed(trait)}</td><td class="twf-dbu-skill-natural" title="Bonus to the d10 Natural Result">${signed(natural)}</td><td class="twf-dbu-skill-misc"><input type="number" class="twf-dbu-skill-misc-input" data-skill="${escapeHTML(skillKey)}" value="${misc}" step="1" ${disabled} aria-label="${escapeHTML(skillKey)} Misc bonus"></td>`);
    }
    updateVisibleSkillBonus(row, trait, misc, auraPenalty, actor);
  }
  if (!actor.isOwner) return;
  table.querySelectorAll(".twf-dbu-skill-misc-input").forEach(input => {
    input.addEventListener("input", event => {
      const target = event.currentTarget;
      const row = target.closest("tr[data-skill]");
      if (row) updateVisibleSkillBonus(row, skillTraitBonus(actor.system, canonicalSkillKey(target.dataset.skill)), n(target.value), activeAuraSkillPenalty(actor), actor);
    });
    input.addEventListener("change", async event => {
      const target = event.currentTarget;
      const misc = foundry.utils.deepClone(actor.getFlag(MODULE_ID, "skillMiscBonuses") ?? {});
      misc[target.dataset.skill] = n(target.value);
      await actor.setFlag(MODULE_ID, "skillMiscBonuses", misc);
    });
  });
}

const CRAFT_SPECIALTIES = ["Basic Item", "Apparel", "Weapons", "Vehicles", "Custom"];
function craftSpecialties(actor) { return actor.getFlag(MODULE_ID, "craftSpecialties") ?? {}; }
function craftSpecialtyKey(fieldName) {
  const match = String(fieldName ?? "").match(/^system\.progressionRows\.(\d+)\.skill(\d+)$/);
  return match ? `row-${match[1]}-skill-${match[2]}` : String(fieldName ?? "");
}
function activeCraftSpecialties(actor) {
  const saved = craftSpecialties(actor); const result = {};
  for (const [rowIndex, row] of (actor.system.progressionRows ?? []).entries()) for (let slot = 0; slot < 6; slot++) {
    if (row[`skill${slot}`] === "Craft") { const key = craftSpecialtyKey(`system.progressionRows.${rowIndex}.skill${slot}`); result[key] = saved[key] ?? { type: "Basic Item", custom: "" }; }
  }
  return result;
}
function attachCraftSpecialties(root, app) {
  const actor = app.actor;
  root.querySelectorAll(".twf-dbu-craft-progression").forEach(row => row.remove());
  const grouped = new Map();
  root.querySelectorAll(".skill-rank-input").forEach(select => { if (select.value === "Craft") { const row = select.closest("tr"); if (row) grouped.set(row, [...(grouped.get(row) ?? []), select]); } });
  for (const [row, slots] of grouped) {
    const controls = slots.map(select => { const key = craftSpecialtyKey(select.name); const saved = craftSpecialties(actor)[key] ?? { type: "Basic Item", custom: "" }; return `<label class="twf-dbu-craft-slot">Craft specialty <select data-twf-craft-slot="${escapeHTML(key)}">${CRAFT_SPECIALTIES.map(type => `<option value="${type}" ${saved.type === type ? "selected" : ""}>${type}</option>`).join("")}</select><input type="text" data-twf-craft-custom="${escapeHTML(key)}" value="${escapeHTML(saved.custom ?? "")}" placeholder="Custom specialty" ${saved.type === "Custom" ? "" : "hidden"}></label>`; }).join("");
    row.insertAdjacentHTML("afterend", `<tr class="twf-dbu-craft-progression"><td colspan="11"></td><td colspan="6"><div class="twf-dbu-craft-specialty">${controls}</div></td><td></td></tr>`);
  }
  if (!actor.isOwner) return;
  const saveCraftSpecialty = async event => {
    // Catch this on the form's capture phase, before the generic ActorSheet
    // auto-submit can redraw the still-unsaved control.
    event.preventDefault(); event.stopImmediatePropagation();
    const target = event.target; const key = target.dataset.twfCraftSlot ?? target.dataset.twfCraftCustom;
    const values = foundry.utils.deepClone(craftSpecialties(actor)); values[key] = values[key] ?? { type: "Basic Item", custom: "" };
    if (target.dataset.twfCraftSlot) { values[key].type = target.value; target.closest(".twf-dbu-craft-slot")?.querySelector("[data-twf-craft-custom]")?.toggleAttribute("hidden", target.value !== "Custom"); }
    else values[key].custom = target.value;
    await actor.setFlag(MODULE_ID, "craftSpecialties", values);
  };
  const form = root.closest("form") ?? root.querySelector("form") ?? root;
  form.addEventListener("change", event => {
    if (event.target?.matches?.("[data-twf-craft-slot], [data-twf-craft-custom]")) void saveCraftSpecialty(event);
  }, true);
  // Text inputs may be committed by leaving the field without emitting the
  // sheet's normal change event, so save their final value on blur too.
  form.addEventListener("blur", event => {
    if (event.target?.matches?.("[data-twf-craft-custom]")) void saveCraftSpecialty(event);
  }, true);
}

function addCraftSkillRows(root, actor) {
  const base = root.querySelector('.skills-table tbody tr[data-skill="crafting"]');
  if (!base || base.dataset.twfCraftBase) return;
  const counts = {};
  for (const value of Object.values(activeCraftSpecialties(actor))) { const label = value.type === "Custom" ? String(value.custom || "Custom") : value.type; counts[label] = (counts[label] ?? 0) + 1; }
  for (const [specialty, amount] of Object.entries(downtimeBenefits(actor).craftSpecialties)) counts[specialty] = n(counts[specialty]) + amount;
  if (!Object.keys(counts).length) return;
  base.dataset.twfCraftBase = "true"; base.style.display = "none";
  const craftDef = (CONFIG.DBU?.skillsData ?? []).find(skill => skill.id === "crafting"), attribute = craftDef?.attribute ?? "sc", attributeBonus = Math.floor(n(actor.system.attributes?.[attribute]?.score) / 2), gifted = giftedStudentSkillBonus(actor.system);
  for (const [specialty, rank] of Object.entries(counts)) { const row = base.cloneNode(true), baseBonus = attributeBonus + (n(rank) * 2) + gifted; row.style.display = ""; row.dataset.skill = `crafting:${specialty}`; row.querySelector('.skill-name').textContent = `Craft (${specialty})`; row.querySelector('.skill-ranks').textContent = rank; const bonus = row.querySelector(".skill-bonus"); if (bonus) { bonus.textContent = signed(baseBonus); bonus.dataset.twfBaseBonus = String(baseBonus); } row.querySelector('[data-skill]')?.setAttribute('data-skill', `crafting:${specialty}`); base.insertAdjacentElement("afterend", row); }
}

function hasTechniqueLink(technique, linkType) {
  const entries = linkType === "twin" ? technique?.advantages : technique?.disadvantages;
  const name = linkType === "twin" ? "Twin-Linked" : "Dead-Link";
  return (entries ?? []).some(entry => entry?.name === name);
}

function defaultTechniqueLinkRoll(technique, linkType) {
  const entries = linkType === "twin" ? technique?.advantages : technique?.disadvantages;
  const name = linkType === "twin" ? "Twin-Linked" : "Dead-Link";
  const note = (entries ?? []).find(entry => entry?.name === name)?.notes;
  return /^(strike|wound)$/i.test(String(note ?? "")) ? String(note).toLowerCase() : "";
}

function selectedTechniqueLink(actor, technique, linkType) {
  const saved = actor.getFlag(MODULE_ID, "techniqueLinkedRolls") ?? {};
  const techniqueChoices = saved?.[String(technique?.id)];
  // An explicit empty choice means the user intentionally unchecked it; do not
  // silently revive a catalog/default note such as "Strike" in that case.
  if (Object.hasOwn(techniqueChoices ?? {}, linkType)) return techniqueChoices[linkType] ?? "";
  return defaultTechniqueLinkRoll(technique, linkType);
}

async function saveTechniqueLink(actor, techniqueId, linkType, rollType) {
  const saved = foundry.utils.deepClone(actor.getFlag(MODULE_ID, "techniqueLinkedRolls") ?? {});
  const key = String(techniqueId);
  saved[key] = { ...(saved[key] ?? {}), [linkType]: rollType };
  // A selected Combat Roll cannot have both the positive and negative link.
  const other = linkType === "twin" ? "dead" : "twin";
  if (rollType && saved[key][other] === rollType) saved[key][other] = "";
  await actor.setFlag(MODULE_ID, "techniqueLinkedRolls", saved);
}

function linkedRollControls(actor, technique) {
  const controls = [];
  for (const [type, label] of [["dead", "Dead-Link"], ["twin", "Twin-Linked"]]) {
    if (!hasTechniqueLink(technique, type)) continue;
    const selected = selectedTechniqueLink(actor, technique, type);
    controls.push(`<div class="twf-dbu-link-control" data-link-type="${type}"><b>${label}</b><label><input type="checkbox" class="twf-dbu-link-choice" data-technique-id="${technique.id}" data-link-type="${type}" data-roll="strike" ${selected === "strike" ? "checked" : ""}> Strike</label><label><input type="checkbox" class="twf-dbu-link-choice" data-technique-id="${technique.id}" data-link-type="${type}" data-roll="wound" ${selected === "wound" ? "checked" : ""}> Wound</label></div>`);
  }
  return controls.length ? `<div class="twf-dbu-link-controls">${controls.join("")}</div>` : "";
}

function attachTechniqueLinkControls(root, app) {
  const actor = app.actor;
  for (const card of root.querySelectorAll(".signature-technique-card[data-technique-id]")) {
    if (card.querySelector(".twf-dbu-link-controls")) continue;
    const technique = (actor.system.signatureTechniques ?? []).find(entry => String(entry.id) === card.dataset.techniqueId);
    if (!technique) continue;
    const controls = linkedRollControls(actor, technique);
    if (controls) card.querySelector(".tech-combat-section")?.insertAdjacentHTML("beforeend", controls);
  }
  if (!actor.isOwner) return;
  root.querySelectorAll(".twf-dbu-link-choice").forEach(input => input.addEventListener("change", async event => {
    const input = event.currentTarget;
    const { techniqueId, linkType, roll } = input.dataset;
    const next = input.checked ? roll : "";
    // Checkbox appearance, radio behavior: only one Strike/Wound choice per link.
    input.closest(".twf-dbu-link-control")?.querySelectorAll(".twf-dbu-link-choice").forEach(other => { if (other !== input) other.checked = false; });
    // Dead-Link and Twin-Linked cannot both affect the same Combat Roll.
    if (next) root.querySelectorAll(".twf-dbu-link-choice").forEach(other => {
      if (other !== input && other.dataset.techniqueId === techniqueId && other.dataset.roll === roll && other.dataset.linkType !== linkType) other.checked = false;
    });
    await saveTechniqueLink(actor, techniqueId, linkType, next);
  }));
}

function getTrackerSource(sheet, event) {
  const button = event.currentTarget;
  const roundNumber = Number(button.dataset.round);
  const actionIndex = Number(button.dataset.actionIndex);
  const round = (sheet.actor.system.combatTabState?.rounds ?? []).find(entry => entry.roundNumber === roundNumber);
  const action = round?.actions?.[actionIndex];
  if (!action?.source) return { button, roundNumber, actionIndex, round, action, source: null };
  let source = null;
  for (const group of sheet._trackerSourceGroups ?? []) { source = group.sources.find(entry => entry.key === action.source); if (source) break; }
  return { button, roundNumber, actionIndex, round, action, source };
}

async function pairedTechniqueRoll(formula, mode) {
  const first = await new Roll(formula).evaluate();
  const second = await new Roll(formula).evaluate();
  const useFirst = mode === "twin" ? first.total >= second.total : first.total <= second.total;
  return { roll: useFirst ? first : second, other: useFirst ? second : first };
}

async function rollLinkedTechniqueAttack(sheet, event, source, links) {
  event.preventDefault();
  const actor = sheet.actor;
  const { action } = getTrackerSource(sheet, event);
  if (!action || action.type !== "attack" || !action.source) {
    ui.notifications.warn("Select an attack source first.");
    return;
  }
  const wager = Math.max(0, Number(action.kiWager) || 0);
  const combatState = actor.system.combatTabState ?? {};
  const attackNumber = (Number(combatState.roundAttackCount) || 0) + 1;
  const dimOffense = Math.max(0, attackNumber - 3) * (actor.system.baseTier || 1);
  await actor.update({ "system.combatTabState.roundAttackCount": attackNumber, "system.tracking.diminishingOffense": Math.max(0, attackNumber - 3) });
  const strikeFormula = dimOffense ? `${source.strikeFormula || "1d10"}-${dimOffense}` : (source.strikeFormula || "1d10");
  const woundFormula = wager ? `${source.woundFormula || "1d10"}+${wager}` : (source.woundFormula || "1d10");
  // The system currently makes one primary Strike roll. Combination and Rapid Fire
  // do not create extra roll objects here, so Twin-Linked properly applies to that
  // primary roll and has no additional rolls to affect.
  const strikePair = links.strike ? await pairedTechniqueRoll(strikeFormula, links.strike) : null;
  const woundPair = links.wound ? await pairedTechniqueRoll(woundFormula, links.wound) : null;
  const strikeRoll = strikePair?.roll ?? await new Roll(strikeFormula).evaluate();
  const woundRoll = woundPair?.roll ?? await new Roll(woundFormula).evaluate();
  const consumed = actor.system.combatTabState?.activeTempEffects ?? [];
  if (consumed.some(effect => effect.duration === "nextAttack")) await actor.update({ "system.combatTabState.activeTempEffects": consumed.filter(effect => effect.duration !== "nextAttack") });
  const strikeNatural = strikeRoll.dice[0]?.results?.find(result => result.active !== false)?.result ?? strikeRoll.dice[0]?.results?.[0]?.result ?? "?";
  const woundNatural = woundRoll.dice[0]?.results?.find(result => result.active !== false)?.result ?? woundRoll.dice[0]?.results?.[0]?.result ?? "?";
  const strikeCT = source.strikeCT || 10, woundCT = source.woundCT || 10;
  const criticalFormula = sheet._critExtraFormula(actor.system.tier || 1), botchPenalty = 2 * (actor.system.baseTier || 1);
  const strikeCrit = strikeNatural !== "?" && strikeNatural >= strikeCT, woundCrit = woundNatural !== "?" && woundNatural >= woundCT;
  const strikeBotch = strikeNatural === 1, woundBotch = woundNatural === 1;
  const strikeCritRoll = strikeCrit ? await new Roll(criticalFormula).evaluate() : null;
  const woundCritRoll = woundCrit ? await new Roll(criticalFormula).evaluate() : null;
  const strikeTotal = strikeRoll.total + (strikeCritRoll?.total || 0) - (strikeBotch ? botchPenalty : 0);
  const woundTotal = woundRoll.total + (woundCritRoll?.total || 0) - (woundBotch ? botchPenalty : 0);
  const tag = roll => `<span class="dbu-crit">CRIT! +${criticalFormula}: ${roll.total}</span>`;
  const botch = () => `<span class="dbu-botch">BOTCH -${botchPenalty}</span>`;
  const linkedResults = [
    ["strike", links.strike, strikePair],
    ["wound", links.wound, woundPair]
  ].filter(([, mode, pair]) => mode && pair);
  const linkDetail = linkedResults.map(([rollType, mode, pair]) => {
    const label = `${mode === "twin" ? "TWIN-LINKED" : "DEAD-LINK"} ${rollType.toUpperCase()}`;
    return `<div class="dbu-attack-buffs"><strong>${label}:</strong> rolled <b>${pair.roll.total}</b> and <b>${pair.other.total}</b>; used the ${mode === "twin" ? "higher" : "lower"} Dice Score.</div>`;
  }).join("");
  const linkTags = linkedResults.map(([rollType, mode]) => `<span class="dbu-attack-buff">${mode === "twin" ? "TWIN-LINKED" : "DEAD-LINK"} ${rollType.toUpperCase()}</span>`).join("");
  const activeBuffs = (source.activeBuffs ?? []).map(buff => `<span class="dbu-attack-buff"${buff.tooltip ? ` title="${escapeHTML(buff.tooltip)}"` : ""}>${escapeHTML(buff.name)}</span>`).join("");
  const buffs = activeBuffs || linkTags ? `<div class="dbu-attack-buffs"><strong>Active when rolled:</strong> ${activeBuffs}${linkTags}</div>` : "";
  const strikeTag = strikeCritRoll ? tag(strikeCritRoll) : (strikeBotch ? botch() : "");
  const woundTag = woundCritRoll ? tag(woundCritRoll) : (woundBotch ? botch() : "");
  const attackBadge = `<span class="dbu-action-count" title="Attacking Maneuvers this round — Diminishing Offense from the 4th onward">ATK ${attackNumber}</span>`;
  const hidden = `<div class="dbu-attack-roll dbu-attack-unrevealed" data-actor-id="${actor.id}"><h3 class="dbu-attack-title"><span class="dbu-card-title-text">${escapeHTML(actor.name)} — ${escapeHTML(source.name)}</span>${attackBadge}</h3><div class="dbu-card-body"><div class="dbu-roll-row"><span class="dbu-roll-label">Strike</span><span class="dbu-hidden-val"><i class="fas fa-eye-slash"></i>&nbsp;???</span></div><div class="dbu-roll-row"><span class="dbu-roll-label">Wound</span><span class="dbu-hidden-val"><i class="fas fa-eye-slash"></i>&nbsp;???</span></div><div class="dbu-attack-actions"><button type="button" class="dbu-reveal-btn" data-dbu-reveal data-actor-id="${actor.id}"><i class="fas fa-eye"></i> REVEAL</button></div></div></div>`;
  const totalPay = (source.kiCost || 0) + wager;
  const payParts = [];
  if (source.kiCost > 0) payParts.push(`Ki Cost (${source.kiCost} KP)`);
  if (wager > 0) payParts.push(`Ki Wager (${wager} KP)`);
  const pay = totalPay ? `<div class="dbu-attack-actions"><button type="button" class="dbu-pay-btn" data-dbu-pay="combined" data-actor-id="${actor.id}" data-amount="${totalPay}"><i class="fas fa-fire"></i> Pay ${payParts.join(" + ")}</button></div>` : "";
  const dimOffenseLine = dimOffense > 0 ? `<div class="dbu-penalty-line"><i class="fas fa-angle-double-down"></i> Diminishing Offense −${dimOffense} Strike <span class="dbu-penalty-why">attack #${attackNumber} this round</span></div>` : "";
  const meta = [`${source.foundation || ""}${source.profile ? ` / ${source.profile}` : ""}`, source.damageCat, source.energyCharges ? `EC ${source.energyCharges}` : "", `Cost ${source.kiCost || 0} KP`, wager ? `Wager ${wager} KP` : ""].filter(Boolean).map(value => `<span class="dbu-meta-chip">${escapeHTML(value)}</span>`).join("");
  const revealed = `<div class="dbu-attack-roll" data-actor-id="${actor.id}"><h3 class="dbu-attack-title"><span class="dbu-card-title-text">${escapeHTML(actor.name)} — ${escapeHTML(source.name)}</span>${attackBadge}</h3><div class="dbu-card-body"><div class="dbu-attack-meta">${meta}</div>${buffs}${linkDetail}${dimOffenseLine}<div class="dbu-roll-row"><span class="dbu-roll-label">Strike</span><span class="dbu-roll-main"><code class="dbu-roll-formula">${escapeHTML(strikeFormula)}</code><span class="dbu-roll-sub">Nat ${strikeNatural} · CT ${strikeCT}+</span>${strikeTag}</span><span class="dbu-roll-total">${strikeTotal}</span></div><div class="dbu-roll-row"><span class="dbu-roll-label">Wound</span><span class="dbu-roll-main"><code class="dbu-roll-formula">${escapeHTML(woundFormula)}</code><span class="dbu-roll-sub">Nat ${woundNatural} · CT ${woundCT}+${wager ? ` · Wager +${wager}` : ""}</span>${woundTag}</span><span class="dbu-roll-total">${woundTotal}</span></div>${pay}</div></div>`;
  await ChatMessage.create({ speaker: ChatMessage.getSpeaker({ actor }), content: hidden, flags: { "DBU-MRR-OLD": { attackReveal: { revealed: false, actorId: actor.id, kiCost: source.kiCost || 0, wager, revealedHtml: revealed, foundation: source.foundation || "", profile: source.profile || "", attackName: source.name || "", strikeTotal, woundTotal, strikeRollData: strikeRoll.toJSON(), woundRollData: woundRoll.toJSON(), strikeCritRollData: strikeCritRoll?.toJSON() ?? null, woundCritRollData: woundCritRoll?.toJSON() ?? null } } } });
}

function skillGroupBuffName(attribute) {
  return { ag: "Agility Skills", fo: "Force Skills", sc: "Scholarship Skills", in: "Insight Skills", ma: "Magic Skills", pe: "Personality Skills" }[attribute] ?? "";
}

async function rollSkillAsDBUCard(sheet, event) {
  event.preventDefault();
  const skillKey = event.currentTarget.dataset.skill;
  if (!skillKey) return;
  const actor = sheet.actor;
  const system = actor.system;
  const craftSpecialty = skillKey.startsWith("crafting:") ? skillKey.slice(9) : "";
  const baseSkillKey = canonicalSkillKey(skillKey);
  const skillDef = (CONFIG.DBU?.skillsData ?? []).find(skill => skill.id === baseSkillKey);
  const skillName = craftSpecialty ? `Craft (${craftSpecialty})` : (skillDef?.name ?? skillKey);
  const attribute = skillDef?.attribute ?? "ag";
  let rank = craftSpecialty ? Object.values(activeCraftSpecialties(actor)).filter(value => (value.type === "Custom" ? String(value.custom || "Custom") : value.type) === craftSpecialty).length + downtimeCraftSpecialtyRanks(actor, craftSpecialty) : (system.skills?.[skillKey]?.rank ?? system.skills?.[skillKey] ?? 0);
  if (baseSkillKey === "crafting" && hasPassiveText(system, /may use the skill bonus of that specialization for any craft skill check/i)) {
    const counts = {}; for (const value of Object.values(activeCraftSpecialties(actor))) { const label = value.type === "Custom" ? String(value.custom || "Custom") : value.type; counts[label] = (counts[label] ?? 0) + 1; } rank = Math.max(rank, ...Object.values(counts).map(n), 0);
  }
  const score = system.attributes?.[attribute]?.score ?? 0;
  const equipment = Number(system.equipmentFlags?.skillBonuses?.[skillKey]) || 0;
  const passive = passiveRollBonuses(system);
  const custom = Number(actor._getBuffTotal?.(system, skillName)) || 0;
  const group = Number(actor._getBuffTotal?.(system, skillGroupBuffName(attribute))) || 0;
  let bonus = Math.floor(score / 2) + (Number(rank) || 0) * 2 + giftedStudentSkillBonus(system) + equipment + custom + group;
  let viaName = "";
  const fusion = system.fusion ?? {};
  if (fusion.isFusion && fusion.type === "one-sided-absorption") {
    for (const suppressedId of fusion.suppressedCharacterIds ?? []) {
      const suppressed = game.actors?.get(suppressedId);
      if (!suppressed) continue;
      const suppressedRank = suppressed.system.skills?.[skillKey]?.rank ?? suppressed.system.skills?.[skillKey] ?? 0;
      const suppressedScore = suppressed.system.attributes?.[attribute]?.score ?? 0;
      const suppressedEquipment = Number(suppressed.system.equipmentFlags?.skillBonuses?.[skillKey]) || 0;
      const suppressedBonus = Math.floor(suppressedScore / 2) + (Number(suppressedRank) || 0) * 2 + suppressedEquipment;
      if (suppressedBonus > bonus) { bonus = suppressedBonus; viaName = suppressed.name; }
    }
  }
  const traitBonus = skillTraitBonus(system, baseSkillKey);
  const miscBonus = skillMiscBonus(actor, skillKey);
  const naturalBonus = naturalSkillBonus(system, baseSkillKey);
  const distractingAuraPenalty = activeAuraSkillPenalty(actor);
  bonus += traitBonus + miscBonus - distractingAuraPenalty;
  const uniquePassives = simpleUniquePassiveBonuses(system);
  const criticalTarget = clampCriticalTarget(10 - passive.skillCT - (skillKey === "perception" ? passive.perceptionSkillCT : 0) - (baseSkillKey === "performance" ? uniquePassives.performanceCT : 0));
  const roll = new Roll(`1d10 + ${bonus}`);
  await roll.evaluate();
  const rawNatural = roll.dice[0]?.results?.[0]?.result ?? 0;
  // A Natural Result is still a face of the Base Die: bonuses can move it,
  // but never outside 1–10. Keep the applied amount for the displayed total.
  const natural = Math.max(1, Math.min(10, rawNatural + naturalBonus));
  const appliedNaturalBonus = natural - rawNatural;
  const tier = system.tier || 1;
  const baseTier = system.baseTier || 1;
  const critical = natural >= criticalTarget;
  const botch = natural === 1;
  const criticalFormula = "1d4";
  const criticalRoll = critical ? await new Roll(criticalFormula).evaluate() : null;
  const botchPenalty = 2;
  const total = roll.total + appliedNaturalBonus + (criticalRoll?.total || 0) - (botch ? botchPenalty : 0);
  const tags = criticalRoll ? `<span class="dbu-crit">CRIT! +${criticalFormula}: ${criticalRoll.total}</span>` : (botch ? `<span class="dbu-botch">BOTCH -${botchPenalty}</span>` : "");
  const bonusDetails = [`Rank +${Number(rank) * 2}`, `${attribute.toUpperCase()} +${Math.floor(score / 2)}`];
  if (traitBonus) bonusDetails.push(`Traits ${signed(traitBonus)}`);
  if (miscBonus) bonusDetails.push(`Misc ${signed(miscBonus)}`);
  if (distractingAuraPenalty) bonusDetails.push(`Distracting Aura -${distractingAuraPenalty}`);
  if (naturalBonus) bonusDetails.push(`Natural ${signed(naturalBonus)}`);
  if (custom) bonusDetails.push(`Buff +${custom}`);
  if (group) bonusDetails.push(`Group +${group}`);
  if (equipment) bonusDetails.push(`Equipment +${equipment}`);
  const cardName = `${actor.name} — ${skillName}${viaName ? ` (via ${viaName})` : ""}`;
  const content = `<div class="dbu-attack-roll dbu-skill-roll"><h3 class="dbu-attack-title"><span class="dbu-card-title-text">${escapeHTML(cardName)}</span><span class="dbu-action-count">SKILL</span></h3><div class="dbu-card-body"><div class="dbu-attack-meta"><span class="dbu-meta-chip">${escapeHTML(attribute.toUpperCase())} SKILL</span><span class="dbu-meta-chip">BONUS +${bonus}</span></div><div class="dbu-roll-row"><span class="dbu-roll-label">Check</span><span class="dbu-roll-main"><code class="dbu-roll-formula">1d10+${bonus}</code><span class="dbu-roll-sub">Nat ${natural} · CT ${criticalTarget}+ · ${bonusDetails.map(escapeHTML).join(" · ")}</span>${tags}</span><span class="dbu-roll-total">${total}</span></div></div></div>`;
  await ChatMessage.create({ speaker: ChatMessage.getSpeaker({ actor }), content, rolls: [roll, ...(criticalRoll ? [criticalRoll] : [])] });
  if (game.dice3d) {
    try { await game.dice3d.showForRoll(roll, game.user, true); if (criticalRoll) await game.dice3d.showForRoll(criticalRoll, game.user, true); } catch (error) { /* Dice So Nice is optional. */ }
  }
}

// DBU prepares Alternate Sight's Dodge Natural Result bonus but evaluates the
// tracker card's critical/botch state from the unmodified die. Keep the native
// card structure while evaluating and displaying the adjusted Natural Result.
async function rollDodgeWithNaturalBonus(sheet, event) {
  event.preventDefault();
  const bonus = n(sheet.actor.system._bestialDodgeNaturalBonus);
  if (!bonus) return sheet._onRollTrackerDodge(event);
  const td = sheet._trackerDodge || { formula: "1d10", ct: 10 };
  const system = sheet.actor.system, tier = system.tier || 1, baseTier = system.baseTier || 1;
  const combat = system.combatTabState || {}, dodgeNumber = n(combat.roundDodgeCount) + 1;
  const perStack = Math.ceil(baseTier / 2), diminishingPenalty = (dodgeNumber - 1) * perStack;
  await sheet.actor.update({ "system.combatTabState.roundDodgeCount": dodgeNumber, "system.tracking.diminishingDefense": dodgeNumber - 1 });
  const formula = diminishingPenalty > 0 ? `${td.formula}-${diminishingPenalty}` : td.formula;
  const roll = await new Roll(formula).evaluate();
  const rawNatural = n(roll.dice[0]?.results?.[0]?.result);
  const natural = Math.max(1, Math.min(10, rawNatural + bonus));
  const applied = natural - rawNatural, critical = natural >= n(td.ct), botch = natural === 1;
  const criticalRoll = critical ? await new Roll(sheet._critExtraFormula(tier)).evaluate() : null;
  const botchPenalty = 2 * baseTier, total = roll.total + applied + n(criticalRoll?.total) - (botch ? botchPenalty : 0);
  const tag = criticalRoll ? ` <span class="dbu-crit">CRIT! +${criticalRoll.formula}: ${criticalRoll.total}</span>` : (botch ? ` <span class="dbu-botch">BOTCH -${botchPenalty}</span>` : "");
  const count = `<span class="dbu-action-count" title="Dodges this round — Diminishing Defense from the 2nd onward">DGE ${dodgeNumber}</span>`;
  const diminishing = diminishingPenalty > 0 ? `<div class="dbu-penalty-line"><i class="fas fa-angle-double-down"></i> Diminishing Defense −${diminishingPenalty} DV <span class="dbu-penalty-why">${dodgeNumber - 1} prior attack${dodgeNumber - 1 !== 1 ? "s" : ""} × ${perStack}</span></div>` : "";
  const naturalNote = applied ? `Nat ${rawNatural} + ${applied} = ${natural}` : `Nat ${natural}`;
  const flavor = `<div class="dbu-attack-roll dbu-dodge-card" data-actor-id="${sheet.actor.id}"><h3 class="dbu-attack-title"><span class="dbu-card-title-text">${escapeHTML(sheet.actor.name)} — Dodge</span>${count}</h3><div class="dbu-card-body">${diminishing}<div class="dbu-roll-row"><span class="dbu-roll-label">Dodge</span><span class="dbu-roll-main"><code class="dbu-roll-formula">${escapeHTML(formula)}</code><span class="dbu-roll-sub">${naturalNote} · CT ${td.ct}+ · Alternate Sight</span>${tag}</span><span class="dbu-roll-total">${total}</span></div></div></div>`;
  await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor: sheet.actor }), flavor });
  if (criticalRoll && game.dice3d) {
    try { game.dice3d.showForRoll(criticalRoll, game.user, true); } catch (_error) { /* optional Dice So Nice */ }
  }
}

// Only a current Skill Improvement may contribute row TP. This also makes
// existing characters safe if a prior edit left the old visible default TP on
// a row which is now a Talent, Attribute Addition, or Character Perk.
function staleNonSkillImprovementTP(system) {
  const currentLevel = n(system?.level) || 1;
  return (system?.progressionRows ?? []).reduce((total, row) => {
    if (n(row?.level) > currentLevel || row?.perkType === "skill_improvement" || row?.perkType === "racial_stats") return total;
    return total + n(row?.tp);
  }, 0);
}

async function patchSheet() {
  const route = foundry.utils.getRoute(`systems/${SYSTEM_ID}/module/sheets/character-sheet.mjs`); const { DBUCharacterSheet } = await import(route); const proto = DBUCharacterSheet.prototype;
  // A rendered Skill Improvement shows its default TP (25 at Level 1), and
  // the base sheet can persist that display value when its perk is changed.
  // Clear it during the same submission, before native row merging restores
  // hidden fields from the old Skill Improvement row.
  wrap(proto, "_updateObject", function (original, event, formData) {
    for (const [field, perkType] of Object.entries(formData ?? {})) {
      const match = field.match(/^system\.progressionRows\.(\d+)\.perkType$/);
      if (match && perkType !== "skill_improvement") formData[`system.progressionRows.${match[1]}.tp`] = null;
    }
    return original(event, formData);
  });
  wrap(proto, "_calcTechTPCost", function (_original, tech) { return Math.max(0, signatureTPBeforeFree(tech) - n(tech?.freeTP)); });
  wrap(proto, "_calcAuraTPCost", function (_original, aura) { let total = 15; for (const advantage of aura?.advantages ?? []) total += correctedAuraTP(advantage, "advantages"); for (const disadvantage of aura?.disadvantages ?? []) total += correctedAuraTP(disadvantage, "disadvantages"); return Math.max(10, total - n(aura?.freeTP)); });
  wrap(proto, "_prepareAurasData", function (original, context, system) { const result = original(context, system); const targets = downtimeBenefits(this.actor).tpMaxTargets; for (const aura of context.signatureAuras ?? []) { for (const advantage of aura.advantages ?? []) advantage.tpCost = correctedAuraTP(advantage, "advantages"); for (const disadvantage of aura.disadvantages ?? []) disadvantage.tpCost = correctedAuraTP(disadvantage, "disadvantages"); aura.tpMax = n(aura.tpMax) + n(targets[`aura:${aura.id}`]); } return result; });
  wrap(proto, "_prepareProgressionData", function (original, context, system) {
    const result = original(context, system);
    const staleTP = staleNonSkillImprovementTP(system);
    if (staleTP) {
      context.totalTP = n(context.totalTP) - staleTP;
      system.totalTP = context.totalTP;
    }
    const rapidBonus = rapidLearnerTP(system);
    const downtimeBonus = downtimeBenefits(this.actor).techniquePoints;
    if (rapidBonus || downtimeBonus) {
      context.totalTP = n(context.totalTP) + rapidBonus + downtimeBonus;
      system.totalTP = context.totalTP;
    }
    context.rapidLearnerTP = rapidBonus;
    context.downtimeTP = downtimeBonus;
    return result;
  });
  wrap(proto, "_prepareDowntimeData", function (original, context, system) {
    const result = original(context, system);
    // The system renders a single Undo button once an activity is used, even
    // though Mentor / Deep Focus expressly permit another use this period.
    context.twfDowntime = downtimeBenefits(this.actor);
    return result;
  });
  for (const method of ["_calcTechStrike", "_calcTechWound"]) wrap(proto, method, function (original, tech, system, tier) {
    const normalizedTech = hasMF(tech) && String(tech.profile ?? "").startsWith(MF_PREFIX)
      ? { ...tech, profile: nativeProfile(tech) } : tech;
    const applyShapeshiftWeapon = result => {
      const bonuses = shapeshiftWeaponTechniqueBonuses(normalizedTech, system);
      if (!bonuses || !result?.formula) return result;
      return { ...result, formula: method === "_calcTechStrike" ? appendFormulaExtras(result.formula, bonuses.strike) : appendFormulaExtras(result.formula, bonuses.wound, bonuses.woundDice) };
    };
    if (method === "_calcTechWound" && normalizedTech.foundation === "Magic" && hasPassiveText(system, /increase the wound rolls of your magic attacks by\s*2\(t\)/i)) {
      system = { ...system, aptitudes: { ...system.aptitudes, woundBuffTotal: n(system.aptitudes?.woundBuffTotal) + (2 * (tier || 1)) } };
    }
    // The system prepares Wound (Energy) and Wound (Magic), but its signature
    // technique formula only consumed the global Wound (All) bucket.
    if (method === "_calcTechWound") {
      const specificWound = normalizedTech.foundation === "Energy" ? n(system.aptitudes?.woundEnergy)
        : normalizedTech.foundation === "Magic" ? n(system.aptitudes?.woundMagic) : 0;
      if (specificWound) {
        const woundSystem = { ...system, aptitudes: { ...system.aptitudes, woundBuffTotal: n(system.aptitudes?.woundBuffTotal) + specificWound } };
        return applyShapeshiftWeapon(applyMaximumChargeWoundResult(original(normalizedTech, woundSystem, tier), normalizedTech, tier));
      }
    }
    const result = original(normalizedTech, system, tier);
    return applyShapeshiftWeapon(method === "_calcTechWound" ? applyMaximumChargeWoundResult(result, normalizedTech, tier) : result);
  });
  wrap(proto, "_prepareTechniquesData", function (original, context, system) {
    const result = original(context, system);
    const staleTP = staleNonSkillImprovementTP(system), rapidTP = rapidLearnerTP(system);
    if (staleTP || rapidTP) {
      context.tpTotal = n(context.tpTotal) - staleTP + rapidTP;
      context.tpRemaining = n(context.tpRemaining) - staleTP + rapidTP;
    }
    const profileData = CONFIG.DBU?.profileData ?? {}, profileCosts = CONFIG.DBU?.profileKpCosts ?? {};
    const targets = downtimeBenefits(this.actor).tpMaxTargets;
    for (const tech of context.signatureTechniques ?? []) {
      // The base sheet persists a TP total on each selected row. Recalculate it
      // here as well, so older characters display and use the authoritative
      // rank costs without requiring a destructive world-data migration.
      for (const advantage of tech.advantages ?? []) advantage.tpCost = correctedTechniqueTP(advantage, "advantages");
      for (const disadvantage of tech.disadvantages ?? []) disadvantage.tpCost = correctedTechniqueTP(disadvantage, "disadvantages");
      tech.tpMax = n(tech.tpMax) + n(targets[`tech:${tech.id}`]);
      if (hasMF(tech)) tech.availableProfiles = [...new Set([...(tech.availableProfiles ?? []), ...ENERGY_PROFILES.map(profile => `${MF_PREFIX}${profile}`)])];
      const tier = Math.max(1, n(system.tier));
      const energyReduction = energyControlReduction(this.actor, "tech", tech.id);
      const shapeshiftWeapon = shapeshiftWeaponTechniqueBonuses(tech, system);
      const kp = signatureKPBreakdown(tech, profileCosts, energyReduction.total / tier);
      tech.profileBaseKP = kp.profileBaseKP;
      tech.kpCost = kp.kpCost;
      // This field is the visible reduction total in the native sheet. It is
      // intentionally the absolute TP granted by selected Disadvantages. The
      // final KP calculation below remains rules-correct: those TP reductions
      // are already represented in kpCost's one-fifth TP component and are not
      // subtracted a second time from finalKP.
      tech.kpReduction = officialDisadvantageTP(tech);
      tech.appliedKPReduction = kp.kpReduction;
      tech.kpIncrease = kp.kpIncrease;
      tech.finalKP = Math.max(0, kp.finalKP - n(shapeshiftWeapon?.kpReduction));
      tech.maintenanceKP = Math.ceil(tech.finalKP / 2);
      tech.kpActualTP = kp.actualTP;
      tech.kpMinimum = kp.minimumKP;
      tech.kpReductionDetails = { profile: kp.profileReduction, disadvantages: kp.disadvantageReduction, energyControl: energyReduction.selected / tier, techniqueMaster: energyReduction.techniqueMaster / tier, shapeshiftWeapon: n(shapeshiftWeapon?.kpReduction), inefficiency: kp.kpIncrease };
      if (profileData[kp.profile]) tech.profileInfo = { ...profileData[kp.profile], kpCost: kp.profileBaseKP };
    }
    return result;
  });
  wrap(proto, "_prepareCombatData", function (original, context, system) {
    const result = original(context, system);
    appendShapeshiftWeaponrySources(this, context, system);
    return result;
  });
  wrap(proto, "_calcCombatCTs", function (original, system, details = {}) { const result = original(system, details); const passive = passiveRollBonuses(system); if (["Energy", "Magic"].includes(details.foundation)) result.strikeCT = clampCriticalTarget(result.strikeCT - passive.energyMagicStrikeCT); return result; });
  wrap(proto, "_calcTechCT", function (original, tech, system) { const shapeshiftWeapon = shapeshiftWeaponTechniqueBonuses(tech, system); const result = original(shapeshiftWeapon ? { ...tech, isWeapon: true } : tech, system); const reduction = passiveRollBonuses(system).signatureCT; if (reduction) { result.strikeCT = clampCriticalTarget(result.strikeCT - reduction); result.woundCT = clampCriticalTarget(result.woundCT - reduction); result.notes = [...(result.notes ?? []), `Racial Trait: Signature Technique CT -${reduction}`]; } if (talentSelection(this.actor, "archetypeFocus") === tech.foundation && hasPassiveText(system, /select a foundation\. decrease the critical target/i)) { result.strikeCT = clampCriticalTarget(result.strikeCT - 1); result.woundCT = clampCriticalTarget(result.woundCT - 1); } if (shapeshiftWeapon?.strikeCT) { result.strikeCT = clampCriticalTarget(result.strikeCT - shapeshiftWeapon.strikeCT); result.notes = [...(result.notes ?? []), "Shapeshift Weapon: Targeting System Natural Strike +1"]; } return result; });
  wrap(proto, "_onRollSkill", function (_original, event) { return rollSkillAsDBUCard(this, event); });
  wrap(proto, "_onTfStressTest", async function (original, event) {
    const bonuses = downtimeBenefits(this.actor), target = bonuses.stressNaturalTransforms.at(-1);
    if (!Number.isInteger(target)) return original(event);
    event.preventDefault();
    const system = this.actor.system, stressBonus = this._getStressBonus(), required = n(system.transformationRules?.combinedStressTest), equipment = n(system.equipmentFlags?.stressTestDiceBonus);
    const roll = await new Roll("1d10 + 1 + @bonus", { bonus: stressBonus + equipment }).evaluate();
    const raw = n(roll.dice[0]?.results?.[0]?.result), natural = Math.min(10, raw + 1), total = roll.total + (natural - raw), success = !required || total >= required;
    const form = system.transformations?.[target]?.name || "selected Transformation", note = `Training Partner: ${form} (+1 Natural Result)`;
    await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor: this.actor }), flavor: `<div style="font-size:.9rem"><b><i class="fas fa-dice-d20"></i> Stress Test</b><br>Roll: <b>${total}</b> (Nat ${raw} + 1 = ${natural}; 1d10+1 + ${stressBonus} Stress Bonus${equipment ? ` + ${equipment} Equipment` : ""})<br><em>${escapeHTML(note)}</em>${required ? `<br>Required: <b>${required}</b>` : ""}<br><span style="color:${success ? "#4caf50" : "#e94560"};font-weight:bold">${success ? "✓ Success!" : "✗ Failed — Stress Exhaustion!"}</span></div>` });
  });
  wrap(proto, "_onDtStartPeriod", async function (original, event) {
    const result = await original(event);
    const state = downtimeLedger(this.actor);
    state.currentPeriodId = foundry.utils.randomID();
    await saveDowntimeLedger(this.actor, state);
    return result;
  });
  wrap(proto, "_onDtUseActivity", async function (original, event) {
    const activity = event?.currentTarget?.dataset?.activityId;
    const before = [...(this.actor.system.downtime?.currentPeriod?.activitiesUsed ?? [])].length;
    const result = await original(event);
    if (!activity || [...(this.actor.system.downtime?.currentPeriod?.activitiesUsed ?? [])].length <= before) return result;
    const state = downtimeLedger(this.actor);
    state.currentPeriodId ??= foundry.utils.randomID();
    state.entries.push(newDowntimeEntry(state.currentPeriodId, "activity", activity));
    await saveDowntimeLedger(this.actor, state);
    return result;
  });
  wrap(proto, "_onDtUndoActivity", async function (original, event) {
    const activity = event?.currentTarget?.dataset?.activityId;
    const result = await original(event);
    if (!activity) return result;
    const state = downtimeLedger(this.actor), periodId = state.currentPeriodId;
    const index = state.entries.map((entry, i) => ({ entry, i })).filter(({ entry }) => entry.periodId === periodId && entry.kind === "activity" && entry.activity === activity).at(-1)?.i;
    if (Number.isInteger(index)) { state.entries.splice(index, 1); await saveDowntimeLedger(this.actor, state); }
    return result;
  });
  wrap(proto, "_onDtToggleModifier", async function (original, event) {
    const modifier = event?.currentTarget?.dataset?.modifierId, checked = !!event?.currentTarget?.checked;
    const result = await original(event);
    if (!modifier) return result;
    const state = downtimeLedger(this.actor); state.currentPeriodId ??= foundry.utils.randomID();
    if (checked && (this.actor.system.downtime?.currentPeriod?.modifiersUsed ?? []).includes(modifier)) state.entries.push(newDowntimeEntry(state.currentPeriodId, "modifier", modifier));
    else state.entries = state.entries.filter(entry => !(entry.periodId === state.currentPeriodId && entry.kind === "modifier" && entry.activity === modifier));
    await saveDowntimeLedger(this.actor, state);
    return result;
  });
  wrap(proto, "_onDtCancelPeriod", async function (original, event) {
    const periodId = downtimeLedger(this.actor).currentPeriodId;
    const result = await original(event);
    if (!this.actor.system.downtime?.currentPeriod?.active && periodId) { const state = downtimeLedger(this.actor); state.entries = state.entries.filter(entry => entry.periodId !== periodId); state.currentPeriodId = null; await saveDowntimeLedger(this.actor, state); }
    return result;
  });
  wrap(proto, "_onDtEndPeriod", async function (original, event) {
    const state = downtimeLedger(this.actor), periodId = state.currentPeriodId;
    const result = await original(event);
    if (!this.actor.system.downtime?.currentPeriod?.active && periodId) { state.historyPeriods.unshift(periodId); state.currentPeriodId = null; await saveDowntimeLedger(this.actor, state); }
    return result;
  });
  wrap(proto, "_onDtDeleteHistory", async function (original, event) {
    const index = Number(event?.currentTarget?.dataset?.historyIndex), state = downtimeLedger(this.actor), periodId = state.historyPeriods[index];
    const result = await original(event);
    if (Number.isInteger(index) && periodId) { state.historyPeriods.splice(index, 1); state.entries = state.entries.filter(entry => entry.periodId !== periodId); await saveDowntimeLedger(this.actor, state); }
    return result;
  });
  wrap(proto, "_onNewEncounter", async function (original, event) {
    const result = await original(event);
    const state = downtimeLedger(this.actor); let changed = false;
    for (const entry of state.entries) if (entry.activity === "strenuous" && entry.complete && n(entry.options?.encountersRemaining) > 0) { entry.options.encountersRemaining--; changed = true; }
    if (changed) await saveDowntimeLedger(this.actor, state);
    return result;
  });
  wrap(proto, "_onToggleAura", async function (original, event) {
    const auraId = Number(event?.currentTarget?.dataset?.auraId);
    const aura = (this.actor.system.signatureAuras ?? []).find(entry => entry.id === auraId);
    const activating = !!aura && !aura.active;
    if (activating && auraHasEntry(aura, "disadvantages", "Base Aura") && isCoreTransformationActive(this.actor.system)) {
      event.preventDefault();
      ui.notifications.error("Base Aura cannot be activated while an Alternate Form, Legendary Form, or Transcendent Enhancement is active.");
      return;
    }
    const leavingBurnoutAuras = (this.actor.system.signatureAuras ?? []).filter(entry => entry.active && auraHasEntry(entry, "disadvantages", "Burnout"));
    await original(event);
    if (!leavingBurnoutAuras.length) return;
    const conditions = foundry.utils.deepClone(this.actor.system.conditions ?? []);
    const fatigued = conditions.find(condition => condition.id === "fatigued");
    if (fatigued) { fatigued.active = true; fatigued.stacks = Math.max(1, n(fatigued.stacks)); }
    else conditions.push({ id: "fatigued", active: true, stacks: 1 });
    await this.actor.update({ "system.conditions": conditions });
    ui.notifications.warn(`${this.actor.name} leaves a Burnout Aura and gains Fatigued.`);
  });
  wrap(proto, "_onRollTrackerAttack", function (original, event) {
    const { source } = getTrackerSource(this, event);
    if (!source || !String(source.key ?? "").startsWith("tech_")) return original(event);
    if (auraHasEntry(this.actor._getActiveAura?.(this.actor.system), "disadvantages", "Harsh Focus")) {
      event.preventDefault();
      ui.notifications.error("Harsh Focus prevents Signature Techniques while this Aura is active.");
      return;
    }
    const techniqueId = String(source.key).slice(5);
    const technique = (this.actor.system.signatureTechniques ?? []).find(entry => String(entry.id) === techniqueId);
    if (!technique) return original(event);
    const links = {};
    const twinRoll = hasTechniqueLink(technique, "twin") ? selectedTechniqueLink(this.actor, technique, "twin") : "";
    const deadRoll = hasTechniqueLink(technique, "dead") ? selectedTechniqueLink(this.actor, technique, "dead") : "";
    if (twinRoll) links[twinRoll] = "twin";
    // A legacy sheet might retain an invalid choice for both on one roll; keep the
    // positive link and ignore the conflicting negative choice until it is corrected.
    if (deadRoll && !links[deadRoll]) links[deadRoll] = "dead";
    return Object.keys(links).length ? rollLinkedTechniqueAttack(this, event, source, links) : original(event);
  });
  wrap(proto, "_onRollTrackerDodge", function (original, event) {
    if (!n(this.actor.system._bestialDodgeNaturalBonus)) return original(event);
    // Call the module implementation directly to avoid re-entering this wrapper.
    return rollDodgeWithNaturalBonus(this, event);
  });
  wrap(proto, "_onViewTransformationTraits", async function (original, event) { const index = parseInt(event?.currentTarget?.dataset?.transIndex, 10); const transformation = this.actor.system.transformations?.[index]; if (transformation?.catalogKey === CYBERNETIC_CATALOG_ENTRY.id) return openCyberneticDialog(this, event, index); if (transformation?.catalogKey === SHAPESHIFT_CATALOG_ENTRY.id) return openShapeshiftDialog(this, event, index); if (transformation?.catalogKey === "omega") return openOmegaDialog(this, event, index); const result = await original(event); if (transformation?.catalogKey === "spirit_control") setTimeout(() => injectBalancedEnergyControl(this, index), 0); return result; });
  console.info(`${MODULE_ID} | Sheet patches applied.`);
}

// ----- Downtime reward ledger --------------------------------------------
// DBU's native Downtime tab correctly budgets DT and records History, but it
// intentionally does not mutate a character for the listed rewards.  Keeping
// these grants as source-tagged entries lets the sheet reverse them exactly
// when an activity is undone, a period is cancelled, or its history is deleted.
const DOWNTIME_ATTRS = ["ag", "fo", "te", "in", "ma"];
function downtimeLedger(actor) {
  const stored = actor.getFlag(MODULE_ID, "downtimeLedger") ?? {};
  return { currentPeriodId: stored.currentPeriodId ?? null, historyPeriods: Array.isArray(stored.historyPeriods) ? stored.historyPeriods : [], entries: Array.isArray(stored.entries) ? stored.entries : [] };
}
async function saveDowntimeLedger(actor, state) { await actor.setFlag(MODULE_ID, "downtimeLedger", state); }
function newDowntimeEntry(periodId, kind, activity) {
  const choiceRequired = new Set(["basicTraining", "reinforcingForm", "unlockingForm", "heartbeatTraining", "resting", "studying", "baseBuilding", "trainingPartner", "strenuous", "crafting"]);
  return { id: foundry.utils.randomID(), periodId, kind, activity, options: {}, complete: !choiceRequired.has(activity) };
}
function skillIdFromDowntimeChoice(value) {
  const skill = (CONFIG.DBU?.skillsData ?? []).find(entry => entry.id === value || entry.name === value);
  return skill?.id ?? "";
}
function downtimeCraftSpecialty(options, slot) {
  const choice = String(options?.[`craftSpecialty${slot}`] ?? "").trim();
  if (choice !== "Custom") return choice;
  return String(options?.[`craftSpecialtyCustom${slot}`] ?? "").trim();
}
function hasDowntimeCraftSpecialty(options, slot) { return !!downtimeCraftSpecialty(options, slot); }
function entryIsComplete(entry) {
  const options = entry.options ?? {};
  const selectedIndex = value => String(value ?? "").trim() !== "" && Number.isInteger(Number(value));
  switch (entry.activity) {
    case "basicTraining": return DOWNTIME_ATTRS.includes(options.attribute1) && DOWNTIME_ATTRS.includes(options.attribute2);
    case "resting": return !!skillIdFromDowntimeChoice(options.skill);
    case "studying": return !!skillIdFromDowntimeChoice(options.skill1) && !!skillIdFromDowntimeChoice(options.skill2) && (skillIdFromDowntimeChoice(options.skill1) !== "crafting" || hasDowntimeCraftSpecialty(options, 1)) && (skillIdFromDowntimeChoice(options.skill2) !== "crafting" || hasDowntimeCraftSpecialty(options, 2));
    case "baseBuilding": return !!options.baseId;
    case "reinforcingForm": return selectedIndex(options.transformationIndex) && !!options.mode;
    case "unlockingForm": return !!options.catalogKey && !!options.granted;
    case "heartbeatTraining": return selectedIndex(options.transformationIndex);
    case "trainingPartner": return options.choice === "attribute" ? DOWNTIME_ATTRS.includes(options.attribute) : (options.choice === "stress" ? selectedIndex(options.transformationIndex) : (options.choice === "technique" && !!options.tpTarget));
    case "strenuous": return ["grueling", "lifeThreatening"].includes(options.extent) && DOWNTIME_ATTRS.includes(options.attribute);
    case "crafting": return !!options.specialty;
    default: return true;
  }
}
function downtimeBenefits(actor) {
  const result = { attributes: Object.fromEntries(["ag", "fo", "te", "sc", "in", "ma", "pe"].map(key => [key, 0])), skills: {}, craftSpecialties: {}, techniquePoints: 0, stressBonus: 0, karma: 0, equipmentPoints: 0, devPointBonuses: {}, stressNaturalTransforms: [], tpMaxTargets: {}, scoreLimit: 0, lifePenalty: 0 };
  for (const entry of downtimeLedger(actor).entries) {
    if (!entry.complete) continue;
    const o = entry.options ?? {};
    const addSkill = (key, specialty = "") => { key = skillIdFromDowntimeChoice(key); if (key === "crafting" && specialty) result.craftSpecialties[specialty] = n(result.craftSpecialties[specialty]) + 1; else if (key) result.skills[key] = n(result.skills[key]) + 1; };
    if (entry.kind === "activity") {
      if (entry.activity === "basicTraining") { result.attributes[o.attribute1]++; result.attributes[o.attribute2]++; }
      if (entry.activity === "techniqueTraining") result.techniquePoints += 15;
      if (entry.activity === "transformationTraining") result.stressBonus++;
      if (entry.activity === "resting") { result.karma++; result.attributes.pe += 2; addSkill(o.skill); }
      if (entry.activity === "studying") { result.attributes.sc += 2; addSkill(o.skill1, downtimeCraftSpecialty(o, 1)); addSkill(o.skill2, downtimeCraftSpecialty(o, 2)); }
      if (entry.activity === "baseBuilding") { result.attributes.pe++; result.attributes.sc++; result.devPointBonuses[o.baseId] = n(result.devPointBonuses[o.baseId]) + 2; }
    } else if (entry.kind === "modifier") {
      if (entry.activity === "trainingPartner") {
        if (o.choice === "attribute") { result.attributes[o.attribute]++; result.scoreLimit++; }
        else if (o.choice === "technique") { result.techniquePoints += 10; result.tpMaxTargets[o.tpTarget] = n(result.tpMaxTargets[o.tpTarget]) + 5; }
        else if (o.choice === "stress" && Number.isInteger(Number(o.transformationIndex))) result.stressNaturalTransforms.push(n(o.transformationIndex));
      }
      if (entry.activity === "strenuous") { result.attributes[o.attribute]++; result.techniquePoints += 10; if (n(o.encountersRemaining) > 0) result.lifePenalty = Math.max(result.lifePenalty, o.extent === "lifeThreatening" ? 0.5 : 0.25); }
      if (entry.activity === "deepFocus") result.karma++;
      if (entry.activity === "crafting") result.equipmentPoints += downtimeCraftRanks(actor, o.specialty) * 2;
    }
  }
  return result;
}
function downtimeCraftRanks(actor, specialty) {
  const active = Object.values(activeCraftSpecialties(actor));
  if (specialty === "All Craft") return active.length;
  return active.filter(entry => (entry.type === "Custom" ? String(entry.custom || "Custom") : entry.type) === specialty).length;
}
function downtimeCraftSpecialtyRanks(actor, specialty) { return n(downtimeBenefits(actor).craftSpecialties[specialty]); }
function applyDowntimeTransformationOverlay(system, benefits) {
  for (const entry of (system._twfDowntimeEntries ?? [])) {
    if (!entry.complete) continue;
    const o = entry.options ?? {}, transformation = system.transformations?.[n(o.transformationIndex)];
    if (!transformation) continue;
    if (entry.activity === "reinforcingForm") { if (o.mode === "mastery") transformation.mastered = true; else if (o.mode === "control" || o.mode === "surpass") transformation.powerImprovement = o.mode; }
    if (entry.activity === "heartbeatTraining") transformation.aspects = [...new Set([...(transformation.aspects ?? []), "Heartbeat"])];
  }
}
function modifyKiSources(actor, system) {
  const sources = [];
  for (const [index, transformation] of (system.transformations ?? []).entries()) if (transformation.active && transformation.catalogKey === "spirit_control" && transformationEffectEnabled(system, index, "Body, Mind and Spirit", 2)) sources.push({ name: "Spirit Control — Body, Mind and Spirit", amount: manifestedStacks(transformation) * (n(system.level) || 1) });
  const unified = unificationBonuses(actor, system); if (unified.ki) sources.push({ name: "Unification", amount: unified.ki });
  return sources;
}
function modifyKiInfo(actor, system) {
  const saved = actor.getFlag(MODULE_ID, "modifyKi") ?? {}, base = Number.isFinite(Number(saved.base)) ? n(saved.base) : n(system.kiPool?.modify);
  const sources = modifyKiSources(actor, system), automatic = sources.reduce((total, source) => total + source.amount, 0);
  return { base, sources, automatic, total: base + automatic };
}

function racialLifeModifierSources(actor, system) {
  const enabled = system.effectTracking?.enabledPassives ?? {}, sources = [];
  const add = (name, text, effectId) => {
    if (effectId && enabled[effectId] === false) return;
    const amount = n(String(text ?? "").match(/increase your racial life modifier by\s*(\d+)/i)?.[1]);
    if (amount) sources.push({ name, amount });
  };
  const racialCatalog = Object.values(CONFIG.DBU?.racialTraitsCatalog ?? {}).flat();
  const slug = name => String(name).toLowerCase().replace(/[^a-z0-9]/g, "_");
  for (const traitId of system.racialTraits ?? []) {
    const trait = racialCatalog.find(entry => entry.id === traitId); if (!trait) continue;
    for (const effect of trait.effects ?? []) {
      const effectId = `racial_${trait.traitCategory || "secondary"}_${slug(trait.name)}_${effect.level}`;
      if (effect.activationType === "passive") add(trait.name, effect.text, effectId);
      else if (["option", "choice", "multi-option"].includes(effect.activationType)) {
        const selected = system.racialOptionSelections?.[traitId]?.[effect.level] ?? system.racialOptionSelections?.[traitId]?.[String(effect.level)];
        for (const value of (Array.isArray(selected) ? selected : [selected])) {
          const option = (effect.options ?? []).find(entry => entry.name === value);
          if (option?.activationType === "passive") add(`${trait.name} — ${option.name}`, option.text, effectId);
        }
      }
    }
  }
  for (const talentId of system.talents ?? []) {
    const talent = (CONFIG.DBU?.talentsCatalog ?? []).find(entry => entry.id === talentId); if (!talent) continue;
    for (const effect of talent.effects ?? []) if (effect.activationType === "passive") add(talent.name, effect.text, `talent_${slug(talent.name)}_${effect.level || 0}`);
  }
  // Match DBU's native Bestial collector: an active Bestial Trait is unique
  // even if it is offered by several transformation sources.
  const mutation = system.transformationMeta?.mutationState ?? {}, seenBestial = new Set();
  const nativeBestialLists = [
    mutation.darkVassalBestialTraits,
    mutation.wereCreatureActive ? mutation.wereCreatureBestialTraits : [],
    mutation.crusherFormBestialTraits,
    mutation.dragonForceBestialTraits,
    mutation.monsterFormBestialTraits
  ];
  for (const list of nativeBestialLists) for (const rawId of list ?? []) {
    const id = String(rawId ?? "") === "Environmental Adaptability" ? "bestial_environmental_adaptability" : String(rawId ?? ""); if (seenBestial.has(id)) continue; seenBestial.add(id);
    if (id !== "bestial_environmental_adaptability") continue;
    const source = validRacialBestial(actor, system).find(entry => entry.id === id && isActiveShapeshiftBestialSource(system, entry.source));
    if (source && !otherBestialEffectEnabled(system, source.source, source.id, 1)) continue;
    const index = n(String(source?.source ?? "").match(/^shapeshift:(\d+):/)?.[1]);
    const form = source ? (system.transformations?.[index]?.name || "Shapeshift") : "Bestial Trait";
    sources.push({ name: `${form} — Environmental Adaptability`, amount: 2 });
  }
  return sources;
}

function racialLifeModifierInfo(actor, system) {
  const effectiveRace = system.fusion?._possessionRace || system.race;
  const standard = RACIAL_LIFE_MODIFIERS[effectiveRace] ?? 3;
  const stored = actor.getFlag(MODULE_ID, "racialLifeModifier") ?? {};
  const base = Number.isFinite(Number(stored.base)) ? n(stored.base) : standard;
  const sources = racialLifeModifierSources(actor, system), traitBonus = sources.reduce((total, entry) => total + entry.amount, 0);
  return { standard, base, sources, traitBonus, total: base + traitBonus };
}

function nativeLateRacialLifeBonus(system) {
  const bio = n(system.bioAndroidBonuses?.geneticResilienceLifeMod);
  const majin = n(system.majinBonuses?.roomyBiologyLifeMod);
  const environmental = (system._activeBestialTraits ?? []).filter(entry => entry.id === "bestial_environmental_adaptability").length * 2;
  return bio + majin + environmental;
}

function activeShapeshiftVehicle(system) {
  const selections = system.transformationOptionSelections ?? {};
  for (const [index, transformation] of (system.transformations ?? []).entries()) {
    if (!transformation?.active || transformation.catalogKey !== SHAPESHIFT_CATALOG_ENTRY.id) continue;
    const config = normalizeShapeshift(selections[index]?.shapeshift ?? selections[String(index)]?.shapeshift ?? {});
    if (config.effects.includes("vehicle")) return { index, transformation, config };
  }
  return null;
}

function activeShapeshiftWeapon(system) {
  const selections = system.transformationOptionSelections ?? {};
  for (const [index, transformation] of (system.transformations ?? []).entries()) {
    if (!transformation?.active || transformation.catalogKey !== SHAPESHIFT_CATALOG_ENTRY.id) continue;
    const config = normalizeShapeshift(selections[index]?.shapeshift ?? selections[String(index)]?.shapeshift ?? {});
    if (config.effects.includes("weapon")) return { index, transformation, config, weapon: config.weapon };
  }
  return null;
}

function isShapeshiftWeaponTechnique(tech, system) {
  const form = activeShapeshiftWeapon(system);
  if (!form || String(tech?.foundation ?? "") !== form.weapon.type) return null;
  const weaponAssisted = (tech?.advantages ?? []).some(advantage => String(advantage?.name ?? "").trim().toLowerCase() === "weapon assisted");
  return tech?.isWeapon || weaponAssisted ? form : null;
}

function shapeshiftWeaponTechniqueBonuses(tech, system) {
  const form = isShapeshiftWeaponTechnique(tech, system);
  if (!form) return null;
  const tier = Math.max(1, n(system.tier)), baseTier = Math.max(1, n(system.baseTier) || tier);
  const qualities = new Set(form.weapon.qualities ?? []), notes = [`Shapeshift Weapon: ${form.weapon.type} ${form.weapon.size} ${form.weapon.category}`];
  let wound = n(system.status?.might), strike = 0, woundDice = "", kpReduction = 0, strikeCT = 0, dr = 0;
  if (wound) notes.push(`Might: +${wound} Wound`);
  if (form.weapon.size === "Small") { strike += tier; wound -= 2 * tier; notes.push(`Small Weapon: +${tier} Strike, -${2 * tier} Wound`); }
  if (form.weapon.size === "Big") { strike -= tier; wound += 2 * tier; notes.push(`Big Weapon: -${tier} Strike, +${2 * tier} Wound`); }
  if (qualities.has("artisan")) { wound += 2 * tier; notes.push(`Artisan: +${2 * tier} Wound`); }
  if (qualities.has("high_tech")) { const bonus = Math.floor(n(system.attributes?.sc?.modifier) / 2); if (bonus) { wound += bonus; notes.push(`High-Tech: +${bonus} Wound (½ Scholarship Modifier)`); } }
  if (qualities.has("giant_weapon")) { woundDice += `+${tier}d4`; const sizes = ["nano", "tiny", "small", "medium", "large", "enormous", "gigantic", "colossal"], current = sizes.indexOf(String(system.status?.currentSize ?? system.baseSize ?? "medium").toLowerCase()), enormous = sizes.indexOf("enormous"); const penalty = Math.max(0, enormous - Math.max(0, current)) * tier; if (penalty) strike -= penalty; notes.push(`Giant Weapon: +${tier}d4 Wound${penalty ? `, -${penalty} Strike` : ""}`); }
  if (qualities.has("super_heavy")) { strike -= 2 * baseTier; wound += 5 * baseTier; notes.push(`Super Heavy: -${2 * baseTier} Strike, +${5 * baseTier} Wound`); }
  if (qualities.has("targeting_system")) { strike += 1; strikeCT += 1; notes.push("Targeting System: +1 Strike; Natural Result +1 (CT -1)"); }
  if (form.weapon.category === "Magic Staff") { kpReduction = 2; notes.push("Magic Staff: -2(T) KP"); }
  if (qualities.has("warding_weapon")) { dr = 4 * baseTier; notes.push(`Warding Weapon: +${dr} Damage Reduction`); }
  return { form, wound, strike, woundDice, kpReduction, strikeCT, dr, notes };
}

function appendFormulaExtras(formula, modifier = 0, dice = "") {
  return `${formulaWithModifier(formula, modifier)}${dice || ""}`;
}

function applyShapeshiftVehicleStatus(system) {
  const vehicle = activeShapeshiftVehicle(system);
  if (!vehicle) return;
  const baseTier = Math.max(1, n(system.baseTier) || n(system.tier));
  const output = SHAPESHIFT_OUTPUTS.find(entry => entry.id === vehicle.config.vehicle.output) ?? SHAPESHIFT_OUTPUTS[2];
  const sizeDefense = { Minor: 2, Moderate: 1, Major: 0, Massive: -1 }[vehicle.config.vehicle.size] ?? 0;
  const outputDefense = n(String(output.defense).match(/[+-]?\d+/)?.[0]);
  const defense = (outputDefense + sizeDefense) * baseTier;
  const armorRanks = vehicle.config.vehicle.qualities.includes("armor_plating") ? Math.max(1, Math.min(3, n(vehicle.config.vehicle.qualityRanks?.armor_plating) || 1)) : 0;
  const armorDR = armorRanks * 2 * baseTier;
  system.aptitudes ??= {}; system.status ??= {};
  system.aptitudes.defenseValue = n(system.aptitudes.defenseValue) + defense;
  // A Vehicle's Output defines its listed speed, rather than supplying an
  // additive movement bonus. Use it for both of the sheet's speed displays.
  system.status.normalSpeed = output.speed;
  system.status.boostedSpeed = output.speed;
  system.status.damageReduction = n(system.status.damageReduction) + armorDR;
  system.status._twfShapeshiftVehicle = {
    output: output.name, speed: output.speed, defense, size: vehicle.config.vehicle.size,
    sizeDefense: sizeDefense * baseTier, armorRanks, armorDR
  };
}

function applyShapeshiftWeaponStatus(system) {
  const form = activeShapeshiftWeapon(system);
  if (!form?.weapon?.qualities?.includes("warding_weapon")) return;
  const amount = 4 * Math.max(1, n(system.baseTier) || n(system.tier));
  system.status ??= {};
  system.status.damageReduction = n(system.status.damageReduction) + amount;
  system.status._twfShapeshiftWeapon = { name: `${form.weapon.type} ${form.weapon.size} ${form.weapon.category}`, damageReduction: amount };
}

async function patchActor() {
  const route = foundry.utils.getRoute(`systems/${SYSTEM_ID}/module/documents/actor.mjs`); const { DBUActor } = await import(route);
  wrap(DBUActor.prototype, "_getActiveAura", function (original, system) {
    const activeAura = original(system);
    // Infusion moves the Aura's benefits to an ally. The owner still has the
    // aura active and still suffers its disadvantages, but receives neither the
    // base Aura benefit nor any Aura Advantage benefit.
    if (auraHasEntry(activeAura, "advantages", "Infusion")) return { ...activeAura, type: "", advantages: [] };
    return activeAura;
  });
  wrap(DBUActor.prototype, "_calculateResources", function (original, system, level, tier, baseTier) {
    const result = original(system, level, tier, baseTier);
    const info = racialLifeModifierInfo(this, system);
    // The native formula already contains the race's standard RLM. Apply the
    // user-defined baseline difference and active trait RLM bonuses here, so
    // the first prepared sheet has its final maximum Life Points.
    const earlyBonus = (info.base - info.standard) + info.traitBonus;
    system.lifePoints.max = n(system.lifePoints?.max) + (earlyBonus * (n(level) || 1));
    system._twfRacialLifeModifier = info;
    const kiInfo = modifyKiInfo(this, system);
    system.kiPool.max = n(system.kiPool?.max) + kiInfo.automatic;
    system._twfModifyKi = kiInfo;
    const surgencyBonus = surgencyTraitBonus(system, tier, baseTier);
    if (surgencyBonus) {
      system.status.healingSurge = addFlatBonusToFormula(system.status?.healingSurge, surgencyBonus);
      system.status.surgencyTraitBonus = surgencyBonus;
    }
    const strenuous = downtimeBenefits(this).lifePenalty;
    if (strenuous) system.lifePoints.max = Math.max(1, n(system.lifePoints?.max) - Math.floor(n(system.lifePoints?.max) * strenuous));
    return result;
  });
  wrap(DBUActor.prototype, "_prepareCharacterData", function (original, system) {
    const downtime = downtimeBenefits(this);
    system._twfDowntimeEntries = downtimeLedger(this).entries;
    // Attribute rewards are permanent benefits of their completed Period
    // History entry. They must be part of the raw prepared score *before*
    // DBU calculates modifiers, resources, aptitudes, and Gifted Student.
    // This remains an overlay (rather than mutating Actor source data), so
    // correcting or deleting a History entry reverses its exact contribution.
    system._twfDowntimeAttributeBonuses = foundry.utils.deepClone(downtime.attributes);
    for (const [key, amount] of Object.entries(downtime.attributes)) {
      if (!amount || !system.attributes?.[key]) continue;
      const cap = 8 + ((n(system.tier) || 1) - 1) * 3 + downtime.scoreLimit;
      system.attributes[key].score = Math.min(cap, n(system.attributes[key].score) + amount);
    }
    applyDowntimeTransformationOverlay(system, downtime);
    const allShapeshiftSelections = validRacialBestial(this, system).filter(entry => String(entry.source).startsWith("shapeshift:"));
    const selections = allShapeshiftSelections.filter(entry => isActiveShapeshiftBestialSource(system, entry.source));
    if (allShapeshiftSelections.length) {
      const meta = system.transformationMeta ?? (system.transformationMeta = {});
      const state = meta.mutationState ?? (meta.mutationState = {});
      const current = Array.isArray(state.darkVassalBestialTraits) ? state.darkVassalBestialTraits : [];
      const suppliedIds = new Set(allShapeshiftSelections.map(entry => entry.id));
      state.darkVassalBestialTraits = [...selections.map(entry => entry.id), ...current.filter(id => !suppliedIds.has(id))];
      state.bestialTraitConfig = { ...(state.bestialTraitConfig ?? {}), ...Object.fromEntries(selections.map(entry => [entry.id, { option: entry.option ?? null, level: 1 }])) };
    }
    const result = original(system);
    // The native system rebuilds Skills from Progression during preparation,
    // so the ledger's extra ranks are deliberately applied after that step.
    for (const [skill, amount] of Object.entries(downtime.skills)) {
      if (!amount || !system.skills?.[skill]) continue;
      const data = system.skills[skill];
      if (typeof data === "object") data.rank = n(data.rank) + amount;
      else system.skills[skill] = n(data) + amount;
    }
    // Studying can move Scholarship across Gifted Student's 4/8 thresholds.
    // It happens after the native aptitude pass, so refresh both of its
    // derived benefits only after every Downtime score reward is in place.
    system.aptitudes ??= {};
    system.aptitudes.giftedStudentSkillBonus = giftedStudentSkillBonus(system);
    system.aptitudes.giftedStudentTPPerSI = giftedStudentTPPerSkillImprovement(system);
    if (downtime.attributes.te) system.lifePoints.max = n(system.lifePoints?.max) + (2 * downtime.attributes.te * (n(system.level) || 1));
    if (downtime.karma) system.zsoul.karma = n(system.zsoul?.karma) + downtime.karma;
    system.aptitudes.stressBonus = n(system.aptitudes?.stressBonus) + downtime.stressBonus;
    // Unification is a lasting one-sided link rather than a native DBU fusion
    // type. Apply its unambiguous primary-character benefits after the native
    // calculation, using actor links and allocations recorded by this module.
    const unified = unificationBonuses(this, system);
    if (unified.targets.length) {
      for (const target of unified.targets) {
        for (const [key, amount] of Object.entries(unified.allocation[target.id].allocation)) {
          if (!amount || !system.attributes?.[key]) continue;
          system.attributes[key].score = n(system.attributes[key].score) + amount;
          system.attributes[key].totalScore = n(system.attributes[key].score) + n(system.attributes[key].modifier);
        }
      }
      system.lifePoints.max = n(system.lifePoints?.max) + unified.life;
      system.capacity.max = n(system.capacity?.max) + unified.capacity;
      system.aptitudes.stressBonus = n(system.aptitudes?.stressBonus) + unified.stress;
      system.fusion._unificationBonuses = { life: unified.life, ki: unified.ki, capacity: unified.capacity, stress: unified.stress, linked: unified.targets.length };
    }
    // Native DBU racial/Bestial routines run after resources and still apply
    // their historical post-hoc Life bonuses. Remove only that duplicate late
    // component: our early resource wrapper already applied the same active
    // modifier along with Genetic Focus / Shapeshift cases the native system
    // does not understand.
    const lateRacialLife = nativeLateRacialLifeBonus(system);
    if (lateRacialLife) system.lifePoints.max = Math.max(0, n(system.lifePoints?.max) - (lateRacialLife * (n(system.level) || 1)));
    // Spirit Control's Body, Mind and Spirit L2: +Z maximum Ki per Power
    // Level. It applies only while that Manifested Power and effect are active.
    applyOmegaSupernaturalBonuses(this, system);
    // Straightforward Unique Ability passives. These are applied after native
    // preparation so they follow the same tier and attribute conventions as
    // the rest of the sheet without attempting state-dependent effects.
    const uniquePassives = simpleUniquePassiveBonuses(system);
    if (uniquePassives.forceMagicModifier) {
      for (const key of ["fo", "ma"]) {
        const attribute = system.attributes?.[key]; if (!attribute) continue;
        attribute.modifier = n(attribute.modifier) + uniquePassives.forceMagicModifier;
        attribute.totalScore = n(attribute.score) + n(attribute.modifier);
      }
    }
    if (uniquePassives.initiative) system.aptitudes.initiative = n(system.aptitudes?.initiative) + uniquePassives.initiative;
    applyShapeshiftVehicleStatus(system);
    applyShapeshiftWeaponStatus(system);
    return result;
  });
  console.info(`${MODULE_ID} | Racial Bestial automation bridge applied.`);
}
function addTechniqueDiagnostics(root, actor) { const tier = n(actor.system.tier) || 1; for (const card of root.querySelectorAll(".signature-technique-card[data-technique-id]")) { const tech = (actor.system.signatureTechniques ?? []).find(entry => String(entry.id) === card.dataset.techniqueId); if (!tech || card.querySelector(".twf-dbu-wound-sources")) continue; const source = []; const charges = n(tech.baseEnergyCharges) + n(tech.extraEnergyCharges); if (charges) source.push(`Energy Charges: +${charges * tier}d8`); const stacks = actor.system.aptitudes?.superStackWoundDice; if (stacks && ["Physical", "Energy"].includes(tech.foundation)) source.push(`Super Stacks: +${stacks}`); const combat = card.querySelector(".tech-combat-section"); if (source.length && combat) combat.insertAdjacentHTML("beforeend", `<div class="twf-dbu-wound-sources"><i class="fas fa-info-circle"></i> ${source.join(" · ")}</div>`); if (hasMF(tech)) card.querySelector('[data-field="profile"]')?.closest(".tech-row")?.insertAdjacentHTML("beforeend", '<small class="twf-dbu-mf-hint">Magical Flavor uses the selected MF Energy Profile for effects and Ki cost.</small>'); } }

function attachShapeshiftVehicleStatus(root, actor) {
  const vehicle = actor.system.status?._twfShapeshiftVehicle;
  const table = root.querySelector(".status-table tbody");
  if (!table || !vehicle || table.querySelector(".twf-dbu-shapeshift-vehicle-status")) return;
  const defense = vehicle.defense >= 0 ? `+${vehicle.defense}` : String(vehicle.defense);
  const armor = vehicle.armorDR ? ` · Armor Plating ${vehicle.armorRanks}: +${vehicle.armorDR} DR` : "";
  table.insertAdjacentHTML("beforeend", `<tr class="twf-dbu-shapeshift-vehicle-status"><td class="status-label">Shapeshift Vehicle</td><td class="status-value" colspan="3"><strong>${escapeHTML(vehicle.output)} Output</strong> · ${escapeHTML(vehicle.size)} size · Speed ${vehicle.speed} sq. · Defense ${defense}${armor}</td></tr>`);
}

function attachShapeshiftWeaponStatus(root, actor) {
  const weapon = actor.system.status?._twfShapeshiftWeapon, table = root.querySelector(".status-table tbody");
  if (!table || !weapon || table.querySelector(".twf-dbu-shapeshift-weapon-status")) return;
  table.insertAdjacentHTML("beforeend", `<tr class="twf-dbu-shapeshift-weapon-status"><td class="status-label">Shapeshift Weapon</td><td class="status-value" colspan="3"><strong>${escapeHTML(weapon.name)}</strong> · Warding Weapon: +${weapon.damageReduction} Damage Reduction</td></tr>`);
}

function attachShapeshiftWeaponTechniqueNotes(root, actor) {
  for (const card of root.querySelectorAll(".signature-technique-card[data-technique-id]")) {
    const tech = (actor.system.signatureTechniques ?? []).find(entry => String(entry.id) === String(card.dataset.techniqueId));
    const bonuses = shapeshiftWeaponTechniqueBonuses(tech, actor.system), combat = card.querySelector(".tech-combat-section");
    if (!bonuses || !combat || combat.querySelector(".twf-dbu-shapeshift-weapon-note")) continue;
    combat.insertAdjacentHTML("beforeend", `<div class="twf-dbu-shapeshift-weapon-note"><i class="fas fa-hammer"></i> ${escapeHTML(bonuses.notes.join(" · "))}</div>`);
  }
}

function temporaryTechniques(actor) { return actor.getFlag(MODULE_ID, "temporaryTechniques") ?? {}; }
function attachTechniqueTransferControls(root, actor) {
  for (const card of root.querySelectorAll(".signature-technique-card[data-technique-id]")) {
    if (card.classList.contains("gained-ability") || card.querySelector(".twf-dbu-technique-drag-handle")) continue;
    const id = String(card.dataset.techniqueId), header = card.querySelector(".tech-header"); if (!header) continue;
    const deleteButton = header.querySelector("[data-action='delete-technique']");
    const handle = document.createElement("button"); handle.type = "button"; handle.draggable = true; handle.className = "twf-dbu-technique-drag-handle"; handle.title = "Drag this Signature Technique onto another character sheet to copy it"; handle.innerHTML = '<i class="fas fa-grip-lines"></i> Drag to sheet';
    (deleteButton ?? header).insertAdjacentElement("beforebegin", handle);
    handle.addEventListener("dragstart", event => { event.dataTransfer.effectAllowed = "copy"; event.dataTransfer.setData("text/plain", JSON.stringify({ type: "TWFDBUSignatureTechnique", sourceActorId: actor.id, techniqueId: id })); });
    const limitBreak = card.querySelector('[data-field="isLimitBreak"]')?.closest("label");
    if (limitBreak && !limitBreak.parentElement.querySelector(".twf-dbu-temporary-technique")) {
      limitBreak.insertAdjacentHTML("afterend", `<label class="twf-dbu-temporary-technique"><input type="checkbox" ${temporaryTechniques(actor)[id] ? "checked" : ""}> Temporary Technique</label>`);
      limitBreak.parentElement.querySelector(".twf-dbu-temporary-technique input")?.addEventListener("change", async event => { const values = foundry.utils.deepClone(temporaryTechniques(actor)); values[id] = event.currentTarget.checked; await actor.setFlag(MODULE_ID, "temporaryTechniques", values); });
    }
  }
  const list = root.querySelector(".techniques-list"); if (!list || list.dataset.twfTechniqueDropBound) return; list.dataset.twfTechniqueDropBound = "true";
  list.addEventListener("dragover", event => { if ([...(event.dataTransfer?.types ?? [])].includes("text/plain")) event.preventDefault(); });
  list.addEventListener("drop", async event => {
    event.preventDefault(); let data; try { data = JSON.parse(event.dataTransfer?.getData("text/plain") || "{}"); } catch (_error) { return; }
    if (data.type !== "TWFDBUSignatureTechnique") return;
    if (!actor.isOwner) return ui.notifications.warn("You do not have permission to add a Signature Technique to this character.");
    const source = game.actors?.get(data.sourceActorId), technique = source?.system?.signatureTechniques?.find(entry => String(entry.id) === String(data.techniqueId));
    if (!source || !technique) return ui.notifications.warn("The dragged Signature Technique is no longer available.");
    if (source.id === actor.id) return ui.notifications.info("Drop Signature Techniques on a different character sheet to copy them.");
    const techniques = foundry.utils.deepClone(actor.system.signatureTechniques ?? []), copy = foundry.utils.deepClone(technique);
    copy.id = techniques.length ? Math.max(...techniques.map(entry => n(entry.id))) + 1 : 1; techniques.push(copy);
    await actor.update({ "system.signatureTechniques": techniques }); ui.notifications.info(`${copy.name || "Signature Technique"} copied to ${actor.name}.`);
  });
}

function remapTransformationIndex(index, first, second) { return index === first ? second : (index === second ? first : index); }
function remapTransformationKeyedData(data, first, second) { const result = Array.isArray(data) ? [] : {}; for (const [key, value] of Object.entries(data ?? {})) { const numeric = Number(key), target = Number.isInteger(numeric) && String(numeric) === key ? remapTransformationIndex(numeric, first, second) : key; result[target] = value; } return result; }
async function moveTransformation(actor, index, direction) {
  const transformations = foundry.utils.deepClone(actor.system.transformations ?? []), other = index + direction; if (!transformations[index] || !transformations[other]) return;
  [transformations[index], transformations[other]] = [transformations[other], transformations[index]];
  const selections = remapTransformationKeyedData(foundry.utils.deepClone(actor.system.transformationOptionSelections ?? {}), index, other), tracking = foundry.utils.deepClone(actor.system.effectTracking ?? {});
  if (tracking.enabledPassives) tracking.enabledPassives = Object.fromEntries(Object.entries(tracking.enabledPassives).map(([key, value]) => [key.replace(/^(twf_transformation_)(\d+)_/, (_match, prefix, old) => `${prefix}${remapTransformationIndex(n(old), index, other)}_`).replace(/^(twf_other_bestial_shapeshift:)(\d+):/, (_match, prefix, old) => `${prefix}${remapTransformationIndex(n(old), index, other)}:`), value]));
  const bestial = foundry.utils.deepClone(actor.getFlag(MODULE_ID, "racialBestialTraits") ?? []).map(entry => ({ ...entry, source: String(entry.source ?? "").replace(/^shapeshift:(\d+):/, (_match, old) => `shapeshift:${remapTransformationIndex(n(old), index, other)}:`) }));
  const balanced = foundry.utils.deepClone(actor.getFlag(MODULE_ID, "balancedEnergySources") ?? {}); for (const source of Object.values(balanced)) { const sourceIndex = Number(source?.transformationIndex); if (Number.isInteger(sourceIndex)) source.transformationIndex = remapTransformationIndex(sourceIndex, index, other); }
  await actor.update({ "system.transformations": transformations, "system.transformationOptionSelections": selections, "system.effectTracking": tracking }); await Promise.all([actor.setFlag(MODULE_ID, "racialBestialTraits", bestial), actor.setFlag(MODULE_ID, "balancedEnergySources", balanced)]);
}
function attachTransformationOrderControls(root, actor) {
  for (const row of root.querySelectorAll(".tf-table tbody tr[data-trans-index]")) {
    if (row.querySelector(".twf-dbu-transformation-order") || !actor.isOwner || row.classList.contains("gained-ability")) continue;
    const index = n(row.dataset.transIndex), cell = row.querySelector(".tf-cell-del"); if (!cell) continue;
    const controls = document.createElement("span"); controls.className = "twf-dbu-transformation-order"; controls.innerHTML = `<button type="button" title="Move transformation up" ${index === 0 ? "disabled" : ""}><i class="fas fa-chevron-up"></i></button><button type="button" title="Move transformation down" ${index >= (actor.system.transformations?.length ?? 0) - 1 ? "disabled" : ""}><i class="fas fa-chevron-down"></i></button>`; cell.insertAdjacentElement("afterbegin", controls);
    const [up, down] = controls.querySelectorAll("button"); up?.addEventListener("click", () => moveTransformation(actor, index, -1)); down?.addEventListener("click", () => moveTransformation(actor, index, 1));
  }
}
function attachTokenVariantArt(root, actor) {
  const header = root.querySelector(".tf-token-images-section .section-header"); if (!header || header.querySelector(".twf-dbu-token-variant-picker")) return;
  header.insertAdjacentHTML("beforeend", '<button type="button" class="add-btn twf-dbu-token-variant-picker" title="Choose from this character’s Token Images with Token Variant Art"><i class="fas fa-images"></i></button>');
  header.querySelector(".twf-dbu-token-variant-picker")?.addEventListener("click", async () => {
    const api = game.modules.get("token-variants")?.api, images = (actor.system.tokenAlbum ?? []).filter(entry => entry?.image).map(entry => ({ path: entry.image, name: entry.name || entry.image.split("/").pop() }));
    if (!api?.showArtSelect) return ui.notifications.warn("Token Variant Art is not active."); if (!images.length) return ui.notifications.warn("Add at least one Token Image before opening Token Variant Art.");
    await api.showArtSelect(actor.name, { object: actor, force: true, allImages: new Map([["Character Token Images", images]]), callback: async path => { if (api.updateTokenImage) await api.updateTokenImage(path, { actor, imgName: path.split("/").pop() }); else await actor.update({ "prototypeToken.texture.src": path }); } });
  });
}
function attachBasicInfoNameControl(root, actor) {
  const display = [...root.querySelectorAll(".basic-info-table .info-value .info-display")].find(entry => entry.textContent.trim() === actor.name); if (!display || display.classList.contains("twf-dbu-name-input")) return;
  const input = document.createElement("input"); input.type = "text"; input.className = "twf-dbu-name-input"; input.value = actor.name; input.setAttribute("aria-label", "Character name"); display.replaceWith(input);
  if (actor.isOwner) input.addEventListener("change", async event => { const name = event.currentTarget.value.trim(); if (name && name !== actor.name) await actor.update({ name }); }); else input.disabled = true;
}
function attachRacialLifeModifierControl(root, actor) {
  const native = root.querySelector('input[name="system.lifePoints.modify"]'); if (!native || native.dataset.twfRacialLifeBound) return;
  native.dataset.twfRacialLifeBound = "true"; native.classList.add("twf-dbu-native-modify-life");
  const info = actor.system._twfRacialLifeModifier ?? racialLifeModifierInfo(actor, actor.system);
  const value = document.createElement("input"); value.type = "number"; value.min = "0"; value.step = "1"; value.value = String(info.total); value.className = "twf-dbu-racial-life-modifier"; value.title = "Shown total Racial Life Modifier. Focus to edit its baseline; active trait bonuses remain automatic.";
  native.insertAdjacentElement("afterend", value);
  const detail = document.createElement("small"); detail.className = "twf-dbu-racial-life-detail";
  const traitDetail = info.sources.length ? info.sources.map(entry => `${entry.name} +${entry.amount}`).join(" · ") : "No active trait bonus";
  detail.textContent = `Base ${info.base} + Traits +${info.traitBonus} = ${info.total} (${traitDetail})`;
  value.insertAdjacentElement("afterend", detail);
  const refresh = current => { value.value = String(current.total); detail.textContent = `Base ${current.base} + Traits +${current.traitBonus} = ${current.total} (${current.sources.length ? current.sources.map(entry => `${entry.name} +${entry.amount}`).join(" · ") : "No active trait bonus"})`; };
  value.addEventListener("focus", () => { value.value = String(info.base); detail.textContent = `Editing base Racial Life Modifier: ${info.base}. Trait bonuses (+${info.traitBonus}) remain automatic.`; });
  value.addEventListener("blur", async () => {
    const base = Math.max(0, n(value.value));
    if (!actor.isOwner || base === info.base) return refresh(info);
    await actor.setFlag(MODULE_ID, "racialLifeModifier", { base });
  });
  if (!actor.isOwner) value.disabled = true;
}
function attachModifyKiControl(root, actor) {
  const native = root.querySelector('input[name="system.kiPool.modify"]'); if (!native || native.dataset.twfModifyKiBound) return;
  native.dataset.twfModifyKiBound = "true"; native.classList.add("twf-dbu-native-modify-ki");
  const info = actor.system._twfModifyKi ?? modifyKiInfo(actor, actor.system);
  const value = document.createElement("input"); value.type = "number"; value.step = "1"; value.value = String(info.total); value.className = "twf-dbu-racial-life-modifier"; value.title = "Shown total Modify Ki. Focus to edit only the manual baseline; automated Ki effects remain automatic.";
  native.insertAdjacentElement("afterend", value);
  const detail = document.createElement("small"); detail.className = "twf-dbu-racial-life-detail";
  const display = current => { detail.textContent = `Base ${current.base} + Effects +${current.automatic} = ${current.total} (${current.sources.length ? current.sources.map(entry => `${entry.name} +${entry.amount}`).join(" · ") : "No automated Ki bonus"})`; value.value = String(current.total); };
  display(info);
  value.addEventListener("focus", () => { value.value = String(info.base); detail.textContent = `Editing base Modify Ki: ${info.base}. Automated effects (+${info.automatic}) remain automatic.`; });
  value.addEventListener("blur", async () => { const base = n(value.value); if (!actor.isOwner || base === info.base) return display(info); await actor.setFlag(MODULE_ID, "modifyKi", { base }); });
  if (!actor.isOwner) value.disabled = true;
}

// ----- Technique Point source inspection ---------------------------------
// The DBU sheet prepares the Progression total and its shared-pool totals by
// different native paths.  This deliberately mirrors the relevant path for
// each displayed number, then names any remaining native adjustment rather
// than hiding a mismatch behind an invented source.
function techniquePointSources(actor, mode = "progression") {
  const system = actor.system, currentLevel = n(system.level) || 1, rows = system.progressionRows?.length ? system.progressionRows : (CONFIG.DBU?.progressionRows ?? []), sources = [];
  let skillImprovements = 0;
  for (const row of rows) {
    // The Progression tab deliberately excludes racial-stat rows; the native
    // shared TP summary does not, so retain one if it has an explicit TP value.
    if (n(row.level) > currentLevel || (mode === "progression" && row.perkType === "racial_stats")) continue;
    let amount = 0;
    if (row.perkType === "skill_improvement") {
      skillImprovements++;
      // Progression displays the documented L1/normal defaults. The shared
      // native TP bar only includes an explicitly stored TP value.
      amount = mode === "progression" ? ((row.tp == null || row.tp === "") ? (n(row.level) === 1 ? 25 : 15) : n(row.tp)) : n(row.tp);
    } else amount = n(row.tp);
    if (amount) sources.push({ name: row.perkType === "skill_improvement" ? `Skill Improvement (Lv. ${row.level})` : `Progression row (Lv. ${row.level})`, amount });
  }
  if (mode === "shared") sources.unshift({ name: "Shared starting Technique Points", amount: 25 });
  const gifted = n(system.aptitudes?.giftedStudentTPPerSI) * skillImprovements;
  if (gifted) sources.push({ name: `Gifted Student (${signed(n(system.aptitudes?.giftedStudentTPPerSI))} × ${skillImprovements} Skill Improvements)`, amount: gifted });
  if (mode === "progression") {
    const buffPerSI = n(actor._getBuffTotal?.(system, "TP per Skill Improvement"));
    if (buffPerSI) sources.push({ name: `Custom Buff: TP per Skill Improvement (${signed(buffPerSI)} × ${skillImprovements})`, amount: buffPerSI * skillImprovements });
    const rapidActive = (system.racialTraits ?? []).includes(RAPID_LEARNER_ID) && hasPassiveText(system, /increase the amount of tp gained through skill improvements by\s*3\.?/i);
    if (rapidActive && skillImprovements) sources.push({ name: `Rapid Learner (+3 × ${skillImprovements} Skill Improvements)`, amount: 3 * skillImprovements });
    for (const entry of downtimeLedger(actor).entries.filter(entry => entry.complete)) {
      if (entry.activity === "techniqueTraining") sources.push({ name: "Downtime: Technique Training", amount: 15 });
      if (entry.activity === "trainingPartner" && entry.options?.choice === "technique") sources.push({ name: "Downtime: Training Partner", amount: 10 });
      if (entry.activity === "strenuous") sources.push({ name: `Downtime: Strenuous (${entry.options?.extent === "lifeThreatening" ? "Life-Threatening" : "Grueling"})`, amount: 10 });
    }
  }
  return sources;
}
function techniquePointTooltip(actor, displayed, mode) {
  const sources = techniquePointSources(actor, mode), sourced = sources.reduce((total, source) => total + n(source.amount), 0), difference = n(displayed) - sourced;
  if (difference) sources.push({ name: "Native system adjustment not itemized by DBU", amount: difference, native: true });
  const rows = sources.filter(source => source.amount).map(source => `<li class="${source.native ? "native" : ""}"><span>${escapeHTML(source.name)}</span><b>${signed(source.amount)}</b></li>`).join("") || "<li><span>No recorded Technique Point sources</span><b>+0</b></li>";
  return `<span class="twf-dbu-tp-tooltip" role="tooltip"><strong>Technique Point sources</strong><ul>${rows}</ul><footer>Total shown <b>${n(displayed)}</b></footer></span>`;
}
function attachTechniquePointBreakdowns(root, actor) {
  const candidates = [];
  for (const item of root.querySelectorAll(".progression-summary .summary-item")) if (/^total tech points$/i.test(item.querySelector("label")?.textContent?.trim() ?? "")) candidates.push({ value: item.querySelector(".summary-value"), mode: "progression" });
  for (const item of root.querySelectorAll(".tp-summary-bar .tp-item")) if (/^total (technique points|tp)$/i.test(item.querySelector("label")?.textContent?.trim() ?? "")) candidates.push({ value: item.querySelector(".tp-value"), mode: "shared" });
  for (const { value, mode } of candidates) {
    if (!value || value.dataset.twfTpBreakdown) continue;
    // The tooltip has not yet been inserted for this value, so its complete
    // text content is the exact value rendered by the system.
    const displayed = n(value.textContent.trim());
    value.dataset.twfTpBreakdown = "true"; value.classList.add("twf-dbu-tp-breakdown"); value.tabIndex = 0; value.setAttribute("aria-label", "Technique Point source breakdown");
    value.insertAdjacentHTML("beforeend", techniquePointTooltip(actor, displayed, mode));
    value.title = techniquePointSources(actor, mode).map(source => `${source.name}: ${signed(source.amount)}`).join("\n");
    const positionTooltip = (event) => {
      const tooltip = value.querySelector(".twf-dbu-tp-tooltip");
      if (!tooltip) return;
      const bounds = value.getBoundingClientRect();
      const x = Number.isFinite(event?.clientX) ? event.clientX + 12 : bounds.right + 10;
      const y = Number.isFinite(event?.clientY) ? event.clientY + 14 : bounds.bottom + 7;
      tooltip.style.left = `${Math.max(0, x)}px`;
      tooltip.style.top = `${Math.max(0, y)}px`;
      tooltip.style.maxWidth = `${Math.max(0, window.innerWidth - x - 8)}px`;
    };
    value.addEventListener("pointerenter", positionTooltip);
    value.addEventListener("pointermove", positionTooltip);
    value.addEventListener("focus", positionTooltip);
  }
}

function downtimeSelect(entry, field, label, choices, value = "") { return `<label>${escapeHTML(label)} <select data-twf-dt-entry="${escapeHTML(entry.id)}" data-twf-dt-field="${escapeHTML(field)}"><option value="">Select…</option>${choices.map(([id, name]) => `<option value="${escapeHTML(id)}" ${id === value ? "selected" : ""}>${escapeHTML(name)}</option>`).join("")}</select></label>`; }
function downtimeTextInput(entry, field, label, value = "", placeholder = "") { return `<label>${escapeHTML(label)} <input type="text" data-twf-dt-entry="${escapeHTML(entry.id)}" data-twf-dt-field="${escapeHTML(field)}" value="${escapeHTML(value)}" placeholder="${escapeHTML(placeholder)}"></label>`; }
function downtimeStudyingCraftControls(entry, slot) {
  const options = entry.options ?? {}, field = `craftSpecialty${slot}`, customField = `craftSpecialtyCustom${slot}`;
  const specialty = String(options[field] ?? "");
  return `${downtimeSelect(entry, field, "Craft specialty", CRAFT_SPECIALTIES.map(value => [value, value]), specialty)}${specialty === "Custom" ? downtimeTextInput(entry, customField, "Custom specialty", options[customField] ?? "", "Enter specialty name") : ""}`;
}
function downtimeChoiceHTML(actor, entry) {
  const o = entry.options ?? {}, skills = (CONFIG.DBU?.skillsData ?? []).map(skill => [skill.id, skill.name]), attrs = [["ag", "Agility"], ["fo", "Force"], ["te", "Tenacity"], ["in", "Insight"], ["ma", "Magic"]], transformations = (actor.system.transformations ?? []).map((t, i) => [String(i), t.name || `Transformation ${i + 1}`]);
  let controls = "";
  if (entry.activity === "basicTraining") controls = `${downtimeSelect(entry, "attribute1", "Attribute Point 1", attrs, o.attribute1)}${downtimeSelect(entry, "attribute2", "Attribute Point 2", attrs, o.attribute2)}`;
  if (entry.activity === "resting") controls = downtimeSelect(entry, "skill", "Personality Skill", skills.filter(([id]) => (CONFIG.DBU?.skillsData ?? []).find(skill => skill.id === id)?.attribute === "pe"), o.skill);
  if (entry.activity === "studying") controls = `${downtimeSelect(entry, "skill1", "Skill Rank 1", skills, o.skill1)}${skillIdFromDowntimeChoice(o.skill1) === "crafting" ? downtimeStudyingCraftControls(entry, 1) : ""}${downtimeSelect(entry, "skill2", "Skill Rank 2", skills, o.skill2)}${skillIdFromDowntimeChoice(o.skill2) === "crafting" ? downtimeStudyingCraftControls(entry, 2) : ""}`;
  if (entry.activity === "baseBuilding") controls = downtimeSelect(entry, "baseId", "Base receiving +2 Dev Points", basesFor(actor).map(base => [base.id, base.name || "Unnamed Base"]), o.baseId);
  if (entry.activity === "reinforcingForm") {
    const choices = (actor.system.transformations ?? []).flatMap((t, i) => {
      const category = CONFIG.DBU?.transformationsCatalog?.[t.catalogKey]?.category || "";
      if (category === "alternate_form" || category === "legendary_form" || t.transformationType === "form_alternate" || t.transformationType === "form_legendary") return [[`${i}:mastery`, `${t.name || `Transformation ${i + 1}`} — Mastery`]];
      if (category === "enhancement_power" || String(t.transformationType).startsWith("enhancement")) return [[`${i}:control`, `${t.name || `Transformation ${i + 1}`} — Power Improvement: Control`], [`${i}:surpass`, `${t.name || `Transformation ${i + 1}`} — Power Improvement: Surpass`]];
      return [];
    });
    controls = downtimeSelect(entry, "reinforce", "Form improvement", choices, o.reinforce);
  }
  if (entry.activity === "unlockingForm") { const catalog = Object.entries(CONFIG.DBU?.transformationsCatalog ?? {}).map(([id, item]) => [id, item.name || id]).sort((a, b) => a[1].localeCompare(b[1])); controls = `${downtimeSelect(entry, "catalogKey", "Transformation to unlock", catalog, o.catalogKey)}<button type="button" class="twf-dbu-dt-grant-transform" data-twf-dt-entry="${escapeHTML(entry.id)}" ${o.catalogKey ? "" : "disabled"}>Add selected Transformation</button><small>Verify prerequisites, Tier, and racial requirement before adding.</small>`; }
  if (entry.activity === "heartbeatTraining") controls = downtimeSelect(entry, "transformationIndex", "Transformation gaining Heartbeat", transformations.filter(([index]) => { const t = actor.system.transformations?.[n(index)]; return !(t?.aspects ?? []).some(aspect => /^(Dedicated|Heartbeat)$/i.test(aspect)); }), String(o.transformationIndex ?? ""));
  if (entry.activity === "trainingPartner") { const targets = [...(actor.system.signatureTechniques ?? []).map(tech => [`tech:${tech.id}`, `Signature: ${tech.name || `Technique ${tech.id}`}`]), ...(actor.system.signatureAuras ?? []).map(aura => [`aura:${aura.id}`, `Aura: ${aura.name || `Aura ${aura.id}`}`])]; controls = `${downtimeSelect(entry, "choice", "Training Partner benefit", [["attribute", "+1 Attribute Point and Score Limit"], ["technique", "+10 TP and +5 Signature/Aura spending limit"], ["stress", "+1 Natural Result on selected Transformation Stress Tests"]], o.choice)}${o.choice === "attribute" ? downtimeSelect(entry, "attribute", "Attribute Point", attrs, o.attribute) : ""}${o.choice === "technique" ? downtimeSelect(entry, "tpTarget", "+5 TP maximum target", targets, o.tpTarget) : ""}${o.choice === "stress" ? downtimeSelect(entry, "transformationIndex", "Transformation", transformations, String(o.transformationIndex ?? "")) : ""}`; }
  if (entry.activity === "strenuous") controls = `${downtimeSelect(entry, "extent", "Extent", [["grueling", "Grueling (−¼ Max LP for 2 encounters)"], ["lifeThreatening", "Life-Threatening (−½ Max LP for 2 encounters, +1 DT)"]], o.extent)}${downtimeSelect(entry, "attribute", "Attribute Point", attrs, o.attribute)}`;
  if (entry.activity === "crafting") { const specialties = [...new Set(Object.values(activeCraftSpecialties(actor)).map(value => value.type === "Custom" ? String(value.custom || "Custom") : value.type))]; controls = downtimeSelect(entry, "specialty", "Craft specialization", [["All Craft", "All Craft Specializations"], ...specialties.map(value => [value, value])], o.specialty); }
  const names = { basicTraining: "Basic Training", techniqueTraining: "Technique Training", reinforcingForm: "Reinforcing Form", unlockingForm: "Unlocking Form", transformationTraining: "Transformation Training", heartbeatTraining: "Heartbeat Training", resting: "Resting", studying: "Studying", baseBuilding: "Base Building", trainingPartner: "Training Partner", mentor: "Mentor", strenuous: "Strenuous", deepFocus: "Deep Focus", crafting: "Crafting" };
  return `<article class="twf-dbu-downtime-choice ${entry.complete ? "complete" : "pending"}" data-twf-dt-entry-card="${escapeHTML(entry.id)}"><h4>${escapeHTML(names[entry.activity] || entry.activity)} <span>${entry.kind === "modifier" ? "Modifier" : "Activity"}</span></h4>${controls || "<p>Benefit applied.</p>"}<div class="twf-dbu-dt-status">${entry.complete ? "Benefit applied" : "Choose the required benefit"}</div></article>`;
}
function attachDowntimeRewards(root, app) {
  const history = root.querySelector(".dt-history-section"); if (!history || root.querySelector(".twf-dbu-downtime-rewards")) return;
  const actor = app.actor, state = downtimeLedger(actor), current = state.entries.filter(entry => entry.periodId === state.currentPeriodId), benefits = downtimeBenefits(actor);
  const summary = [`TP +${benefits.techniquePoints}`, `Karma +${benefits.karma}`, `Stress +${benefits.stressBonus}`, `Equipment Points +${benefits.equipmentPoints}`].join(" · ");
  history.insertAdjacentHTML("beforebegin", `<section class="twf-dbu-downtime-rewards"><div class="dt-category-header"><i class="fas fa-check-double"></i> Downtime Benefits & Choices</div>${current.length ? `<div class="twf-dbu-downtime-choice-list">${current.map(entry => downtimeChoiceHTML(actor, entry)).join("")}</div><div class="twf-dbu-downtime-summary">${summary}</div>` : "<p class=\"twf-dbu-downtime-empty\">Use a Downtime Activity or Modifier to choose and apply its benefit here.</p>"}</section>`);
  root.querySelectorAll("[data-twf-dt-field]").forEach(control => control.addEventListener("change", async event => {
    const state = downtimeLedger(actor), entry = state.entries.find(item => item.id === event.currentTarget.dataset.twfDtEntry); if (!entry) return;
    const field = event.currentTarget.dataset.twfDtField, value = event.currentTarget.value;
    entry.options ??= {}; entry.options[field] = value;
    if (entry.activity === "reinforcingForm" && field === "reinforce") { const [index, mode] = value.split(":"); entry.options.transformationIndex = index; entry.options.mode = mode; }
    if (entry.activity === "strenuous" && field === "extent" && !n(entry.options.encountersRemaining)) entry.options.encountersRemaining = 2;
    entry.complete = entryIsComplete(entry); await saveDowntimeLedger(actor, state);
  }));
  root.querySelectorAll(".twf-dbu-dt-grant-transform").forEach(button => button.addEventListener("click", async event => {
    const state = downtimeLedger(actor), entry = state.entries.find(item => item.id === event.currentTarget.dataset.twfDtEntry); if (!entry?.options?.catalogKey || entry.options.granted) return;
    const catalog = CONFIG.DBU?.transformationsCatalog?.[entry.options.catalogKey]; if (!catalog) return ui.notifications.warn("That Transformation is no longer present in the catalog.");
    const transformations = foundry.utils.deepClone(actor.system.transformations ?? []), nextId = transformations.length ? Math.max(...transformations.map(t => n(t.id))) + 1 : 1;
    transformations.push({ id: nextId, catalogKey: entry.options.catalogKey, name: catalog.name || entry.options.catalogKey, active: false, gradeOrStacks: "", tierRequirement: catalog.tierRequirement || "", mastered: false, stressTest: n(catalog.stressTest), transformationType: catalog.transformationType || "form_alternate", attrBonuses: foundry.utils.deepClone(catalog.attrBonuses ?? { ag: "", fo: "", te: "", sc: "", in: "", ma: "", pe: "" }), aspects: foundry.utils.deepClone(catalog.aspects ?? []), structuredTraits: [], traits: "", isLegendary: catalog.category === "legendary_form" });
    entry.options.granted = true; entry.complete = true; await actor.update({ "system.transformations": transformations }); await saveDowntimeLedger(actor, state); ui.notifications.info(`${catalog.name || "Transformation"} added through Unlocking Form.`);
  }));
  const modifiers = actor.system.downtime?.currentPeriod?.modifiersUsed ?? [];
  for (const card of root.querySelectorAll(".dt-activity-card.dt-used")) {
    const id = card.querySelector("[data-activity-id]")?.dataset.activityId; const recreational = ["resting", "studying", "baseBuilding"].includes(id), allowed = modifiers.includes("mentor") || (recreational && modifiers.includes("deepFocus"));
    if (!allowed || card.querySelector(".twf-dbu-dt-use-again")) continue;
    card.querySelector(".dt-activity-actions")?.insertAdjacentHTML("beforeend", `<button type="button" class="dt-btn dt-btn-use twf-dbu-dt-use-again" data-activity-id="${escapeHTML(id)}"><i class="fas fa-plus-circle"></i> Use Again</button>`);
  }
  root.querySelectorAll(".twf-dbu-dt-use-again").forEach(button => button.addEventListener("click", event => app._onDtUseActivity(event)));
}

// Choice-bearing activities are recorded with their final Period History
// entry. That keeps the selection visible and editable after the period ends,
// instead of treating the temporary current-period panel as the source of
// truth.
function attachDowntimeHistoryChoices(root, app) {
  const actor = app.actor, history = root.querySelector(".dt-history-section");
  if (!history || history.dataset.twfHistoryChoicesBound) return;
  const state = downtimeLedger(actor), cards = [...history.querySelectorAll(".dt-history-entry")];
  cards.forEach((card, historyIndex) => {
    const periodId = state.historyPeriods[historyIndex];
    const entries = state.entries.filter(entry => entry.periodId === periodId);
    if (!periodId || !entries.length) return;
    const details = card.querySelector(".dt-history-details") ?? card;
    details.insertAdjacentHTML("beforeend", `<section class="twf-dbu-history-choices"><h4>Benefits &amp; Choices</h4><div class="twf-dbu-downtime-choice-list">${entries.map(entry => downtimeChoiceHTML(actor, entry)).join("")}</div></section>`);
  });
  history.dataset.twfHistoryChoicesBound = "true";
  if (!actor.isOwner) {
    history.querySelectorAll(".twf-dbu-history-choices select, .twf-dbu-history-choices input, .twf-dbu-history-choices button").forEach(control => control.disabled = true);
    return;
  }
  history.querySelectorAll(".twf-dbu-history-choices [data-twf-dt-field]").forEach(control => control.addEventListener("change", async event => {
    const next = downtimeLedger(actor), entry = next.entries.find(item => item.id === event.currentTarget.dataset.twfDtEntry); if (!entry) return;
    const field = event.currentTarget.dataset.twfDtField, value = event.currentTarget.value;
    entry.options ??= {}; entry.options[field] = value;
    if (entry.activity === "reinforcingForm" && field === "reinforce") { const [index, mode] = value.split(":"); entry.options.transformationIndex = index; entry.options.mode = mode; }
    if (entry.activity === "strenuous" && field === "extent" && !n(entry.options.encountersRemaining)) entry.options.encountersRemaining = 2;
    entry.complete = entryIsComplete(entry);
    await saveDowntimeLedger(actor, next);
  }));
  history.querySelectorAll(".twf-dbu-history-choices .twf-dbu-dt-grant-transform").forEach(button => button.addEventListener("click", async event => {
    const next = downtimeLedger(actor), entry = next.entries.find(item => item.id === event.currentTarget.dataset.twfDtEntry); if (!entry?.options?.catalogKey || entry.options.granted) return;
    const catalog = CONFIG.DBU?.transformationsCatalog?.[entry.options.catalogKey]; if (!catalog) return ui.notifications.warn("That Transformation is no longer present in the catalog.");
    const transformations = foundry.utils.deepClone(actor.system.transformations ?? []), nextId = transformations.length ? Math.max(...transformations.map(t => n(t.id))) + 1 : 1;
    transformations.push({ id: nextId, catalogKey: entry.options.catalogKey, name: catalog.name || entry.options.catalogKey, active: false, gradeOrStacks: "", tierRequirement: catalog.tierRequirement || "", mastered: false, stressTest: n(catalog.stressTest), transformationType: catalog.transformationType || "form_alternate", attrBonuses: foundry.utils.deepClone(catalog.attrBonuses ?? { ag: "", fo: "", te: "", sc: "", in: "", ma: "", pe: "" }), aspects: foundry.utils.deepClone(catalog.aspects ?? []), structuredTraits: [], traits: "", isLegendary: catalog.category === "legendary_form" });
    entry.options.granted = true; entry.complete = true;
    await actor.update({ "system.transformations": transformations }); await saveDowntimeLedger(actor, next);
    ui.notifications.info(`${catalog.name || "Transformation"} added through Unlocking Form.`);
  }));
}

function attachDowntimeLifetimeControls(root, actor) {
  if (!actor.isOwner) return;
  for (const card of root.querySelectorAll(".dt-activity-card")) {
    const activityId = card.querySelector("[data-activity-id]")?.dataset.activityId, limit = card.querySelector(".dt-activity-limit:not(.dt-unlimited)");
    if (!activityId || !limit || limit.dataset.twfLifetimeControl) continue;
    const match = limit.textContent.trim().match(/^(\d+)\s*\/\s*(\d+)$/); if (!match) continue;
    limit.dataset.twfLifetimeControl = "true";
    limit.innerHTML = `<input type="number" min="0" step="1" class="twf-dbu-dt-lifetime-input" data-twf-dt-lifetime="${escapeHTML(activityId)}" value="${n(match[1])}" aria-label="${escapeHTML(activityId)} lifetime uses">/<span>${match[2]}</span>`;
  }
  root.querySelectorAll(".twf-dbu-dt-lifetime-input").forEach(input => input.addEventListener("change", async event => {
    const lifetime = foundry.utils.deepClone(actor.system.downtime?.lifetimeUses ?? {});
    lifetime[event.currentTarget.dataset.twfDtLifetime] = Math.max(0, n(event.currentTarget.value));
    await actor.update({ "system.downtime.lifetimeUses": lifetime });
  }));
}

function attachDowntimeUseAgain(root, app) {
  if (!app.actor.isOwner) return;
  const modifiers = app.actor.system.downtime?.currentPeriod?.modifiersUsed ?? [];
  for (const card of root.querySelectorAll(".dt-activity-card.dt-used")) {
    const id = card.querySelector("[data-activity-id]")?.dataset.activityId, recreational = ["resting", "studying", "baseBuilding"].includes(id), allowed = modifiers.includes("mentor") || (recreational && modifiers.includes("deepFocus"));
    if (!id || !allowed || card.querySelector(".twf-dbu-dt-use-again")) continue;
    card.querySelector(".dt-activity-actions")?.insertAdjacentHTML("beforeend", `<button type="button" class="dt-btn dt-btn-use twf-dbu-dt-use-again" data-activity-id="${escapeHTML(id)}"><i class="fas fa-plus-circle"></i> Use Again</button>`);
  }
  root.querySelectorAll(".twf-dbu-dt-use-again").forEach(button => button.addEventListener("click", event => app._onDtUseActivity(event)));
}

Hooks.on("renderActorSheet", (app, html) => { if (!isCharacter(app.actor)) return; const root = element(html); if (!root) return; attachDeleteConfirmations(root); attachUnificationFusion(root, app.actor); attachExtraEffectGroups(root, app.actor); applyActiveEffectState(root, app.actor); attachManifestedStackControls(root, app.actor); attachSheetAppearance(root, app.actor); });

// ----- Sheet-wide delete confirmation ------------------------------------
// Capture the click before the DBU sheet's delegated delete handlers, then
// replay that original click only after the user has explicitly confirmed.
const DELETE_LABELS = { "delete-trait": "Trait", "delete-villainous-trait": "Villainous Trait", "delete-weakness": "Weakness", "delete-minion-trait": "Minion Trait", "delete-talent": "Talent", "delete-technique": "Signature Technique", "delete-aura": "Aura", "delete-transformation": "Transformation", "delete-unique": "Unique Ability", "delete-progression-row": "Progression Entry", "delete-custom-buff": "Custom Buff or Debuff", "remove-advantage": "Technique Advantage", "remove-disadvantage": "Technique Disadvantage", "remove-aura-advantage": "Aura Advantage", "remove-aura-disadvantage": "Aura Disadvantage", "remove-unique-advancement": "Unique Ability Advancement", "remove-unique-restriction": "Unique Ability Restriction", "remove-quality": "Quality", "remove-item-quality": "Item Quality", "twf-dbu-base-delete": "Base", "twf-dbu-base-quality-delete": "Base Quality", "twf-dbu-bestial-remove": "Bestial Trait" };
function deletionDescriptor(button) { const action = button.dataset.action || "", classes = String(button.className || ""); if (!/delete|remove/i.test(`${action} ${classes}`) && !button.classList.contains("item-delete")) return null; const key = action || [...button.classList].find(name => /delete|remove/i.test(name)) || ""; const type = DELETE_LABELS[key] || (button.classList.contains("item-delete") ? "Equipment" : key.replace(/^(delete|remove)[-_]?/i, "").replace(/[-_]/g, " ").replace(/\b\w/g, char => char.toUpperCase()) || "Item"); const container = button.closest("[data-item-id], [data-technique-id], [data-aura-id], [data-trans-index], [data-trait-id], [data-base-id], [data-quality-id], .trait-card, .talent-card, .transformation-card, .signature-technique-card, .aura-card, .unique-ability-card, .progression-row") || button.parentElement; const named = container?.querySelector?.(".item-name, .trait-name, .talent-name, .transformation-name, .technique-name, .aura-name, .unique-name, input[name*='name']"); const name = named?.value || named?.textContent?.trim() || ""; return { type, name: name.replace(/\s+/g, " ").slice(0, 120) }; }
function confirmSheetDeletion({ type, name }) { return new Promise(resolve => { const target = name ? ` <strong>“${escapeHTML(name)}”</strong>` : ""; let settled = false; const finish = value => { if (!settled) { settled = true; resolve(value); } }; new Dialog({ title: `Delete ${type}?`, content: `<div class="twf-dbu-delete-confirm"><p>Are you sure you want to delete this <strong>${escapeHTML(type)}</strong>${target}?</p><p>This cannot be undone.</p></div>`, buttons: { cancel: { label: "Cancel", callback: () => finish(false) }, delete: { label: "Delete", callback: () => finish(true) } }, default: "cancel", close: () => finish(false) }, { classes: ["dbu-old", "twf-dbu-delete-dialog"] }).render(true); }); }
function attachDeleteConfirmations(root) { if (root.dataset.twfDeleteConfirmationBound) return; root.dataset.twfDeleteConfirmationBound = "true"; root.addEventListener("click", async event => { const button = event.target.closest("button, a"); if (!button || button.dataset.twfDeleteConfirmed === "true") return; const descriptor = deletionDescriptor(button); if (!descriptor) return; event.preventDefault(); event.stopImmediatePropagation(); event.stopPropagation(); if (!await confirmSheetDeletion(descriptor)) return; button.dataset.twfDeleteConfirmed = "true"; button.click(); }, true); }

// ----- Extra Active Effects groups ---------------------------------------
function effectRow(id, name, level, text, enabled) { return `<div class="effect-item type-passive" data-effect-id="${escapeHTML(id)}"><div class="effect-controls"><label class="effect-toggle" title="Toggle Passive Effect"><input type="checkbox" class="passive-toggle twf-dbu-extra-passive-toggle" data-effect-id="${escapeHTML(id)}" ${enabled ? "checked" : ""}><span class="toggle-slider"></span></label></div><div class="effect-info"><span class="effect-name">${escapeHTML(name)} (L${level})</span><span class="effect-text" title="${escapeHTML(text)}">${escapeHTML(text)}</span></div></div>`; }
function automaticEffectRow(name, level, text) { return `<div class="effect-item type-automatic"><div class="effect-controls"><span class="effect-badge auto" title="Always Active">AUTO</span></div><div class="effect-info"><span class="effect-name">${escapeHTML(name)} (L${level})</span><span class="effect-text" title="${escapeHTML(text)}">${escapeHTML(text)}</span></div></div>`; }
function extraEffectsHTML(actor) { const system = actor.system, enabled = system.effectTracking?.enabledPassives ?? {}, catalog = CONFIG.DBU?.transformationsCatalog ?? {}, transformations = [], other = [], attributes = []; const gifted = giftedStudentSkillBonus(system); if (gifted) attributes.push(automaticEffectRow("Gifted Student", gifted >= 4 ? 2 : 1, `Scholarship ${n(system.attributes?.sc?.score)}: +${gifted} to all Skill Checks and +${giftedStudentTPPerSkillImprovement(system)} TP per Skill Improvement.`)); for (const [index, transformation] of (system.transformations ?? []).entries()) { const entry = catalog[transformation.catalogKey]; if (!entry) continue; if (transformation.catalogKey === CYBERNETIC_CATALOG_ENTRY.id) { const selected = system.transformationOptionSelections?.[index]?.cyberneticTraits ?? []; for (const traitId of selected) { const trait = CYBERNETIC_TRAITS.find(item => item.id === traitId); if (!trait) continue; trait.effects.forEach(([keyword, text], effectIndex) => { const id = `twf_transformation_${index}_cybernetic_${trait.id}_${effectIndex}`; transformations.push(effectRow(id, `${transformation.name || entry.name} — ${trait.name}`, effectIndex + 1, `[${keyword}] ${text}`, enabled[id] !== false)); }); } continue; } if (transformation.catalogKey === SHAPESHIFT_CATALOG_ENTRY.id) continue; for (const group of entry.traitGroups ?? []) for (const effect of group.effects ?? []) { const id = `twf_transformation_${index}_${String(group.name).replace(/[^a-z0-9]/gi, "_")}_${effect.level}`; transformations.push(effectRow(id, `${transformation.name || entry.name} — ${group.name}`, effect.level ?? 1, effect.text ?? "", enabled[id] !== false)); } } const bestialCatalog = CONFIG.DBU?.bestialTraitsCatalog ?? []; for (const chosen of validRacialBestial(actor).filter(entry => String(entry.source).startsWith("shapeshift:"))) { const trait = bestialCatalog.find(entry => entry.id === chosen.id); if (!trait) continue; for (const effect of trait.effects ?? []) { const id = `twf_other_bestial_${chosen.source}_${trait.id}_${effect.level}`.replace(/[^a-z0-9_:-]/gi, "_"); other.push(effectRow(id, trait.name, effect.level ?? 1, effect.description || effect.text || "", enabled[id] !== false)); } } const group = (label, source, rows) => rows.length ? `<div class="effect-group twf-dbu-extra-effect-group" data-source="${source}"><div class="effect-group-header" data-action="toggle-effect-group"><i class="fas fa-chevron-down group-toggle"></i><span class="group-label">${label}</span><span class="effect-count">(${rows.length})</span></div><div class="effect-group-content">${rows.join("")}</div></div>` : ""; return group("Attributes", "twf-attributes", attributes) + group("Transformation Traits", "twf-transformations", transformations) + group("Other", "twf-other", other); }
function attachExtraEffectGroups(root, actor) { const body = root.querySelector(".effect-panel-body"); if (!body || body.querySelector(".twf-dbu-extra-effect-group")) return; const markup = extraEffectsHTML(actor); if (!markup) return; const empty = body.querySelector(".no-effects"); (empty || body).insertAdjacentHTML(empty ? "beforebegin" : "beforeend", markup); root.querySelectorAll(".twf-dbu-extra-passive-toggle").forEach(toggle => toggle.addEventListener("change", async event => { const tracking = foundry.utils.deepClone(actor.system.effectTracking ?? {}); tracking.enabledPassives ??= {}; tracking.enabledPassives[event.currentTarget.dataset.effectId] = event.currentTarget.checked; await actor.update({ "system.effectTracking": tracking }); })); }
function applyActiveEffectState(root, actor) { const system = actor.system, showHidden = traitDisplayPreferences(actor).showHidden !== false; root.querySelectorAll(".twf-dbu-extra-effect-group .effect-item").forEach(row => { const id = row.dataset.effectId || ""; const transMatch = id.match(/^twf_transformation_(\d+)_/); const bestialMatch = id.match(/^twf_other_bestial_shapeshift:(\d+):\d+_([^_]+(?:_[^_]+)*)_(\d+)$/); let active = true; if (transMatch) { const transformation = system.transformations?.[n(transMatch[1])]; active = !!transformation?.active; const text = row.querySelector(".effect-text"); if (text) text.textContent = resolveZText(text.textContent, transformation, system); } if (bestialMatch) { active = !!system.transformations?.[n(bestialMatch[1])]?.active; const trait = (CONFIG.DBU?.bestialTraitsCatalog ?? []).find(item => item.id === bestialMatch[2]); const chosen = validRacialBestial(actor).find(item => item.source === `shapeshift:${bestialMatch[1]}:${id.match(/^twf_other_bestial_shapeshift:\d+:(\d+)_/)?.[1]}` && item.id === bestialMatch[2]); const effect = trait?.effects?.find(item => n(item.level) === n(bestialMatch[3])); if (trait && effect) { const option = (effect.options ?? []).find(item => bestialOptionKey(item.name) === chosen?.option); row.querySelector(".effect-text").textContent = `${effect.text ?? ""}${option ? ` Selected: ${option.name}. ${option.text ?? ""}` : chosen?.option ? ` Selected: ${chosen.option.replaceAll("_", " ")}.` : ""}`; } } row.classList.toggle("twf-dbu-effect-inactive", !active); row.hidden = !active && !showHidden; const toggle = row.querySelector(".twf-dbu-extra-passive-toggle"); if (toggle) toggle.disabled = !active; }); }
function attachManifestedStackControls(root, actor) { const table = root.querySelector(".tf-table"); if (!table || table.querySelector(".twf-dbu-stack-heading")) return; const grade = table.querySelector("thead th:nth-child(3)"); if (!grade) return; grade.insertAdjacentHTML("afterend", '<th class="tf-th-small twf-dbu-stack-heading">Stacks</th>'); table.querySelectorAll("tbody tr[data-trans-index]").forEach(row => { const index = n(row.dataset.transIndex), transformation = actor.system.transformations?.[index], entry = CONFIG.DBU?.transformationsCatalog?.[transformation?.catalogKey]; const gradeCell = row.children[2]; const cell = document.createElement("td"); if (entry?.category === "manifested_power") cell.innerHTML = `<input type="number" min="1" max="${n(entry.maxStacks) || 99}" class="tf-input tf-small twf-dbu-stack-input" data-trans-index="${index}" data-field="stackCount" value="${manifestedStacks(transformation)}" title="Manifested Power stacks (Z)">`; else cell.innerHTML = '<span class="twf-dbu-no-stack">—</span>'; gradeCell?.insertAdjacentElement("afterend", cell); }); }

// ----- Per-character sheet appearance ------------------------------------
function sheetAppearance(actor) { return { backgroundEnabled: true, alt1: false, alt1Zoom: false, alt1ZoomLevel: 250, ...(actor.getFlag(MODULE_ID, "sheetAppearance") ?? {}) }; }
function alt1ZoomLevel(appearance) { return Math.max(100, Math.min(400, n(appearance?.alt1ZoomLevel) || 250)); }
function applySheetAppearance(root, appearance) { const header = root.querySelector(".sheet-header"); const windowContent = root.closest(".app")?.querySelector(".window-content"); if (appearance.headerImage && header) header.style.setProperty("--twf-dbu-header-image", `url("${String(appearance.headerImage).replaceAll('"', '\\"')}")`); else header?.style.removeProperty("--twf-dbu-header-image"); header?.style.setProperty("--twf-dbu-alt1-zoom", `${alt1ZoomLevel(appearance)}%`); root.classList.toggle("twf-dbu-background-disabled", appearance.backgroundEnabled === false); windowContent?.classList.toggle("twf-dbu-background-disabled", appearance.backgroundEnabled === false); header?.classList.toggle("twf-dbu-alt1-active", appearance.alt1 === true); header?.classList.toggle("twf-dbu-alt1-zoom", appearance.alt1 === true && appearance.alt1Zoom === true); }
function altArcHTML(kind, value, max, side) { const percent = Math.max(0, Math.min(100, Math.round((n(value) / Math.max(1, n(max))) * 100))); const path = side === "left" ? "M 154 162 Q 43 142 28 31" : "M 66 162 Q 177 142 192 31"; const labelX = side === "left" ? 99 : 121, valueX = side === "left" ? 31 : 189; return `<div class="twf-dbu-alt1-arc ${side} ${kind}" data-resource="${kind}"><svg viewBox="0 0 220 180" aria-label="${kind} ${value} of ${max}"><defs><linearGradient id="twf-${kind}-${side}" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="${kind === "life" ? "#4c0710" : "#061a58"}"/><stop offset="100%" stop-color="${kind === "life" ? "#ff6570" : "#59c8ff"}"/></linearGradient></defs><path class="twf-dbu-alt1-track" d="${path}" pathLength="100"/><path class="twf-dbu-alt1-fill" d="${path}" pathLength="100" stroke="url(#twf-${kind}-${side})" stroke-dasharray="${percent} 100"/><text class="twf-dbu-alt1-value" x="${valueX}" y="26" text-anchor="middle" title="Click to edit current ${kind === "life" ? "Life Points" : "Ki Pool"}">${value}/${max}</text><text class="twf-dbu-alt1-label" x="${labelX}" y="166" text-anchor="middle">${kind === "life" ? "LIFE POINTS" : "KI POOL"}</text></svg></div>`; }
function alt1HeaderHTML(actor) { const system = actor.system, life = system.lifePoints ?? {}, ki = system.kiPool ?? {}; return `<div class="twf-dbu-alt1-layout">${altArcHTML("life", life.value, life.max, "left")}<div class="twf-dbu-alt1-portrait"><img class="twf-dbu-alt1-image" src="${escapeHTML(actor.img)}" alt="${escapeHTML(actor.name)}" title="Click to change character image; Shift-click to bypass Tokenizer"><button type="button" class="twf-dbu-alt1-level" title="Edit character level">Lv.${n(system.level) || 1}</button><span class="twf-dbu-alt1-tier">T${n(system.tier) || 1}</span></div>${altArcHTML("ki", ki.value, ki.max, "right")}</div>`; }
function attachInlineAltNumber(target, value, save) { const input = document.createElement("input"); input.type = "number"; input.value = String(value); input.className = "twf-dbu-alt1-inline-input"; target.append(input); input.focus(); input.select(); let closed = false; const finish = async () => { if (closed) return; closed = true; await save(input.value); }; input.addEventListener("blur", finish, { once:true }); input.addEventListener("keydown", event => { if (event.key === "Enter") input.blur(); if (event.key === "Escape") { closed = true; input.remove(); } }); document.addEventListener("pointerdown", event => { if (!input.contains(event.target) && !target.contains(event.target)) input.blur(); }, { capture:true, once:true }); }
function attachSheetAppearance(root, actor) { const header = root.querySelector(".sheet-header"); if (!header || header.querySelector(".twf-dbu-sheet-appearance")) return; const appearance = sheetAppearance(actor); const zoom = alt1ZoomLevel(appearance); header.insertAdjacentHTML("beforeend", `${alt1HeaderHTML(actor)}<div class="twf-dbu-sheet-appearance"><button type="button" class="twf-dbu-header-image-picker" title="Choose header image"><i class="fas fa-folder-open"></i></button><button type="button" class="twf-dbu-header-image-reset" title="Reset header image">R</button><label class="twf-dbu-sheet-background-toggle" title="Enable or disable the character-sheet background"><input type="checkbox" ${appearance.backgroundEnabled !== false ? "checked" : ""}><span></span><em>BG</em></label><label class="twf-dbu-sheet-alt1-toggle" title="Use alternate header layout"><input type="checkbox" ${appearance.alt1 ? "checked" : ""}><span></span><em>ALT1</em></label><label class="twf-dbu-sheet-alt1-zoom-toggle" title="Zoom ALT1 portrait"><input type="checkbox" ${appearance.alt1Zoom ? "checked" : ""}><span></span><em>+</em></label><label class="twf-dbu-alt1-zoom-control" title="Portrait zoom — up zooms toward the character's face; down zooms out"><i class="fas fa-search-plus"></i><input type="range" min="100" max="400" step="5" value="${zoom}" aria-label="ALT1 portrait zoom"><i class="fas fa-search-minus"></i></label></div>`); applySheetAppearance(root, appearance); if (!actor.isOwner) return; header.querySelector(".twf-dbu-header-image-picker")?.addEventListener("click", () => new FilePicker({ type: "imagevideo", current: appearance.headerImage ?? "", callback: async path => { const next = { ...sheetAppearance(actor), headerImage: path }; await actor.setFlag(MODULE_ID, "sheetAppearance", next); } }).browse()); header.querySelector(".twf-dbu-header-image-reset")?.addEventListener("click", async () => { const next = { ...sheetAppearance(actor), headerImage: "" }; await actor.setFlag(MODULE_ID, "sheetAppearance", next); }); header.querySelector(".twf-dbu-sheet-background-toggle input")?.addEventListener("change", async event => { const next = { ...sheetAppearance(actor), backgroundEnabled: event.currentTarget.checked }; await actor.setFlag(MODULE_ID, "sheetAppearance", next); }); header.querySelector(".twf-dbu-sheet-alt1-toggle input")?.addEventListener("change", async event => { const next = { ...sheetAppearance(actor), alt1: event.currentTarget.checked }; await actor.setFlag(MODULE_ID, "sheetAppearance", next); }); header.querySelector(".twf-dbu-sheet-alt1-zoom-toggle input")?.addEventListener("change", async event => { const next = { ...sheetAppearance(actor), alt1Zoom: event.currentTarget.checked }; await actor.setFlag(MODULE_ID, "sheetAppearance", next); }); const zoomInput = header.querySelector(".twf-dbu-alt1-zoom-control input"); zoomInput?.addEventListener("input", event => header.style.setProperty("--twf-dbu-alt1-zoom", `${alt1ZoomLevel({ alt1ZoomLevel:event.currentTarget.value })}%`)); zoomInput?.addEventListener("change", async event => { const next = { ...sheetAppearance(actor), alt1ZoomLevel: alt1ZoomLevel({ alt1ZoomLevel:event.currentTarget.value }) }; await actor.setFlag(MODULE_ID, "sheetAppearance", next); }); header.querySelector(".twf-dbu-alt1-image")?.addEventListener("click", event => header.querySelector(".header-left .profile-img")?.dispatchEvent(new MouseEvent("click", { bubbles:true, cancelable:true, shiftKey:event.shiftKey }))); header.querySelector(".twf-dbu-alt1-level")?.addEventListener("click", event => { const button = event.currentTarget; const input = document.createElement("input"); input.type = "number"; input.min = "1"; input.max = "30"; input.value = String(n(actor.system.level) || 1); input.className = "twf-dbu-alt1-level-input"; button.replaceWith(input); input.focus(); input.select(); let saved = false; const save = async () => { if (saved) return; saved = true; await actor.update({ "system.level": Math.max(1, n(input.value) || 1) }); }; input.addEventListener("blur", save, { once:true }); input.addEventListener("keydown", event => { if (event.key === "Enter") input.blur(); if (event.key === "Escape") { saved = true; input.blur(); } }); document.addEventListener("pointerdown", event => { if (!input.contains(event.target)) input.blur(); }, { capture:true, once:true }); }); header.querySelectorAll(".twf-dbu-alt1-arc").forEach(arc => arc.querySelector(".twf-dbu-alt1-value")?.addEventListener("click", () => { const resource = arc.dataset.resource, data = resource === "life" ? actor.system.lifePoints : actor.system.kiPool; attachInlineAltNumber(arc, n(data?.value), async value => { const maximum = n(data?.max); const current = Math.max(0, Math.min(maximum, n(value))); await actor.update({ [`system.${resource === "life" ? "lifePoints" : "kiPool"}.value`]: current }); }); })); }

function balancedEnergySources(actor) { return actor.getFlag(MODULE_ID, "balancedEnergySources") ?? {}; }

async function addBalancedEnergyUnique(actor, transIndex, abilityKey) {
  const catalog = CONFIG.DBU?.uniqueAbilitiesCatalog ?? {};
  const data = catalog[abilityKey];
  if (!data || n(data.tpCost) > 15) return ui.notifications.warn("Balanced Energy may only add a Unique Ability with a base TP cost of 15 or less.");
  const uniques = foundry.utils.deepClone(actor.system.uniqueAbilities ?? []);
  if (uniques.some(unique => unique.abilityKey === abilityKey)) return ui.notifications.warn("That Unique Ability is already on this character.");
  const nextId = uniques.length ? Math.max(...uniques.map(unique => n(unique.id))) + 1 : 1;
  uniques.push({ id: nextId, abilityKey, free: true, advancements: [], restrictions: [] });
  const sources = foundry.utils.deepClone(balancedEnergySources(actor));
  sources[String(nextId)] = { trait: "Spirit Control — Balanced Energy", transformationIndex: transIndex };
  await actor.update({ "system.uniqueAbilities": uniques });
  await actor.setFlag(MODULE_ID, "balancedEnergySources", sources);
  ui.notifications.info(`Balanced Energy added ${data.name} as a free Unique Ability.`);
}

function openBalancedEnergyDialog(actor, transIndex) {
  const transformation = actor.system.transformations?.[transIndex];
  const stackCount = manifestedStacks(transformation);
  const sources = balancedEnergySources(actor);
  const used = Object.values(sources).filter(source => n(source?.transformationIndex) === transIndex).length;
  if (used >= stackCount) return ui.notifications.warn(`Balanced Energy has already granted ${used} Unique ${used === 1 ? "Ability" : "Abilities"} for its ${stackCount} stack${stackCount === 1 ? "" : "s"}.`);
  const existing = new Set((actor.system.uniqueAbilities ?? []).map(unique => unique.abilityKey));
  const choices = Object.entries(CONFIG.DBU?.uniqueAbilitiesCatalog ?? {})
    .filter(([key, data]) => !existing.has(key) && n(data.tpCost) <= 15)
    .sort(([, left], [, right]) => String(left.name).localeCompare(String(right.name)));
  if (!choices.length) return ui.notifications.warn("No unowned Unique Ability with a base TP cost of 15 or less is available.");
  const options = choices.map(([key, data]) => `<option value="${escapeHTML(key)}">${escapeHTML(data.name)} — ${escapeHTML(data.abilityType)} (TP ${n(data.tpCost)}; ${escapeHTML(data.prerequisites || "No prerequisites")})</option>`).join("");
  new Dialog({
    title: "Balanced Energy — Choose Unique Ability",
    content: `<div class="twf-dbu-balanced-energy-dialog"><p>Choose one qualifying Unique Ability for Spirit Control stack ${used + 1} of ${stackCount}. It is added as <strong>Free</strong>; its source remains visible on the Unique Abilities tab.</p><label>Unique Ability <select name="abilityKey">${options}</select></label></div>`,
    buttons: {
      cancel: { label: "Cancel" },
      add: { label: "Add Unique Ability", callback: html => addBalancedEnergyUnique(actor, transIndex, html.find('[name="abilityKey"]').val()) }
    },
    default: "add"
  }, { classes: ["dbu-old", "twf-dbu-balanced-energy-window"] }).render(true);
}

function injectBalancedEnergyControl(sheet, transIndex) {
  const dialog = Object.values(ui.windows ?? {}).find(app => app instanceof Dialog && String(app.title) === "Spirit Control Traits");
  const root = element(dialog?.element);
  if (!root || root.querySelector(".twf-dbu-balanced-energy-control")) return;
  const transformation = sheet.actor.system.transformations?.[transIndex];
  if (!transformation || transformation.catalogKey !== "spirit_control") return;
  const stacks = manifestedStacks(transformation);
  const used = Object.values(balancedEnergySources(sheet.actor)).filter(source => n(source?.transformationIndex) === transIndex).length;
  const detail = root.querySelector(".tf-traits-detail") ?? root;
  detail.insertAdjacentHTML("afterbegin", `<section class="twf-dbu-balanced-energy-control"><div><strong>Balanced Energy</strong><small>Unique Abilities granted: ${used} / ${stacks}</small></div><button type="button" ${used >= stacks ? "disabled" : ""}>Choose Unique Ability</button></section>`);
  detail.querySelector(".twf-dbu-balanced-energy-control button")?.addEventListener("click", () => openBalancedEnergyDialog(sheet.actor, transIndex));
}

function addUniqueKPDisplays(root, actor) {
  const catalog = CONFIG.DBU?.uniqueAbilitiesCatalog ?? {};
  const tier = Math.max(1, n(actor.system.tier));
  root.querySelectorAll(".unique-ability-card:not(.gained-ability)[data-unique-index]").forEach(card => {
    const unique = actor.system.uniqueAbilities?.[n(card.dataset.uniqueIndex)];
    const base = uniqueKPCost(catalog[unique?.abilityKey], tier);
    if (!unique || base === null) return;
    const field = [...card.querySelectorAll(".unique-field")].find(entry => entry.querySelector("label")?.textContent.trim() === "KP Cost");
    if (!field || field.querySelector(".twf-dbu-final-kp, .twf-dbu-maintenance-kp")) return;
    const reduction = uniqueKPReduction(actor, unique, catalog[unique.abilityKey]);
    const finalCost = Math.max(0, base - reduction.total);
    const maintenance = uniqueMaintenanceInfo(unique, catalog[unique.abilityKey]);
    const sourceDetails = [
      reduction.energyControl ? `Energy Control: -${reduction.energyControl}` : "",
      reduction.techniqueMaster ? `Technique Master: -${reduction.techniqueMaster}` : "",
      reduction.spiritControl ? `Spirit Control L3: -${reduction.spiritControl}` : "",
      reduction.shapeshiftDiploma ? `Shapeshift Diploma: -${reduction.shapeshiftDiploma}` : "",
      reduction.spaceTimeConnection ? `Space-Time Connection: -${reduction.spaceTimeConnection}` : ""
    ].filter(Boolean).join(" / ");
    const source = [reduction.energyControl ? `Energy Control/Technique Master: -${reduction.energyControl}` : "", reduction.spiritControl ? `Spirit Control L3: -${reduction.spiritControl}` : "", reduction.spaceTimeConnection ? `Space-Time Connection: -${reduction.spaceTimeConnection}` : ""].filter(Boolean).join(" · ");
    const finalDisplay = reduction.total ? `<span class="twf-dbu-final-kp" title="${escapeHTML(sourceDetails)}">Final KP: ${finalCost}</span>` : "";
    const maintenanceCost = maintenance ? Math.floor(finalCost * maintenance.fraction) : null;
    const maintenanceDisplay = maintenance ? `<span class="twf-dbu-maintenance-kp">Maintenance KP: ${maintenanceCost} <small>(${maintenance.label})</small></span>` : "";
    field.insertAdjacentHTML("beforeend", `${finalDisplay}${maintenanceDisplay}`);
  });
}

function attachUniqueAbilityFixes(root, actor) {
  const catalog = CONFIG.DBU?.uniqueAbilitiesCatalog ?? {};
  root.querySelectorAll(".unique-ability-card:not(.gained-ability)[data-unique-index]").forEach(card => {
    const uniqueIndex = n(card.dataset.uniqueIndex), unique = actor.system.uniqueAbilities?.[uniqueIndex];
    const data = catalog[unique?.abilityKey]; if (!unique || !data) return;
    const source = balancedEnergySources(actor)[String(unique.id)];
    if (source && !card.querySelector(".twf-dbu-unique-source")) {
      const label = card.querySelector(".unique-free-label");
      (label ?? card.querySelector(".unique-header-bar"))?.insertAdjacentHTML(label ? "afterend" : "beforeend", `<span class="twf-dbu-unique-source">Added by ${escapeHTML(source.trait || "Spirit Control — Balanced Energy")}</span>`);
    }
    card.querySelectorAll(".unique-adv-select").forEach((select, advancementIndex) => {
      const selected = unique.advancements?.[advancementIndex]?.advancementId ?? "";
      select.dataset.uniqueIndex = String(uniqueIndex); select.dataset.advIndex = String(advancementIndex);
      select.innerHTML = (data.advancements ?? []).map(advancement => `<option value="${escapeHTML(advancement.id)}" ${advancement.id === selected ? "selected" : ""}>${escapeHTML(advancement.name || advancement.id)}</option>`).join("");
      const row = select.closest("tr");
      row?.querySelector(".unique-adv-free") && (row.querySelector(".unique-adv-free").dataset.uniqueIndex = String(uniqueIndex), row.querySelector(".unique-adv-free").dataset.advIndex = String(advancementIndex));
      row?.querySelector(".unique-adv-amount") && (row.querySelector(".unique-adv-amount").dataset.uniqueIndex = String(uniqueIndex), row.querySelector(".unique-adv-amount").dataset.advIndex = String(advancementIndex));
      row?.querySelector("[data-action='remove-unique-advancement']") && (row.querySelector("[data-action='remove-unique-advancement']").dataset.uniqueIndex = String(uniqueIndex), row.querySelector("[data-action='remove-unique-advancement']").dataset.advIndex = String(advancementIndex));
    });
  });
  addUniqueKPDisplays(root, actor);
}
function addArchetypeFocusTechniqueNotes(root, actor) { const foundation = talentSelection(actor, "archetypeFocus"); if (!foundation || !hasPassiveText(actor.system, /select a foundation\. decrease the critical target/i)) return; root.querySelectorAll(".signature-technique-card[data-technique-id]").forEach(card => { const technique = (actor.system.signatureTechniques ?? []).find(entry => String(entry.id) === card.dataset.techniqueId); const combat = card.querySelector(".tech-combat-section"); if (!technique || technique.foundation !== foundation || !combat || combat.querySelector(".twf-dbu-archetype-focus-note")) return; combat.insertAdjacentHTML("beforeend", '<div class="twf-dbu-archetype-focus-note">Talent: Archetype Focus — Strike &amp; Wound Critical Target -1</div>'); }); }
Hooks.on("renderActorSheet", (app, html) => { if (!isCharacter(app.actor)) return; const root = element(html); if (!root) return; attachUniqueAbilityFixes(root, app.actor); addArchetypeFocusTechniqueNotes(root, app.actor); });

// ----- Character Bases ----------------------------------------------------
// Stored as a module flag so this feature remains compatible with the DBU
// system schema and can be removed without touching the actor's core data.
const BASE_SIZES = { Minor: { cost: 0, dr: "2(bT)", life: "0", squares: "6×6" }, Moderate: { cost: 2, dr: "4(bT)", life: "10(bT)", squares: "12×12" }, Major: { cost: 4, dr: "8(bT)", life: "20(bT)", squares: "24×24" }, Massive: { cost: 8, dr: "16(bT)", life: "40(bT)", squares: "48×48" } };
const BASE_HARDNESS_COSTS = { 1: 0, 2: 1, 3: 2, 4: 4 };
const BASE_QUALITIES = {
  barracks:{name:"Barracks",cost:2,variable:true,occupancy:"2×6",prerequisite:"Personality 4+, 2+ Minions, Room",description:"Stores Minions so they may train and manage the Base. With Training Facilities, one stationed Minion may spend 1 DT each Downtime. Spend +1 DP to increase either dimension by 2; Minions use 4× their normal square occupancy."},
  recruitmentAgency:{name:"Recruitment Agency",cost:2,occupancy:"N/A",prerequisite:"Personality 6+, Barracks",description:"Treat your Barracks Minion total as higher by half the Owner's Personality Score (rounded up) when another Base Quality depends on it."},
  securityDetail:{name:"Security Detail",cost:2,variable:true,occupancy:"N/A",prerequisite:"Personality 6+, Barracks",description:"Spend a Minion to guard the Base; guard Minions join Base combat as Allies with their own Actions and Initiative. Each additional 2 DP permits one more guarding Minion."},
  rrSpace:{name:"R&R Space",cost:1,variable:true,occupancy:"2×2",prerequisite:"Room",description:"Once per Downtime, use Resting without spending DT. Stores Apparel and, with Barracks, a Minion can repair one item. Spend +1 DP to increase either dimension by 4."},
  trainingFacilities:{name:"Training Facilities",cost:6,occupancy:"6×6",prerequisite:"Room",description:"Once per Downtime, use a 1-DT Training Activity without spending DT. Gigantic characters require +2 DP and 10×10 occupancy."},
  medicalFacilities:{name:"Medical Facilities",cost:3,occupancy:"2×4",prerequisite:"Room, Medicine 2+",description:"Advance to the next Recovery option when recovering here. It can also create the listed Restorative, Energizing, Uplifting, Antivenom, and Performance Enhancing Medicines using Medicine checks."},
  culinaryFacilities:{name:"Culinary Facilities",cost:1,occupancy:"2×4",prerequisite:"Room",description:"Cooking checks here gain +2 Natural Result (max 10), and Ingredients may be stored. Spent Minions obtain Ingredients when free: 1–6 Standard, 7–9 Rare, 10 Very Rare."},
  laboratory:{name:"Laboratory",cost:2,occupancy:"4×4",prerequisite:"Room",description:"Knowledge (Science) and Craft checks here gain +2 Natural Result (max 10). Spent Minions can craft Basic Items; 3 can craft a Vehicle and 5 a Battle Jacket."},
  armory:{name:"Armory",cost:1,occupancy:"2×4",prerequisite:"None",description:"Stores any number of Weapons for the Owners. With Barracks, Minions may wield stored Weapons. A spent Minion repairs a Weapon's Break Value when free."},
  communications:{name:"Communications",cost:1,occupancy:"2×2",prerequisite:"Knowledge (Science) 2+",description:"Communicate with the Base from anywhere in its galaxy using a Communicator; spend Minions remotely and allow a Minion to manage Base effects or improvements."},
  environmentalPositioning:{name:"Environmental Positioning",cost:1,occupancy:"N/A",prerequisite:"Knowledge (Science) 2+",description:"The Base exists in a chosen Battle Environment; everyone inside ignores that Environment. Cannot coexist with Traveling Base."},
  hangar:{name:"Hangar",cost:1,variable:true,occupancy:"4×4",prerequisite:"Room",description:"Stores Vehicles and Battle Jackets that fit. Spent Minions fully repair one each when free. Spend +1 DP to increase either dimension by 4."},
  prison:{name:"Prison",cost:2,variable:true,occupancy:"2×2",prerequisite:"Room",description:"Holds Defeated Prisoners. Watched Prisoners trigger alerts and combat if they attempt escape. The Prison's Base damage reduction is multiplied by 5. Spend +1 DP to increase either dimension by 4."},
  armament:{name:"Armament",cost:1,variable:true,occupancy:"1 (Solid)",prerequisite:"None",description:"An in-built Energy turret with +1d8(bT) Wound, Force +5(bT), and 30(bT) KP. Spend +1 DP for another Armament."},
  selfDefenseSystem:{name:"Self-Defense System",cost:2,occupancy:"2×1",prerequisite:"Room, Knowledge (Science) 2+",description:"Assigned Room hinders intruders that fail a Master Perception check, reducing movement by 3/4. Armaments in it can make one Instant attack per round unmanned."},
  cloaking:{name:"Cloaking",cost:4,occupancy:"N/A",prerequisite:"Scholarship 10+",description:"Hides the Base behind illusion, hologram, or invisibility; it cannot be found without prior knowledge or a guide."},
  subBase:{name:"Sub-Base",cost:4,occupancy:"N/A",prerequisite:"None",description:"Adds an underground Base one size smaller with the same Hardness. It survives destruction of the main Base, though qualities occupying the main Base are lost. Cannot coexist with Traveling Base."},
  multiFloorBase:{name:"Multi-Floor Base",cost:2,variable:true,occupancy:"2×2 (Solid)",prerequisite:"Scholarship 5+",description:"Base occupancy is treated as one size smaller and adds a connected Floor. Spend +1 DP for each additional Floor; Floors cannot have Multi-Floor or Sub-Base."},
  travelingBase:{name:"Traveling Base",cost:2,variable:true,occupancy:"1 (Solid)",prerequisite:"Knowledge (Science) 2+",description:"The Base is a Vehicle. Spending 2/3/4 DP establishes Expert/Master/Grandmaster Vehicle crafting TN. It gains Life Systems and Living Space. Cannot coexist with Environmental Positioning or Sub-Base."},
  escapePods:{name:"Escape Pods",cost:2,variable:true,occupancy:"Varies by Vehicle Volume",prerequisite:"None",description:"Adjacent characters can enter an Escape Pod as an Instant Maneuver and eject safely when the Base is destroyed. Spending 2/3/4 DP establishes Qualified/Expert/Master craft TN; +1 DP adds another pod."},
  globalRadar:{name:"Global Radar",cost:1,occupancy:"2×2",prerequisite:"Knowledge (Science) 2+",description:"Spend a Minion to search for a known material, energy source, or Ki Signature; the ARC reports its result when the Minion becomes free."},
  weatherControl:{name:"Weather Control",cost:2,variable:true,occupancy:"N/A",prerequisite:"Knowledge (Science) 3+, planet",description:"Change weather within 10 squares of the Base for one turn; a stationed Minion makes this Instant. Spend +2 DP to affect the entire planet."},
  deployableRobots:{name:"Deployable Robots",cost:2,occupancy:"N/A",prerequisite:"Scholarship 6+, Laboratory",description:"Robotic Minions can be stored outside the Barracks limit and deployed to the Base or within 10 squares. They need no Command Maneuver but cannot be spent normally."},
  protectedSafe:{name:"Protected Safe",cost:1,occupancy:"2×2 (Solid)",prerequisite:"None",description:"Owners securely store Basic/Special Items, Weapons, and Apparel. Non-owners need an Expert Thievery check; Security Detail can trigger an alert when it is targeted."},
  structuralReinforcement:{name:"Structural Reinforcement",cost:4,occupancy:"N/A",prerequisite:"Hardness 3+",description:"Further reinforces the Base, reducing all Damage it suffers by half."},
  reinforcedEntrance:{name:"Reinforced Entrance",cost:2,occupancy:"N/A",prerequisite:"Hardness 2+",description:"Owners can Seal or Unseal entrances. A new entrance requires the Base to be at half maximum Life Points and cannot be Sealed."},
  blutzWaveGenerators:{name:"Blutz Wave Generators",cost:1,occupancy:"1×4 (Solid)",prerequisite:"Knowledge (Science) 3+, Knowledge (Saiyans) 2+",description:"Target a nearby Saiyan to enter Oozaru as an Out-of-Sequence Maneuver without a Full Moon or Tail; the Tail is lost on leaving Oozaru."},
  library:{name:"Library",cost:1,variable:true,occupancy:"2×2",prerequisite:"Room, any Knowledge 2+",description:"Once per Downtime, use Studying without DT. Select a Knowledge option; checks using it here gain +2 Natural Result. Each additional DP adds an option and increases one dimension by 1."},
  trapDoor:{name:"Trap Door",cost:1,variable:true,occupancy:"1×1",prerequisite:"None",description:"Choose Dropped Floor or Catapult. Spend +1 DP for another door or +1 on either dimension; all trap doors on a Floor share the same effect."},
  battleChamber:{name:"Battle Chamber",cost:3,variable:true,occupancy:"4×4",prerequisite:"Knowledge (Science) 2+, Room",description:"An arena/killing chamber. One Minion per 4 squares can guard it. Extra DP expands it or adds Terrain, Climate Conditioning, or Environmental Conditioning."},
  metaCore:{name:"Meta Core",cost:0,special:true,occupancy:"N/A",prerequisite:"None",description:"Special Quality: turns this into an External Living Base with you as Avatar, enabling Meta Clones and Controlled Meta Clones with Cybernetic Enhancement stacks."},
  roomOfSpiritAndTime:{name:"Room of Spirit and Time",cost:0,special:true,occupancy:"2×4 (Solid)",prerequisite:"None",description:"Special Quality: doorway to the Hyperbolic Time Chamber, a Base with Planetary Base, R&R Space (4×8), and Culinary Facilities; grants its stated accelerated training benefits."},
  magicTeleportation:{name:"Magic Teleportation",cost:0,special:true,occupancy:"2×2",prerequisite:"Room, Use Magic 4+",description:"Special Quality: an Owner can make a Master Use Magic check to teleport this Room, its contents, and occupants to a known location, then recall it instantly."},
  planetaryBase:{name:"Planetary Base",cost:0,special:true,occupancy:"N/A",prerequisite:"None",description:"Special Quality: the Base is an entire planet, has no occupancy limit, and may have unlimited non-combat Minions if the planet is occupied."},
  baseEmpowerment:{name:"Base Empowerment",cost:0,special:true,occupancy:"N/A",prerequisite:"Planetary Base",description:"Special Quality: while near the Base's planet, chosen-race members gain +1 Tier and −1 Critical Target for Combat Rolls (minimum 7)."},
  supercomputer:{name:"Supercomputer",cost:0,special:true,occupancy:"2×2 (Solid)",prerequisite:"Scholarship 10+, Knowledge (Science) 4+",description:"Special Quality: spend 5 Minions to make an Android, Neo-Tuffle, or Bio-Android Super Minion; it counts as 5 Minions for the listed Base Qualities."}
};
function rawBasesFor(actor) { const bases = actor.getFlag(MODULE_ID, "bases"); return Array.isArray(bases) ? bases : []; }
function basesFor(actor) { const bonuses = downtimeBenefits(actor).devPointBonuses; return foundry.utils.deepClone(rawBasesFor(actor)).map(base => ({ ...base, devPoints: baseNumber(base.devPoints) + n(bonuses[base.id]) })); }
function baseNumber(value, fallback = 0) { const result = Number(value); return Number.isFinite(result) ? Math.max(0, result) : fallback; }
function baseSpent(base) { return (base.freeSize ? 0 : BASE_SIZES[base.size]?.cost ?? 0) + (BASE_HARDNESS_COSTS[base.hardness] ?? 0) + (base.qualities ?? []).reduce((total, quality) => total + (BASE_QUALITIES[quality.key]?.cost ?? 0) + baseNumber(quality.extra), 0); }
function baseOptionList(values, selected) { return values.map(value => `<option value="${escapeHTML(value)}" ${value === selected ? "selected" : ""}>${escapeHTML(value)}</option>`).join(""); }
function baseQualityHTML(base, quality) { const data = BASE_QUALITIES[quality.key]; const edit = base.editMode; const options = `<option value="">Choose a Quality…</option>${Object.entries(BASE_QUALITIES).map(([key, entry]) => `<option value="${key}" ${quality.key === key ? "selected" : ""}>${escapeHTML(entry.name)}${entry.special ? " (Special)" : ""}</option>`).join("")}`; const remove = `<button type="button" class="twf-dbu-base-quality-delete" title="Remove ${escapeHTML(data?.name ?? "Quality")}">×</button>`; const editRow = `<div class="twf-dbu-base-quality-edit">${edit ? `<select class="twf-dbu-base-quality-select">${options}</select>${remove}` : ""}</div>`; if (!data) return `<article class="twf-dbu-base-quality" data-base-id="${base.id}" data-quality-id="${quality.id}">${edit ? editRow : "<em>Unselected Quality</em>"}</article>`; const cost = data.special ? "Special / GM approval" : `${data.cost}${data.variable ? "+" : ""} DP${baseNumber(quality.extra) ? ` + ${baseNumber(quality.extra)} DP improvements` : ""}`; return `<article class="twf-dbu-base-quality ${data.special ? "special" : ""}" data-base-id="${base.id}" data-quality-id="${quality.id}">${edit ? editRow : `<h4>${escapeHTML(data.name)}${data.special ? " <small>Special / GM approval</small>" : ""}</h4>`}<div class="twf-dbu-base-quality-meta"><span><b>Dev Point Cost:</b> ${cost}</span><span><b>Square Occupancy:</b> ${escapeHTML(data.occupancy)}</span><span><b>Prerequisite:</b> ${escapeHTML(data.prerequisite)}</span></div>${data.variable && edit ? `<label class="twf-dbu-base-extra">Additional improvement DP <input type="number" min="0" value="${baseNumber(quality.extra)}" class="twf-dbu-base-quality-extra"></label>` : ""}<p>${escapeHTML(data.description)}</p></article>`; }
function baseCardHTML(base) { const size = BASE_SIZES[base.size] ?? BASE_SIZES.Minor; const used = baseSpent(base); const maximum = baseNumber(base.devPoints); const edit = !!base.editMode; const remove = '<button type="button" class="twf-dbu-base-delete" title="Remove Base">×</button>'; const ledger = `<span class="twf-dbu-base-ledger ${used > maximum ? "over" : ""}">Used: ${used}/${maximum} DP</span>`; const header = edit ? `<div class="twf-dbu-base-fields"><label>Name <input class="twf-dbu-base-field" data-field="name" value="${escapeHTML(base.name)}"></label><label>Type <select class="twf-dbu-base-field" data-field="type">${baseOptionList(["Normal", "External Living", "Internal Living"], base.type)}</select></label><label>Size <select class="twf-dbu-base-field" data-field="size">${baseOptionList(Object.keys(BASE_SIZES), base.size)}</select></label><label>Dev Points <input type="number" min="0" class="twf-dbu-base-field" data-field="devPoints" value="${maximum}"></label>${remove}</div>` : `<div class="twf-dbu-base-use-summary"><strong>${escapeHTML(base.name)}</strong><div class="twf-dbu-base-use-values"><span>Type: <b>${escapeHTML(base.type)}</b></span><span>Size: <b>${escapeHTML(base.size)}</b></span><span>Squares: <b>${size.squares}</b></span></div></div>`; const rowTwo = edit ? `<label class="twf-dbu-base-hardness">Hardness <select class="twf-dbu-base-field" data-field="hardness">${baseOptionList(["1", "2", "3", "4"], String(base.hardness))}</select></label><label class="twf-dbu-base-free"><input type="checkbox" class="twf-dbu-base-field" data-field="freeSize" ${base.freeSize ? "checked" : ""}> Free size</label>${ledger}` : `<span class="twf-dbu-base-use-stat">Damage Reduction: ${size.dr}</span><span class="twf-dbu-base-use-stat">Life Points: ${size.life}</span>${ledger}`; return `<article class="twf-dbu-base-card ${edit ? "editing" : "using"}" data-base-id="${base.id}"><header>${header}</header><div class="twf-dbu-base-controls"><label class="twf-dbu-base-mode"><input type="checkbox" class="twf-dbu-base-field" data-field="editMode" ${edit ? "checked" : ""}><span class="twf-dbu-toggle-track"><span></span></span> Edit mode</label>${rowTwo}</div><section class="twf-dbu-base-qualities"><div class="twf-dbu-base-qualities-title">Rooms & Base Qualities</div>${(base.qualities ?? []).map(quality => baseQualityHTML(base, quality)).join("") || "<p class=\"twf-dbu-base-empty\">No qualities added.</p>"}${edit ? `<button type="button" class="twf-dbu-base-quality-add"><b>+</b> Add Quality</button>` : ""}</section></article>`; }
function basesHTML(actor) { const bases = basesFor(actor); return `<section class="bio-section twf-dbu-bases"><div class="section-header">Bases</div>${bases.map(baseCardHTML).join("")}<button type="button" class="twf-dbu-base-add" title="Add Base"><b>+</b></button></section>`; }
const BASE_SCROLL_POSITIONS = new Map();
function rememberBaseScroll(root, actor) { const sheetBody = root.querySelector(".sheet-body"); if (!sheetBody) return; const maximum = Math.max(0, sheetBody.scrollHeight - sheetBody.clientHeight); BASE_SCROLL_POSITIONS.set(actor.uuid, { top: sheetBody.scrollTop, atBottom: maximum - sheetBody.scrollTop <= 2 }); }
function preserveSheetScroll(root, actor) { const sheetBody = root.querySelector(".sheet-body"); if (!sheetBody) return; const saved = BASE_SCROLL_POSITIONS.get(actor.uuid); let restoring = !!saved; sheetBody.addEventListener("scroll", () => { if (!restoring) rememberBaseScroll(root, actor); }, { passive: true }); if (!saved) return; const restore = () => { const maximum = Math.max(0, sheetBody.scrollHeight - sheetBody.clientHeight); sheetBody.scrollTop = saved.atBottom ? maximum : Math.min(saved.top, maximum); }; requestAnimationFrame(() => requestAnimationFrame(() => { restore(); setTimeout(() => { restore(); BASE_SCROLL_POSITIONS.delete(actor.uuid); restoring = false; }, 75); })); }
async function updateBases(actor, change) { const bases = foundry.utils.deepClone(rawBasesFor(actor)); change(bases); await actor.setFlag(MODULE_ID, "bases", bases); }
function attachBases(root, actor) { const notes = root.querySelector(".bio-section.notes"); if (!notes || root.querySelector(".twf-dbu-bases")) return; notes.insertAdjacentHTML("afterend", basesHTML(actor)); if (!actor.isOwner) return; const update = change => { rememberBaseScroll(root, actor); return updateBases(actor, change); }; root.querySelector(".twf-dbu-base-add")?.addEventListener("click", () => update(bases => bases.push({ id: foundry.utils.randomID(), name: "New Base", type: "Normal", size: "Minor", devPoints: 0, hardness: 1, freeSize: false, editMode: true, qualities: [] }))); root.querySelectorAll(".twf-dbu-base-delete").forEach(button => button.addEventListener("click", event => update(bases => bases.splice(bases.findIndex(base => base.id === event.currentTarget.closest("[data-base-id]")?.dataset.baseId), 1)))); root.querySelectorAll(".twf-dbu-base-field").forEach(field => field.addEventListener("change", event => update(bases => { const base = bases.find(entry => entry.id === event.currentTarget.closest("[data-base-id]")?.dataset.baseId); if (!base) return; const key = event.currentTarget.dataset.field; const value = event.currentTarget.type === "checkbox" ? event.currentTarget.checked : event.currentTarget.value; base[key] = ["devPoints", "hardness"].includes(key) ? baseNumber(value) : value; if (key === "type" && base.type !== "Normal") { if (!base.devPoints) base.devPoints = 3; base.freeSize = true; } }))); root.querySelectorAll(".twf-dbu-base-quality-add").forEach(button => button.addEventListener("click", event => update(bases => bases.find(base => base.id === event.currentTarget.closest("[data-base-id]")?.dataset.baseId)?.qualities.push({ id: foundry.utils.randomID(), key: "", extra: 0 })))); root.querySelectorAll(".twf-dbu-base-quality-delete").forEach(button => button.addEventListener("click", event => update(bases => { const base = bases.find(entry => entry.id === event.currentTarget.closest("[data-base-id]")?.dataset.baseId); const qualityId = event.currentTarget.closest("[data-quality-id]")?.dataset.qualityId; if (base) base.qualities = base.qualities.filter(entry => entry.id !== qualityId); }))); root.querySelectorAll(".twf-dbu-base-quality-select, .twf-dbu-base-quality-extra").forEach(field => field.addEventListener("change", event => update(bases => { const base = bases.find(entry => entry.id === event.currentTarget.closest("[data-base-id]")?.dataset.baseId); const quality = base?.qualities.find(entry => entry.id === event.currentTarget.closest("[data-quality-id]")?.dataset.qualityId); if (!quality) return; if (event.currentTarget.classList.contains("twf-dbu-base-quality-select")) quality.key = event.currentTarget.value; else quality.extra = baseNumber(event.currentTarget.value); }))); }
function applyCatalogFixes() {
  applyTechniqueTPOverrides();
  addMagicalFlavor();
  addCyberneticEnhancement();
  addAuraFixes();
}
Hooks.once("init", () => { if (game.system?.id === SYSTEM_ID) applyCatalogFixes(); });
Hooks.once("ready", async () => { if (game.system?.id !== SYSTEM_ID) return; applyCatalogFixes(); try { await Promise.all([patchSheet(), patchActor()]); } catch (error) { console.error(`${MODULE_ID} | Patch failure.`, error); ui.notifications.error("TWF DBU Fixes could not patch DBU. See the browser console."); } });
Hooks.on("renderActorSheet", (app, html) => { if (!isCharacter(app.actor)) return; const root = element(html); if (!root) return; preserveSheetScroll(root, app.actor); const traits = root.querySelector(".traits-container"); if (traits) { attachTraitDisplayControl(root, app.actor); attachGeneticMajinControls(root, app.actor); if (!traits.querySelector(".twf-dbu-bestial-section")) { const section = bestialSection(app.actor); if (section) { traits.insertAdjacentHTML("beforeend", section); attachBestialListeners(root, app); } } if (!traits.querySelector(".twf-dbu-omega-powers")) { const section = omegaTraitsHTML(app.actor); if (section) traits.insertAdjacentHTML("beforeend", section); } applyTraitDisplayState(root, app.actor); attachTraitDisplayStateListeners(root, app.actor); } attachBases(root, app.actor); addTechniqueDiagnostics(root, app.actor); attachShapeshiftVehicleStatus(root, app.actor); attachTechniqueLinkControls(root, app); attachTechniqueTransferControls(root, app.actor); attachTransformationOrderControls(root, app.actor); attachTokenVariantArt(root, app.actor); attachBasicInfoNameControl(root, app.actor); attachRacialLifeModifierControl(root, app.actor); attachModifyKiControl(root, app.actor); attachCraftSpecialties(root, app); addCraftSkillRows(root, app.actor); attachSkillColumns(root, app); attachTalentControls(root, app); attachDowntimeHistoryChoices(root, app); attachDowntimeLifetimeControls(root, app.actor); attachDowntimeUseAgain(root, app); });
Hooks.on("renderActorSheet", (app, html) => { if (!isCharacter(app.actor)) return; const root = element(html); if (!root) return; attachShapeshiftWeaponStatus(root, app.actor); attachShapeshiftWeaponTechniqueNotes(root, app.actor); });
