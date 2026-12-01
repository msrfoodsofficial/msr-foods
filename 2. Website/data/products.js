/**
 * =======================================================================
 * PRODUCT CATALOG & INVENTORY DATA
 * =======================================================================
 * To add, modify, or remove products:
 * - Update the PRODUCTS array below.
 * - Each item automatically generates a shop card, product details page,
 *   cart line item, and checkout line.
 * =======================================================================
 */

const PRODUCTS = [
  {
    id: "msr-500",
    slug: "honey-nut-mix-500g",
    group: "honey-nut-mix",
    name: "MSR Honey Nut Mix",
    title: "HONEY NUT MIX (500g)",
    subtitle: "Artisanal Roasted Dry Fruits Drenched in Raw Mountain Honey",
    weight: "500g",
    netWeight: "500g",
    price: 1999,
    comparePrice: null,
    stock: 45,
    featured: true,
    badge: "Most Popular",
    maxQty: 20,
    img: {
      front: "assets/images/products/front.webp",
      back: "assets/images/products/back.webp",
      pair: "assets/images/products/pair.webp"
    },
    shortDesc: "A nourishing artisanal blend of almonds, walnuts, cashews, pistachios and peanuts drenched in 100% pure mountain honey.",
    fullDesc: "MSR Honey Nut Mix brings together hand-selected roasted almonds, crunchy walnuts, buttery cashews, pistachios, and peanuts with rich golden honey in one premium blend. It is an energizing, convenient snack for busy mornings, active gym lifestyles, or any moment you crave pure wholesome sweetness.",
    packaging: "Airtight clear jar with double freshness hygiene seal",
    shelfLife: "12 months from packing date",
    note: ""
  },
  {
    id: "msr-1kg",
    slug: "honey-nut-mix-1kg",
    group: "honey-nut-mix",
    name: "MSR Honey Nut Mix",
    title: "HONEY NUT MIX (1kg Family Pack)",
    subtitle: "Value Family Jar for Daily Immunity & Natural Energy",
    weight: "1kg",
    netWeight: "1kg (1000g)",
    price: 3799,
    comparePrice: null,
    stock: 25,
    featured: true,
    badge: "Best Value",
    maxQty: 20,
    img: {
      front: "assets/images/products/1kg.webp?v=3",
      back: "assets/images/products/back.webp",
      pair: "assets/images/products/pair.webp"
    },
    shortDesc: "Double the nutritious goodness for the whole household with our 1kg value family pack.",
    fullDesc: "Double the goodness for the entire household. Packed with essential micronutrients, healthy unsaturated fats, minerals, and natural slow-burning energy. Ideal for sharing with family or stocking your pantry for the month.",
    packaging: "Heavyweight pantry jar with double seal protection",
    shelfLife: "12 months from packing date",
    note: "Photo shows signature jar style. 1kg jar packed in the same luxury double-seal packaging."
  },
  {
    id: "msr-250",
    slug: "honey-nut-mix-250g",
    group: "honey-nut-mix",
    name: "MSR Honey Nut Mix",
    title: "HONEY NUT MIX (250g Starter Jar)",
    subtitle: "Compact Snacking Jar · Perfect Daily Portion & Trial Size",
    weight: "250g",
    netWeight: "250g",
    price: 1199,
    comparePrice: null,
    stock: 60,
    featured: true,
    prominent: true,
    badge: "✨ New Starter Size",
    maxQty: 20,
    img: {
      front: "assets/images/products/250g.webp?v=3",
      back: "assets/images/products/back.webp",
      pair: "assets/images/products/pair.webp"
    },
    shortDesc: "The perfect introduction to pure honey-roasted nuts. Convenient compact jar for desk snacking or travel.",
    fullDesc: "The brand new 250g edition gives you the exact same gold-standard recipe of whole California almonds, Kashmiri walnuts, roasted cashews, Iranian pistachios, and peanuts drenched in raw mountain honey in an ultra-portable, convenient personal jar.",
    packaging: "Compact airtight jar with tamper-proof seal",
    shelfLife: "12 months from packing date",
    note: "✨ New arrival: perfect personal trial size for healthy desk or gym snacking."
  },
  {
    id: "msr-bundle-3",
    slug: "honey-nut-mix-pack-of-3",
    group: "honey-nut-mix",
    name: "MSR Honey Nut Mix",
    title: "HONEY NUT MIX (Pack of 3 — Luxury Gift Box)",
    subtitle: "All 3 Signature Sizes (250g, 500g & 1kg) in Premium Gift Packaging",
    weight: "Pack of 3",
    netWeight: "Pack of 3 (250g + 500g + 1kg)",
    price: 6500,
    comparePrice: 6997,
    stock: 35,
    featured: true,
    badge: "🎁 Pack of 3 / Luxury Gift Box",
    maxQty: 10,
    img: {
      front: "assets/images/products/pack3-1.webp?v=2",
      back: "assets/images/products/pack3-2.webp?v=2",
      pair: "assets/images/products/pack3-3.webp?v=2"
    },
    gallery: [
      "assets/images/products/pack3-1.webp?v=2",
      "assets/images/products/pack3-2.webp?v=2",
      "assets/images/products/pack3-3.webp?v=2"
    ],
    shortDesc: "Exclusive Pack of 3 Luxury Gift Box containing all 3 sizes: 250g, 500g, and 1kg in premium gift packaging with special double discount.",
    fullDesc: "Experience the complete MSR Natural Foods collection in our exclusive Pack of 3 Luxury Gift Box. Contains all three signature jars: the 250g Starter Jar (perfect for desk and travel), the 500g Everyday Jar (pantry best-seller), and the 1kg Family Pack (maximum nutrition for the whole household) — beautifully presented in premium gift packaging with double freshness seals on every jar.",
    packaging: "Premium Luxury Gift Box packaging with 3 individually sealed airtight jars",
    shelfLife: "12 months from packing date",
    note: "🎁 Special Pack of 3 / Gift Box: Includes 250g + 500g + 1kg in premium packaging with special double discount."
  }
];

const INGREDIENTS = [
  { name: "Honey", key: "honey", img: "assets/images/ingredients/honey.webp", desc: "100% raw unprocessed mountain honey rich in natural enzymes." },
  { name: "Almonds", key: "almonds", img: "assets/images/ingredients/almonds.webp", desc: "Crisp California-grade almonds rich in Vitamin E & antioxidants." },
  { name: "Walnuts", key: "walnuts", img: "assets/images/ingredients/walnuts.webp", desc: "High in Omega-3 fatty acids for cognitive performance & brain health." },
  { name: "Cashews", key: "cashews", img: "assets/images/ingredients/cashews.webp", desc: "Delicately roasted cashews delivering creamy texture & essential zinc." },
  { name: "Pistachios", key: "pistachios", img: "assets/images/ingredients/pistachios.webp", desc: "Premium Iranian pistachios packed with lutein, protein & fiber." },
  { name: "Peanuts", key: "peanuts", img: "assets/images/ingredients/peanuts.webp", desc: "Golden roasted peanuts providing heart-healthy fats & crunch." },
  { name: "Pumpkin Seeds", key: "pumpkin_seeds", img: "assets/images/ingredients/pumpkin_seeds.webp", desc: "Nutrient-dense raw green pepitas rich in zinc, magnesium & plant protein." },
  { name: "Sunflower Seeds", key: "sunflower_seeds", img: "assets/images/ingredients/sunflower_seeds.webp", desc: "Crisp shelled sunflower kernels packed with Vitamin E, selenium & healthy fats." },
  { name: "Sesame Seeds", key: "sesame_seeds", img: "assets/images/ingredients/sesame_seeds.webp", desc: "Toasted golden sesame seeds delivering rich calcium, copper & nutty aroma." }
];

const LABEL_NUTRITION_500G = {
  energy: 2285,
  energyUnit: "kcal",
  protein: 58.0,
  totalFat: 140.0,
  saturatedFat: 17.0,
  unsaturatedFat: 123.0,
  carbohydrates: 242.5,
  dietaryFiber: 22.0,
  totalSugars: 199.5,
  sodium: 31
};

const LABEL_VITAMINS_MINERALS_500G = [
  { name: "Vitamin E", amount: 26.5, decimals: 1, unit: "mg" },
  { name: "Vitamin B1 (Thiamine)", amount: 1.50, decimals: 2, unit: "mg" },
  { name: "Vitamin B2 (Riboflavin)", amount: 0.80, decimals: 2, unit: "mg" },
  { name: "Vitamin B6", amount: 1.50, decimals: 2, unit: "mg" },
  { name: "Folate (Vitamin B9)", amount: 327.5, decimals: 1, unit: "µg" },
  { name: "Vitamin A", amount: 3.5, decimals: 1, unit: "µg" },
  { name: "Vitamin C", amount: 4.0, decimals: 1, unit: "mg" },
  { name: "Zinc", amount: 11.70, decimals: 2, unit: "mg" },
  { name: "Magnesium", amount: 696, decimals: 0, unit: "mg" },
  { name: "Iron", amount: 14.10, decimals: 2, unit: "mg" }
];

function getNutritionForWeight(weightStr) {
  let mult = 1.0;
  const w = String(weightStr || "").toLowerCase();
  if (w.includes("250")) mult = 0.5;
  else if (w.includes("1kg") || w.includes("1000")) mult = 2.0;
  else if (w.includes("pack of 3") || w.includes("gift box") || w.includes("1.75")) mult = 3.5;
  else mult = 1.0;

  const fmt = (n, decimals = 1) => {
    const v = n * mult;
    if (decimals === 0) {
      return Math.round(v).toLocaleString();
    }
    if (v >= 1000) {
      return (Number.isInteger(v) ? v : Number(v.toFixed(decimals))).toLocaleString();
    }
    return v.toFixed(decimals);
  };

  return {
    multiplier: mult,
    energy: `${fmt(LABEL_NUTRITION_500G.energy, 0)} kcal`,
    protein: `${fmt(LABEL_NUTRITION_500G.protein, 1)} g`,
    totalFat: `${fmt(LABEL_NUTRITION_500G.totalFat, 1)} g`,
    saturatedFat: `${fmt(LABEL_NUTRITION_500G.saturatedFat, 1)} g`,
    unsaturatedFat: `${fmt(LABEL_NUTRITION_500G.unsaturatedFat, 1)} g`,
    carbohydrates: `${fmt(LABEL_NUTRITION_500G.carbohydrates, 1)} g`,
    dietaryFiber: `${fmt(LABEL_NUTRITION_500G.dietaryFiber, 1)} g`,
    totalSugars: `${fmt(LABEL_NUTRITION_500G.totalSugars, 1)} g`,
    sodium: `${fmt(LABEL_NUTRITION_500G.sodium, 0)} mg`,
    vitamins: LABEL_VITAMINS_MINERALS_500G.map(v => ({
      name: v.name,
      amount: `${fmt(v.amount, v.decimals)} ${v.unit}`
    }))
  };
}

const NUTRITION_FACTS = [
  ["Energy (Calories)", "2,285 kcal"],
  ["Protein", "58.0 g"],
  ["Total Fat", "140.0 g"],
  ["- Saturated Fat", "17.0 g"],
  ["- Unsaturated Fat", "123.0 g"],
  ["Carbohydrates", "242.5 g"],
  ["- Dietary Fiber", "22.0 g"],
  ["- Total Sugars", "199.5 g"],
  ["Sodium", "31 mg"]
];

const FAQS = [
  ["Is the honey 100% pure?", "Yes. We source unadulterated, pure natural honey with zero added refined sugars, corn syrups, or artificial preservatives."],
  ["How should I store the jar once opened?", "Keep in a cool, dry pantry away from direct sunlight. Keep the jar tightly closed after each use as stated on our label."],
  ["How long does delivery take in Pakistan?", "Orders across major cities (Lahore, Karachi, Islamabad, Rawalpindi, Peshawar) arrive in 3–5 working days (1–2 days in Kohat with FREE local delivery)."],
  ["What payment options do you support?", "We primarily offer Cash on Delivery (COD) nationwide across Pakistan. We also support online payments / direct bank transfers on request — contact our WhatsApp support at +92 315 9935600 after placing your order. For COD, please keep the exact cash amount ready for the delivery rider."]
];

if (typeof window !== "undefined") {
  window.DEFAULT_PRODUCTS = PRODUCTS.slice();
  window.PRODUCTS = PRODUCTS;
  window.INGREDIENTS = INGREDIENTS;
  window.NUTRITION_FACTS = NUTRITION_FACTS;
  window.LABEL_NUTRITION_500G = LABEL_NUTRITION_500G;
  window.LABEL_VITAMINS_MINERALS_500G = LABEL_VITAMINS_MINERALS_500G;
  window.getNutritionForWeight = getNutritionForWeight;
  window.FAQS = FAQS;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { PRODUCTS, INGREDIENTS, NUTRITION_FACTS, LABEL_NUTRITION_500G, LABEL_VITAMINS_MINERALS_500G, getNutritionForWeight, FAQS };
}
