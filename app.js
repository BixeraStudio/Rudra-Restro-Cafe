/**
 * ============================================================================
 * RRUDRA RESTRO-CAFE (রুদ্র রেস্তোরাঁ-ক্যাফে) — PURE VANILLA JAVASCRIPT
 * Zero frameworks, zero build tools, relative paths (./) for GitHub Pages.
 * ============================================================================
 */

const CAFE_INFO = {
  name: "RRUDRA RESTRO-CAFE",
  bengaliName: "রুদ্র রেস্তোরাঁ-ক্যাফে",
  phoneRaw: "916295692660",
  phoneDisplay: "06295 692 660",
  address: "AJC BOSE B. GARDEN, 64/7, Andul 1st Bye Ln, Howrah, West Bengal 711109",
  plusCode: "H78W+2R Howrah, West Bengal",
  googleOrderUrl:
    "https://www.google.com/searchviewer/42?cvd=CLw_EicKJeICIjIgEhkiF9LX29IPEQoNL2cvMTF6Y2h4cHducxgBOgMI8A0%3D&hl=en-IN&gl=in&fo_m=MfohQo559jFvMUOzJVpjPL1YMfZ3bInYwBDuMfaXTPp5KXh-&utm_source=tactile&gei=zt0ga_j-GbKmseMPo8S2oAk&ei=zt0ga_j-GbKmseMPo8S2oAk&fo_s=OA&opi=79508299&orderType=1&ebb=1&cs=0&foub=mcpp",
  driveMenuUrl:
    "https://drive.google.com/file/d/1x_hiHaW6thb7rlnsT2844RpX3-l5n5hj/view?usp=drivesdk",
  zomatoUrl:
    "https://www.zomato.com/kolkata/restaurants?q=Rrudra+Restro+Cafe+Howrah",
  swiggyUrl:
    "https://www.swiggy.com/search?query=Rrudra+Restro+Cafe+Howrah",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rrudra+Restro+Cafe+AJC+Bose+B+Garden+64%2F7+Andul+1st+Bye+Ln+Howrah+711109",
  promoCode: "RRUDRA10"
};

const CATEGORY_LABELS = {
  all: "All Dishes",
  "crispy-rolls": "Crispy Bites & Rolls",
  "seafood-dry": "Seafood & Fish Dry",
  "veg-gravy": "Veg Gravy",
  "chicken-gravy": "Chicken Gravy",
  "seafood-gravy": "Fish & Prawns Gravy",
  "fried-rice": "Fried Rice",
  noodles: "Hakka & Wok Noodles"
};

const MENU_ITEMS = [
  // === FEATURED SPECIALTY ===
  {
    id: "drums-of-heaven",
    name: "Drums of Heaven",
    category: "crispy-rolls",
    price: 299,
    diet: "non-veg",
    featured: true,
    badge: "Most Reviewed Specialty",
    image: "./assets/images/drums-of-heaven.jpg",
    desc: "Our signature crispy chicken lollipops tossed in glossy sweet-spicy garlic glaze, roasted peanuts & fresh scallions."
  },
  {
    id: "butterfly-shrimps",
    name: "Butterfly Shrimps",
    category: "seafood-dry",
    price: 349,
    diet: "non-veg",
    featured: true,
    badge: "Google Menu Highlight",
    image: "./assets/images/butterfly-shrimps.jpg",
    desc: "Golden panko-crusted tail-on butterfly shrimps served sizzling with house sweet chilli dip & fresh lemon wedges."
  },
  {
    id: "paneer-chilli-gravy",
    name: "Paneer Chilli Gravy",
    category: "veg-gravy",
    price: 320,
    diet: "veg",
    featured: true,
    badge: "Veg Bestseller",
    image: "./assets/images/paneer-chilli-gravy.jpg",
    desc: "Soft cottage cheese cubes simmered in rich Indo-Chinese soy-garlic chilli gravy with crisp bell peppers & sesame."
  },
  {
    id: "dragon-chicken-gravy",
    name: "Dragon Chicken Gravy",
    category: "chicken-gravy",
    price: 299,
    diet: "non-veg",
    featured: true,
    badge: "Chef's Pick",
    image: "./assets/images/dragon-chicken-gravy.jpg",
    desc: "Fiery wok-tossed chicken with roasted cashews, red chillies, spring onions & aromatic dragon sauce."
  },
  {
    id: "mix-fried-rice",
    name: "Mix Fried Rice",
    category: "fried-rice",
    price: 349,
    diet: "non-veg",
    featured: true,
    badge: "Loaded Bowl",
    image: "./assets/images/mix-fried-rice.jpg",
    desc: "Fragrant wok-tossed rice loaded with chicken, egg, juicy prawns and fresh mushroom."
  },
  {
    id: "chicken-schezwan-noodles",
    name: "Chicken Schezwan Noodles",
    category: "noodles",
    price: 299,
    diet: "non-veg",
    featured: true,
    badge: "Fan Favourite",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Smoky wok-tossed Hakka noodles infused with house-made spicy Schezwan chilli paste, chicken & crunchy peppers."
  },

  // === SEAFOOD & FISH DRY ===
  {
    id: "hot-garlic-fish-dry",
    name: "Hot Garlic Fish Dry",
    category: "seafood-dry",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/hot-garlic-prawns.jpg",
    desc: "Crispy boneless fish fillets tossed in roasted garlic, crushed red chilli & scallions."
  },
  {
    id: "schezwan-fish-dry",
    name: "Schezwan Fish Dry",
    category: "seafood-dry",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/chilli-chicken-dry.jpg",
    desc: "Wok-tossed crispy fish bites coated in bold, spicy Schezwan pepper sauce."
  },
  {
    id: "lemon-fish-dry",
    name: "Lemon Fish Dry",
    category: "seafood-dry",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/spicy-fish-stick.jpg",
    desc: "Zesty pan-tossed fish strips glazed with fresh lemon juice, herbs & cracked black pepper."
  },
  {
    id: "shanghai-fish-dry",
    name: "Shanghai Fish Dry",
    category: "seafood-dry",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/braided-fish-fritters.jpg",
    desc: "Crispy golden fish tossed in savory Shanghai-style aromatic soy & ginger seasoning."
  },
  {
    id: "hong-kong-fish-dry",
    name: "Hong Kong Fish Dry",
    category: "seafood-dry",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/dragon-chicken-gravy.jpg",
    desc: "Delicate fish morsels stir-fried with red chillies, bell peppers & Hong Kong spice blend."
  },
  {
    id: "prawns-chilli-dry",
    name: "Prawns Chilli Dry",
    category: "seafood-dry",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/hot-garlic-prawns.jpg",
    desc: "Juicy prawns seared on high flame with green chillies, diced onions & capsicum."
  },
  {
    id: "prawns-manchurian-dry",
    name: "Prawns Manchurian Dry",
    category: "seafood-dry",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/hot-garlic-prawns.jpg",
    desc: "Crisp prawns glazed in classic dark garlic-ginger Manchurian reduction."
  },
  {
    id: "hot-garlic-prawns-dry",
    name: "Hot Garlic Prawns Dry",
    category: "seafood-dry",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/hot-garlic-prawns.jpg",
    desc: "Whole spiced prawns tossed with golden fried garlic chips & dried red chillies."
  },
  {
    id: "prawns-torpedo-dry",
    name: "Prawns Torpedo Dry",
    category: "seafood-dry",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/prawns-torpedo.jpg",
    desc: "Crunchy golden torpedo-breaded prawns served with sweet chilli sauce & lemon."
  },

  // === VEG GRAVY ===
  {
    id: "veg-manchurian-gravy",
    name: "Veg Manchurian Gravy",
    category: "veg-gravy",
    price: 249,
    diet: "veg",
    image: "./assets/images/veg-manchurian-gravy.jpg",
    desc: "Crispy mixed-vegetable dumplings simmered in savory ginger-garlic Manchurian gravy."
  },
  {
    id: "paneer-manchurian-gravy",
    name: "Paneer Manchurian Gravy",
    category: "veg-gravy",
    price: 320,
    diet: "veg",
    image: "./assets/images/paneer-chilli-gravy.jpg",
    desc: "Golden paneer cubes in glossy dark soy-coriander Manchurian gravy."
  },
  {
    id: "crispy-chilli-baby-corn-gravy",
    name: "Crispy Chilli Baby Corn Gravy",
    category: "veg-gravy",
    price: 249,
    diet: "veg",
    image: "./assets/images/dragon-chicken-gravy.jpg",
    desc: "Crunchy batter-fried baby corn folded into tangy chilli-garlic gravy."
  },
  {
    id: "mushroom-chilli-gravy",
    name: "Mushroom Chilli Gravy",
    category: "veg-gravy",
    price: 320,
    diet: "veg",
    image: "./assets/images/paneer-chilli-gravy.jpg",
    desc: "Tender button mushrooms cooked in spicy soy-pepper gravy with spring onions."
  },
  {
    id: "paneer-65-gravy",
    name: "Paneer 65 Gravy",
    category: "veg-gravy",
    price: 320,
    diet: "veg",
    image: "./assets/images/paneer-chilli-gravy.jpg",
    desc: "Spiced southern-Indo fusion paneer simmered with curry leaves & aromatic red chilli masala."
  },

  // === CHICKEN GRAVY ===
  {
    id: "chilli-chicken-gravy",
    name: "Chilli Chicken Gravy",
    category: "chicken-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/chilli-chicken-dry.jpg",
    desc: "Kolkata's all-time favourite juicy chicken chunks in dark soy, green chilli & capsicum gravy."
  },
  {
    id: "chicken-manchurian-gravy",
    name: "Chicken Manchurian Gravy",
    category: "chicken-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/dragon-chicken-gravy.jpg",
    desc: "Tender chicken bites in comforting garlic-ginger & coriander Manchurian gravy."
  },
  {
    id: "chicken-65-gravy",
    name: "Chicken 65 Gravy",
    category: "chicken-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/chicken-65-gravy.jpg",
    desc: "Boldly spiced chicken cooked with aromatic curry leaves, green chillies & tangy masala."
  },
  {
    id: "smoky-sauce-chicken-gravy",
    name: "Smoky Sauce Chicken Gravy",
    category: "chicken-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/chicken-65-gravy.jpg",
    desc: "Char-kissed chicken simmered in rich smoky barbecue-chilli house gravy."
  },
  {
    id: "hot-garlic-chicken-gravy",
    name: "Hot Garlic Chicken Gravy",
    category: "chicken-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/chicken-65-gravy.jpg",
    desc: "Succulent chicken in vibrant red hot-garlic gravy bursting with roasted garlic aroma."
  },
  {
    id: "butter-garlic-chicken-gravy",
    name: "Butter Garlic Chicken Gravy",
    category: "chicken-gravy",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/chilli-chicken-dry.jpg",
    desc: "Velvety butter & caramelized garlic sauce coating tender wok-seared chicken."
  },
  {
    id: "schezwan-chicken-gravy",
    name: "Schezwan Chicken Gravy",
    category: "chicken-gravy",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/dragon-chicken-gravy.jpg",
    desc: "Fiery Schezwan peppercorn & red chilli gravy with diced chicken and bell peppers."
  },
  {
    id: "shanghai-chicken-gravy",
    name: "Shanghai Chicken Gravy",
    category: "chicken-gravy",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/chicken-65-gravy.jpg",
    desc: "Rich aromatic soy-star anise Shanghai gravy with tender boneless chicken."
  },
  {
    id: "singapore-chicken-gravy",
    name: "Singapore Chicken Gravy",
    category: "chicken-gravy",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/dragon-chicken-gravy.jpg",
    desc: "Fragrant sweet-spicy Singapore style curry-chilli chicken gravy."
  },
  {
    id: "pan-fried-chilli-chicken-gravy",
    name: "Pan Fried Chilli Chicken Gravy",
    category: "chicken-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/chilli-chicken-dry.jpg",
    desc: "Pan-seared chicken strips tossed in concentrated chilli-soy sauce with crisp onions."
  },

  // === FISH & PRAWNS GRAVY ===
  {
    id: "fish-chilli-gravy",
    name: "Fish Chilli Gravy",
    category: "seafood-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/chilli-chicken-dry.jpg",
    desc: "Delicate fish fillets simmered in classic green chilli, garlic & soy gravy."
  },
  {
    id: "fish-manchurian-gravy",
    name: "Fish Manchurian Gravy",
    category: "seafood-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/veg-manchurian-gravy.jpg",
    desc: "Golden fried fish cubes bathed in savory ginger-coriander Manchurian sauce."
  },
  {
    id: "hot-garlic-fish-gravy",
    name: "Hot Garlic Fish Gravy",
    category: "seafood-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/dragon-chicken-gravy.jpg",
    desc: "Flaky fish fillets in spicy red hot-garlic reduction."
  },
  {
    id: "schezwan-fish-gravy",
    name: "Schezwan Fish Gravy",
    category: "seafood-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/chicken-65-gravy.jpg",
    desc: "Bold Schezwan chilli-garlic gravy paired with tender fish bites."
  },
  {
    id: "lemon-fish-gravy",
    name: "Lemon Fish Gravy",
    category: "seafood-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/spicy-fish-stick.jpg",
    desc: "Bright, tangy lemon-butter-herb glaze over crispy fish fillets."
  },
  {
    id: "shanghai-fish-gravy",
    name: "Shanghai Fish Gravy",
    category: "seafood-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/dragon-chicken-gravy.jpg",
    desc: "Savory Shanghai spiced gravy with crisp fish & sweet bell peppers."
  },
  {
    id: "hong-kong-fish-gravy",
    name: "Hong Kong Fish Gravy",
    category: "seafood-gravy",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/chicken-65-gravy.jpg",
    desc: "Wok-simmered fish in bold Hong Kong style chilli-soy sauce."
  },
  {
    id: "spicy-fish-stick-gravy",
    name: "Spicy Fish Stick Gravy",
    category: "seafood-gravy",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/spicy-fish-stick.jpg",
    desc: "Crispy golden fish sticks served in zesty chilli-garlic gravy."
  },
  {
    id: "prawns-chilli-gravy",
    name: "Prawns Chilli Gravy",
    category: "seafood-gravy",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/hot-garlic-prawns.jpg",
    desc: "Plump prawns simmered in classic chilli, onion & capsicum gravy."
  },
  {
    id: "prawns-manchurian-gravy",
    name: "Prawns Manchurian Gravy",
    category: "seafood-gravy",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/veg-manchurian-gravy.jpg",
    desc: "Crisp prawns in aromatic dark garlic-soy Manchurian gravy."
  },
  {
    id: "hot-garlic-prawns-gravy",
    name: "Hot Garlic Prawns Gravy",
    category: "seafood-gravy",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/hot-garlic-prawns.jpg",
    desc: "Juicy prawns coated in fiery roasted-garlic & red chilli sauce."
  },
  {
    id: "prawns-torpedo-gravy",
    name: "Prawns Torpedo Gravy",
    category: "seafood-gravy",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/prawns-torpedo.jpg",
    desc: "Crispy torpedo prawns served with rich tangy chilli-garlic gravy."
  },
  {
    id: "cheese-prawns-balls-gravy",
    name: "Cheese Prawns Balls Gravy",
    category: "seafood-gravy",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/veg-manchurian-gravy.jpg",
    desc: "Melted cheese-stuffed prawn balls in savory Indo-Chinese sauce."
  },

  // === FRIED RICE ===
  {
    id: "veg-fried-rice",
    name: "Veg Fried Rice",
    category: "fried-rice",
    price: 349,
    diet: "veg",
    image: "./assets/images/mix-fried-rice.jpg",
    desc: "Aromatic long-grain rice wok-tossed with garden vegetables & light soy."
  },
  {
    id: "veg-singapore-fried-rice",
    name: "Veg Singapore Fried Rice",
    category: "fried-rice",
    price: 349,
    diet: "veg",
    image: "./assets/images/schezwan-veg-fried-rice.jpg",
    desc: "Golden spiced Singapore-style veg rice with roasted cashews & peppers."
  },
  {
    id: "chilli-garlic-veg-fried-rice",
    name: "Chilli Garlic Veg Fried Rice",
    category: "fried-rice",
    price: 349,
    diet: "veg",
    image: "./assets/images/schezwan-veg-fried-rice.jpg",
    desc: "Smoky fried rice tossed with burnt garlic, red chillies & crisp veggies."
  },
  {
    id: "veg-schezwan-fried-rice",
    name: "Veg Schezwan Fried Rice",
    category: "fried-rice",
    price: 349,
    diet: "veg",
    image: "./assets/images/schezwan-veg-fried-rice.jpg",
    desc: "Vibrant spicy Schezwan veg fried rice topped with spring onions."
  },
  {
    id: "veg-hong-kong-fried-rice",
    name: "Veg Hong Kong Fried Rice",
    category: "fried-rice",
    price: 349,
    diet: "veg",
    image: "./assets/images/mix-fried-rice.jpg",
    desc: "Savory Hong Kong style vegetable fried rice with crunchy cashews & herbs."
  },
  {
    id: "chicken-schezwan-fried-rice",
    name: "Chicken Schezwan Fried Rice",
    category: "fried-rice",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/schezwan-veg-fried-rice.jpg",
    desc: "Spicy Schezwan tossed fried rice with tender diced chicken & red chillies."
  },
  {
    id: "chilli-garlic-chicken-fried-rice",
    name: "Chilli Garlic Chicken Fried Rice",
    category: "fried-rice",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/schezwan-veg-fried-rice.jpg",
    desc: "Aromatic burnt-garlic fried rice with wok-seared chicken strips."
  },
  {
    id: "egg-chicken-fried-rice",
    name: "Egg Chicken Fried Rice",
    category: "fried-rice",
    price: 319,
    diet: "non-veg",
    image: "./assets/images/mix-fried-rice.jpg",
    desc: "Fluffy scrambled egg & seasoned chicken wok-tossed with fragrant rice."
  },
  {
    id: "chicken-fried-rice",
    name: "Chicken Fried Rice",
    category: "fried-rice",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/mix-fried-rice.jpg",
    desc: "Classic smoky restaurant-style chicken fried rice with spring onion."
  },

  // === HAKKA & WOK NOODLES ===
  {
    id: "veg-hakka-noodles",
    name: "Veg Hakka Noodles",
    category: "noodles",
    price: 210,
    diet: "veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Classic street-style wok-tossed noodles with julienned peppers, cabbage & carrot."
  },
  {
    id: "veg-chilli-garlic-noodles",
    name: "Veg Chilli Garlic Noodles",
    category: "noodles",
    price: 210,
    diet: "veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Fiery chilli-garlic tossed noodles packed with crisp seasonal veggies."
  },
  {
    id: "veg-schezwan-noodles",
    name: "Veg Schezwan Noodles",
    category: "noodles",
    price: 210,
    diet: "veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Bold and spicy Schezwan vegetable noodles straight from the high-flame wok."
  },
  {
    id: "veg-shanghai-noodles",
    name: "Veg Shanghai Noodles",
    category: "noodles",
    price: 210,
    diet: "veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Aromatic dark soy Shanghai-tossed veg noodles with crunchy greens."
  },
  {
    id: "veg-singapore-noodles",
    name: "Veg Singapore Noodles",
    category: "noodles",
    price: 229,
    diet: "veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Spiced golden Singapore style noodles with colourful bell peppers."
  },
  {
    id: "egg-chicken-noodles",
    name: "Egg Chicken Noodles",
    category: "noodles",
    price: 319,
    diet: "non-veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Hearty Hakka noodles tossed with scrambled egg, tender chicken & soy."
  },
  {
    id: "chicken-singapore-noodles",
    name: "Chicken Singapore Noodles",
    category: "noodles",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Curried Singapore style wok noodles with juicy chicken strips."
  },
  {
    id: "chicken-gravy-noodles",
    name: "Chicken Gravy Noodles",
    category: "noodles",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Pan-tossed noodles smothered in rich, comforting chicken-vegetable gravy."
  },
  {
    id: "chicken-chilli-garlic-noodles",
    name: "Chicken Chilli Garlic Noodles",
    category: "noodles",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Smoky noodles tossed with roasted garlic, dried chillies & chicken."
  },
  {
    id: "chicken-hakka-noodles",
    name: "Chicken Hakka Noodles",
    category: "noodles",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Timeless Kolkata-style chicken Hakka noodles with crisp veggies."
  },
  {
    id: "chicken-hong-kong-noodles",
    name: "Chicken Hong Kong Noodles",
    category: "noodles",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Savory Hong Kong style chicken noodles with red chillies & cashews."
  },
  {
    id: "mix-hakka-noodles",
    name: "Mix Hakka Noodles",
    category: "noodles",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/schezwan-hakka-noodles.jpg",
    desc: "Loaded Hakka noodles with chicken, egg, prawns and fresh mushroom."
  },

  // === CRISPY BITES, ROLLS & STARTERS ===
  {
    id: "cheese-corn-nuggets",
    name: "Cheese Corn Nuggets",
    category: "crispy-rolls",
    price: 310,
    diet: "veg",
    image: "./assets/images/cheesy-bites-momos.jpg",
    desc: "Crispy golden bites bursting with sweet golden corn & molten cheese."
  },
  {
    id: "cheesy-samosa-mini",
    name: "Cheesy Samosa (Mini)",
    category: "crispy-rolls",
    price: 299,
    diet: "veg",
    image: "./assets/images/cheesy-bites-momos.jpg",
    desc: "Bite-sized flaky pastry pockets stuffed with gooey spiced cheese."
  },
  {
    id: "veggie-fingers",
    name: "Veggie Fingers",
    category: "crispy-rolls",
    price: 310,
    diet: "veg",
    image: "./assets/images/spicy-fish-stick.jpg",
    desc: "Crunchy crumb-coated vegetable fingers served with tangy sweet chilli dip."
  },
  {
    id: "special-aloo-tikki",
    name: "Special Aloo Tikki",
    category: "crispy-rolls",
    price: 310,
    diet: "veg",
    image: "./assets/images/braided-fish-fritters.jpg",
    desc: "Crisp spiced potato patties seasoned with herbs & served with house dips."
  },
  {
    id: "paneer-spring-roll",
    name: "Paneer Spring Roll",
    category: "crispy-rolls",
    price: 199,
    diet: "veg",
    image: "./assets/images/paneer-spring-roll.jpg",
    desc: "Golden rolls packed with spiced paneer cubes, sweet corn & herbs, served with two chutneys."
  },
  {
    id: "veg-spring-roll",
    name: "Veg Spring Roll",
    category: "crispy-rolls",
    price: 199,
    diet: "veg",
    image: "./assets/images/veg-spring-roll.jpg",
    desc: "Ultra-crispy spring rolls stuffed with crunchy stir-fried veggies & sweet corn."
  },
  {
    id: "spicy-paneer-roll",
    name: "Spicy Paneer Roll",
    category: "crispy-rolls",
    price: 199,
    diet: "veg",
    image: "./assets/images/paneer-spring-roll.jpg",
    desc: "Char-grilled wrap loaded with fiery spiced paneer, peas & creamy sauces."
  },
  {
    id: "pepper-garlic-chicken-fingers",
    name: "Pepper Garlic Chicken Fingers",
    category: "crispy-rolls",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/pepper-garlic-chicken.jpg",
    desc: "Crisp chicken tenders tossed with cracked pepper, fried garlic chips & side salad."
  },
  {
    id: "chicken-pop-bites",
    name: "Chicken Pop Bites",
    category: "crispy-rolls",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/pepper-garlic-chicken.jpg",
    desc: "Bite-sized crunchy spiced popcorn chicken — made for sharing over coffee & mocktails."
  },
  {
    id: "chicken-nuggets",
    name: "Chicken Nuggets",
    category: "crispy-rolls",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/pepper-garlic-chicken.jpg",
    desc: "Tender minced chicken nuggets fried to a crisp golden crunch."
  },
  {
    id: "chicken-spring-roll",
    name: "Chicken Spring Roll",
    category: "crispy-rolls",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/veg-spring-roll.jpg",
    desc: "Crispy pastry rolls filled with savoury shredded chicken & garden veggies."
  },
  {
    id: "chicken-sausage-spring-roll",
    name: "Chicken Sausage Spring Roll",
    category: "crispy-rolls",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/veg-spring-roll.jpg",
    desc: "Smoky chicken sausage & herb-spiced filling wrapped in a crunchy golden shell."
  },
  {
    id: "chicken-cocktail-spring-roll",
    name: "Chicken Cocktail Spring Roll",
    category: "crispy-rolls",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/veg-spring-roll.jpg",
    desc: "Party-style crispy chicken cocktail rolls served with spicy chilli & mint dips."
  },
  {
    id: "chicken-malai-seekh-spring-roll",
    name: "Chicken Malai Seekh Spring Roll",
    category: "crispy-rolls",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/paneer-spring-roll.jpg",
    desc: "Creamy char-grilled malai seekh kebab rolled up with tandoori herbs & sauces."
  },
  {
    id: "chicken-tandoori-seekh-spring-roll",
    name: "Chicken Tandoori Seekh Spring Roll",
    category: "crispy-rolls",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/paneer-spring-roll.jpg",
    desc: "Smoky tandoori seekh kebab wrapped in crisp pastry with mint chutney."
  },
  {
    id: "chicken-seekh-kebab-spring-roll",
    name: "Chicken Seekh Kebab Spring Roll",
    category: "crispy-rolls",
    price: 299,
    diet: "non-veg",
    image: "./assets/images/paneer-spring-roll.jpg",
    desc: "Juicy spiced chicken seekh kebab rolled crisp and served with tangy chutneys."
  },
  {
    id: "braided-fish-fritters",
    name: "Braided Fish Fritters",
    category: "crispy-rolls",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/braided-fish-fritters.jpg",
    desc: "Crispy golden fish fritters served hot with fries, mayo & spicy house dip."
  },
  {
    id: "cheese-prawns-balls",
    name: "Cheese Prawns Balls",
    category: "crispy-rolls",
    price: 249,
    diet: "non-veg",
    image: "./assets/images/veg-manchurian-gravy.jpg",
    desc: "Golden fried prawn balls with a rich molten cheese centre."
  },
  {
    id: "spicy-fish-stick",
    name: "Spicy Fish Stick",
    category: "crispy-rolls",
    price: 349,
    diet: "non-veg",
    image: "./assets/images/spicy-fish-stick.jpg",
    desc: "Crunchy spiced fish sticks dusted with chilli flakes & served with sweet chilli dip."
  }
];

// ============================================================================
// STATE & STORAGE
// ============================================================================
const STORAGE_CART_KEY = "rrudra_cart_v1";
const STORAGE_THEME_KEY = "rrudra_theme_v1";
const STORAGE_MODE_KEY = "rrudra_order_mode_v1";

let cart = [];
let orderMode = "No-contact Delivery";
let discountApplied = false;
let activeCategory = "all";
let activeDiet = "all";
let searchQuery = "";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) cart = parsed;
    }
    const savedMode = localStorage.getItem(STORAGE_MODE_KEY);
    if (savedMode) orderMode = savedMode;
  } catch (e) {
    cart = [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
  } catch (e) {
    // ignore storage quota errors
  }
}

function formatINR(amount) {
  return "₹" + Number(amount).toFixed(2).replace(/\.00$/, "");
}

function getItemById(id) {
  return MENU_ITEMS.find((item) => item.id === id);
}

function getQty(id) {
  const entry = cart.find((c) => c.id === id);
  return entry ? entry.qty : 0;
}

function showToast(message) {
  let toast = document.getElementById("toastMsg");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toastMsg";
    toast.className = "toast-msg";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// ============================================================================
// CART ACTIONS
// ============================================================================
function addToCart(id) {
  const item = getItemById(id);
  if (!item) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  refreshAllCartUI();
  showToast(`Added ${item.name} to cart`);
}

function updateQty(id, delta) {
  const idx = cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  refreshAllCartUI();
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  for (const entry of cart) {
    const item = getItemById(entry.id);
    if (!item) continue;
    count += entry.qty;
    subtotal += item.price * entry.qty;
  }
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);
  return { count, subtotal, discount, total };
}

function refreshAllCartUI() {
  const { count, subtotal, discount, total } = getCartTotals();

  document.querySelectorAll("#cartCount, .cart-count-sync").forEach((el) => {
    el.textContent = count;
  });

  // Mobile bottom cart bar
  const mobileBar = document.getElementById("mobileCartBar");
  const mobileBarText = document.getElementById("mobileCartSummary");
  if (mobileBar && mobileBarText) {
    if (count > 0) {
      mobileBar.classList.add("visible");
      document.body.classList.add("has-mobile-cart");
      mobileBarText.textContent = `${count} ${count === 1 ? "item" : "items"} · ${formatINR(total)}`;
    } else {
      mobileBar.classList.remove("visible");
      document.body.classList.remove("has-mobile-cart");
    }
  }

  // Update card buttons in place
  document.querySelectorAll("[data-card-actions]").forEach((container) => {
    const id = container.getAttribute("data-card-actions");
    const qty = getQty(id);
    const item = getItemById(id);
    if (!item) return;
    container.innerHTML = renderCardActionsHTML(item, qty);
  });

  // Render Cart Drawer items
  const cartList = document.getElementById("cartItemsContainer");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartDiscountEl = document.getElementById("cartDiscount");
  const cartTotalEl = document.getElementById("cartTotal");

  if (cartSubtotalEl) cartSubtotalEl.textContent = formatINR(subtotal);
  if (cartDiscountEl) {
    cartDiscountEl.textContent = discount > 0 ? `-${formatINR(discount)}` : "₹0";
  }
  if (cartTotalEl) cartTotalEl.textContent = formatINR(total);

  if (cartList) {
    if (cart.length === 0) {
      cartList.innerHTML = `
        <div class="cart-empty">
          <i class="ph ph-shopping-bag" style="font-size: 2.5rem; color: var(--accent-gold); margin: 0 auto 10px;"></i>
          <p style="font-weight: 600; color: var(--text-primary); margin-bottom: 6px;">Your order bag is empty</p>
          <p style="font-size: 0.88rem;">Tap "Add to Cart" on any dish to build your order for instant WhatsApp checkout, or order via Zomato / Swiggy.</p>
        </div>
      `;
    } else {
      cartList.innerHTML = cart
        .map((entry) => {
          const item = getItemById(entry.id);
          if (!item) return "";
          return `
            <div class="cart-item">
              <img src="${item.image}" alt="${item.name}" loading="lazy">
              <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div style="font-size: 0.84rem; color: var(--accent-gold); font-weight: 600;">${formatINR(item.price)} × ${entry.qty} = ${formatINR(item.price * entry.qty)}</div>
                <div class="cart-item-meta">
                  <div class="cart-qty-controls">
                    <button type="button" class="cart-qty-btn" onclick="updateQty('${item.id}', -1)" aria-label="Decrease quantity of ${item.name}">−</button>
                    <span style="font-weight:700; min-width:20px; text-align:center;">${entry.qty}</span>
                    <button type="button" class="cart-qty-btn" onclick="updateQty('${item.id}', 1)" aria-label="Increase quantity of ${item.name}">+</button>
                  </div>
                  <button type="button" class="btn-sm btn-secondary" style="border-radius:8px; padding:4px 10px; min-height:32px; font-size:0.76rem; cursor:pointer;" onclick="updateQty('${item.id}', -${entry.qty})">Remove</button>
                </div>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }
}

// ============================================================================
// RENDER MENU CARDS
// ============================================================================
function renderCardActionsHTML(item, qty) {
  const controlHtml =
    qty > 0
      ? `
      <div class="qty-stepper" role="group" aria-label="Quantity selector for ${item.name}">
        <button type="button" class="qty-btn" onclick="updateQty('${item.id}', -1)" aria-label="Remove one ${item.name}">−</button>
        <span class="qty-value">${qty} in cart</span>
        <button type="button" class="qty-btn" onclick="updateQty('${item.id}', 1)" aria-label="Add one more ${item.name}">+</button>
      </div>`
      : `
      <button type="button" class="btn btn-add-cart" onclick="addToCart('${item.id}')">
        <i class="ph ph-plus-circle"></i> Add to Cart · ${formatINR(item.price)}
      </button>`;

  return `
    ${controlHtml}
    <div class="dish-partner-links">
      <a href="${CAFE_INFO.zomatoUrl}" target="_blank" rel="noopener" class="partner-mini-btn zomato">Zomato</a>
      <a href="${CAFE_INFO.swiggyUrl}" target="_blank" rel="noopener" class="partner-mini-btn swiggy">Swiggy</a>
    </div>
  `;
}

function createDishCardHTML(item) {
  const qty = getQty(item.id);
  const badgeHTML = item.badge ? `<span class="dish-badge">${item.badge}</span>` : "";
  const dietClass = item.diet === "veg" ? "veg" : "non-veg";
  const dietTitle = item.diet === "veg" ? "Vegetarian" : "Non-Vegetarian";
  const categoryLabel = CATEGORY_LABELS[item.category] || item.category;

  return `
    <article class="dish-card" data-category="${item.category}" data-diet="${item.diet}">
      <div class="dish-media">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        ${badgeHTML}
        <span class="diet-tag ${dietClass}" title="${dietTitle}" aria-label="${dietTitle}"></span>
      </div>
      <div class="dish-body">
        <span class="dish-category-label">${categoryLabel}</span>
        <div class="dish-top">
          <h3 class="dish-title">${item.name}</h3>
          <span class="dish-price">${formatINR(item.price)}</span>
        </div>
        <p class="dish-desc">${item.desc}</p>
        <div class="dish-actions" data-card-actions="${item.id}">
          ${renderCardActionsHTML(item, qty)}
        </div>
      </div>
    </article>
  `;
}

function renderFeaturedDishes() {
  const container = document.getElementById("featuredGrid");
  if (!container) return;
  const featured = MENU_ITEMS.filter((m) => m.featured);
  container.innerHTML = featured.map(createDishCardHTML).join("");
}

function renderMenuGrid() {
  const container = document.getElementById("menuGrid");
  if (!container) return;

  const q = searchQuery.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const matchDiet = activeDiet === "all" || item.diet === activeDiet;
    const matchSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      (CATEGORY_LABELS[item.category] || "").toLowerCase().includes(q);
    return matchCategory && matchDiet && matchSearch;
  });

  const countLabel = document.getElementById("menuResultsCount");
  if (countLabel) {
    countLabel.textContent = `Showing ${filtered.length} of ${MENU_ITEMS.length} dishes`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="info-card" style="grid-column: 1 / -1; text-align:center;">
        <h3 style="margin-bottom:8px;">No dishes match "${searchQuery}"</h3>
        <p style="color:var(--text-secondary); margin-bottom:14px;">Try clearing your search or switching category filters.</p>
        <button type="button" class="btn btn-primary" onclick="resetMenuFilters()">Show All ${MENU_ITEMS.length} Dishes</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(createDishCardHTML).join("");
}

function resetMenuFilters() {
  activeCategory = "all";
  activeDiet = "all";
  searchQuery = "";
  const input = document.getElementById("menuSearchInput");
  if (input) input.value = "";
  document.querySelectorAll(".category-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.category === "all");
  });
  document.querySelectorAll(".diet-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.diet === "all");
  });
  renderMenuGrid();
}

// ============================================================================
// WHATSAPP CHECKOUT
// ============================================================================
function checkoutViaWhatsApp() {
  if (cart.length === 0) {
    showToast("Add at least one dish to order via WhatsApp.");
    return;
  }
  const { subtotal, discount, total } = getCartTotals();
  const noteInput = document.getElementById("cartCustomerNote");
  const noteText = noteInput ? noteInput.value.trim() : "";

  const lines = [
    `Hello *${CAFE_INFO.name}*! I would like to place an order:`,
    `• Order Type: *${orderMode}*`,
    ``,
    `*Items:*`
  ];

  cart.forEach((entry, idx) => {
    const item = getItemById(entry.id);
    if (!item) return;
    lines.push(`${idx + 1}. ${item.name} × ${entry.qty} = ${formatINR(item.price * entry.qty)}`);
  });

  lines.push(``);
  lines.push(`Subtotal: ${formatINR(subtotal)}`);
  if (discount > 0) {
    lines.push(`Promo (${CAFE_INFO.promoCode} 10% OFF): -${formatINR(discount)}`);
  }
  lines.push(`*Grand Total: ${formatINR(total)}*`);
  if (noteText) {
    lines.push(`Delivery Address / Note: ${noteText}`);
  }
  lines.push(``);
  lines.push(`Please confirm preparation time. Thank you!`);

  const url = `https://wa.me/${CAFE_INFO.phoneRaw}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");
}

// ============================================================================
// DRAWERS (MOBILE HAMBURGER + CART)
// ============================================================================
function setDrawerState(drawerEl, isOpen) {
  const backdrop = document.getElementById("drawerBackdrop");
  if (!drawerEl) return;
  drawerEl.classList.toggle("open", isOpen);
  drawerEl.setAttribute("aria-hidden", isOpen ? "false" : "true");

  const anyOpen =
    document.getElementById("mobileDrawer")?.classList.contains("open") ||
    document.getElementById("cartDrawer")?.classList.contains("open");
  if (backdrop) backdrop.classList.toggle("open", Boolean(anyOpen));
  document.body.style.overflow = anyOpen ? "hidden" : "";
}

function toggleMobileMenu(forceState) {
  const drawer = document.getElementById("mobileDrawer");
  const toggleBtn = document.getElementById("mobileMenuToggle");
  if (!drawer) return;
  const open = typeof forceState === "boolean" ? forceState : !drawer.classList.contains("open");
  setDrawerState(drawer, open);
  if (toggleBtn) toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

function toggleCartDrawer(forceState) {
  const drawer = document.getElementById("cartDrawer");
  if (!drawer) return;
  const open = typeof forceState === "boolean" ? forceState : !drawer.classList.contains("open");
  if (open) toggleMobileMenu(false);
  setDrawerState(drawer, open);
}

// ============================================================================
// THEME, LIVE HOURS, COUPON, RESERVATIONS & CONTACT FORMS
// ============================================================================
function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeIcon(saved);

  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(STORAGE_THEME_KEY, next);
      updateThemeIcon(next);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("themeIcon");
  if (!icon) return;
  icon.className = theme === "dark" ? "ph ph-sun" : "ph ph-moon";
}

function updateLiveHoursBadge() {
  const statusEl = document.getElementById("liveStatusText");
  const dotEl = document.getElementById("liveDot");
  if (!statusEl) return;

  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();

  // Midday break: 12:00 PM (720) to 4:00 PM (960) per Google Maps listing
  if (mins >= 720 && mins < 960) {
    statusEl.textContent = "Midday Break · Reopens 4:00 PM";
    if (dotEl) dotEl.classList.add("break");
  } else if (mins >= 960 && mins < 1380) {
    statusEl.textContent = "Open Now · Until 11:00 PM";
    if (dotEl) dotEl.classList.remove("break");
  } else if (mins >= 600 && mins < 720) {
    statusEl.textContent = "Open Now · Closes 12 PM · Reopens 4 PM";
    if (dotEl) dotEl.classList.remove("break");
  } else {
    statusEl.textContent = "Pre-Order Open · Reopens 10 AM / 4 PM";
    if (dotEl) dotEl.classList.add("break");
  }
}

function initReservationForm() {
  const form = document.getElementById("reservationForm");
  if (!form) return;

  const dateInput = document.getElementById("resDate");
  if (dateInput && !dateInput.value) {
    dateInput.value = new Date().toISOString().split("T")[0];
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("resName")?.value.trim();
    const phone = document.getElementById("resPhone")?.value.trim();
    const guests = document.getElementById("resGuests")?.value;
    const date = document.getElementById("resDate")?.value;
    const slot = document.getElementById("resSlot")?.value;
    const zone = document.getElementById("resZone")?.value;
    const notes = document.getElementById("resNotes")?.value.trim();

    if (!name || !phone || !date || !slot) {
      showToast("Please fill in your name, phone, date & time slot.");
      return;
    }

    const code = "RR-" + Math.floor(1000 + Math.random() * 9000);
    const ticket = document.getElementById("reservationTicket");
    const details = document.getElementById("ticketDetails");
    const waLink = document.getElementById("ticketWhatsappLink");

    if (details) {
      details.innerHTML = `
        <strong>Booking Reference:</strong> ${code}<br>
        <strong>Guest:</strong> ${name} (${phone})<br>
        <strong>Table For:</strong> ${guests} · ${zone}<br>
        <strong>Date & Slot:</strong> ${date} at ${slot}
        ${notes ? `<br><strong>Note:</strong> ${notes}` : ""}
      `;
    }

    const msg =
      `Hello *${CAFE_INFO.name}*! I'd like to confirm a table reservation:\n` +
      `• Ref: *${code}*\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• Guests: ${guests}\n` +
      `• Date & Time: ${date} · ${slot}\n` +
      `• Seating: ${zone}` +
      (notes ? `\n• Special Request: ${notes}` : "");

    if (waLink) {
      waLink.href = `https://wa.me/${CAFE_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`;
    }
    if (ticket) ticket.classList.add("show");
    showToast("Table booking ticket ready! Tap WhatsApp to confirm.");
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName")?.value.trim();
    const phone = document.getElementById("cPhone")?.value.trim();
    const topic = document.getElementById("cTopic")?.value;
    const message = document.getElementById("cMessage")?.value.trim();

    if (!name || !phone || !message) {
      showToast("Please fill in your name, phone & message.");
      return;
    }

    const waText =
      `Hello *${CAFE_INFO.name}*!\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• Topic: ${topic}\n` +
      `• Message: ${message}`;
    const url = `https://wa.me/${CAFE_INFO.phoneRaw}?text=${encodeURIComponent(waText)}`;
    window.open(url, "_blank", "noopener");
    showToast("Opening WhatsApp to send your message!");
    form.reset();
  });
}

// ============================================================================
// INIT ON DOM READY
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  initTheme();
  updateLiveHoursBadge();

  // Bind navigation drawers
  document.getElementById("mobileMenuToggle")?.addEventListener("click", () => toggleMobileMenu());
  document.getElementById("mobileCloseBtn")?.addEventListener("click", () => toggleMobileMenu(false));
  document.getElementById("cartTrigger")?.addEventListener("click", () => toggleCartDrawer(true));
  document.getElementById("mobileCartBar")?.addEventListener("click", () => toggleCartDrawer(true));
  document.getElementById("cartCloseBtn")?.addEventListener("click", () => toggleCartDrawer(false));
  document.getElementById("drawerBackdrop")?.addEventListener("click", () => {
    toggleMobileMenu(false);
    toggleCartDrawer(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleMobileMenu(false);
      toggleCartDrawer(false);
    }
  });

  // Order Mode buttons in Cart Drawer
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mode === orderMode);
    btn.addEventListener("click", () => {
      orderMode = btn.dataset.mode;
      localStorage.setItem(STORAGE_MODE_KEY, orderMode);
      document.querySelectorAll(".mode-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.mode === orderMode);
      });
    });
  });

  // Promo code apply / copy
  document.getElementById("copyCouponBtn")?.addEventListener("click", () => {
    discountApplied = true;
    refreshAllCartUI();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CAFE_INFO.promoCode).catch(() => {});
    }
    showToast(`Promo ${CAFE_INFO.promoCode} applied (10% OFF direct orders)!`);
  });

  document.getElementById("applyPromoBtn")?.addEventListener("click", () => {
    const input = document.getElementById("promoInput");
    const code = (input?.value || "").trim().toUpperCase();
    if (code === CAFE_INFO.promoCode || code === "RUDRA10") {
      discountApplied = true;
      refreshAllCartUI();
      showToast("10% OFF discount applied!");
    } else {
      showToast(`Try code ${CAFE_INFO.promoCode} for 10% OFF!`);
    }
  });

  document.getElementById("whatsappCheckoutBtn")?.addEventListener("click", checkoutViaWhatsApp);

  // Menu search & filter listeners
  document.getElementById("menuSearchInput")?.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMenuGrid();
  });

  document.querySelectorAll(".category-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCategory = tab.dataset.category || "all";
      document.querySelectorAll(".category-tab").forEach((b) => b.classList.remove("active"));
      tab.classList.add("active");
      renderMenuGrid();
    });
  });

  document.querySelectorAll(".diet-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeDiet = tab.dataset.diet || "all";
      document.querySelectorAll(".diet-tab").forEach((b) => b.classList.remove("active"));
      tab.classList.add("active");
      renderMenuGrid();
    });
  });

  // URL category param support (e.g. ./menu.html?cat=seafood-dry)
  const urlParams = new URLSearchParams(window.location.search);
  const initialCat = urlParams.get("cat");
  if (initialCat && CATEGORY_LABELS[initialCat]) {
    activeCategory = initialCat;
    document.querySelectorAll(".category-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.category === initialCat);
    });
  }

  renderFeaturedDishes();
  renderMenuGrid();
  refreshAllCartUI();
  initReservationForm();
  initContactForm();
});
