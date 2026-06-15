// Seeded Blinkit-style catalog — wide range across many categories.
// Hardcoded so the demo has zero external data dependency. Numeric ids are
// stable; the LLM and the local fallback both reference them.
//
// Each product has: id, name, category, price (INR), tags, keywords, note.
// `keywords` is used by the offline fallback's generic token matcher so that
// arbitrary user phrases (not just baked-in ones) still find sensible items.

export const CATALOG = [
  // ---------- Medicine / health ----------
  { id: 1, name: 'Paracetamol 500mg (10 tablets)', category: 'pharmacy', price: 25, tags: ['fever', 'pain', 'headache', 'medicine', 'cold', 'hangover'], keywords: ['paracetamol', 'fever', 'pain', 'headache', 'body ache', 'temperature'], note: 'Reduces fever and pain' },
  { id: 2, name: 'Digital Thermometer', category: 'pharmacy', price: 199, tags: ['fever', 'temperature', 'sick', 'medicine'], keywords: ['thermometer', 'fever', 'temperature', 'sick'], note: 'Track the temperature accurately' },
  { id: 3, name: 'ORS Hydration Sachets (pack of 5)', category: 'pharmacy', price: 45, tags: ['fever', 'dehydration', 'stomach', 'loose-motion', 'vomiting', 'hangover'], keywords: ['ors', 'dehydration', 'loose motion', 'diarrhea', 'vomiting', 'hydration'], note: 'Restores hydration and salts' },
  { id: 4, name: 'Cough Syrup 100ml', category: 'pharmacy', price: 110, tags: ['cough', 'cold', 'throat', 'medicine'], keywords: ['cough', 'cold', 'throat', 'syrup', 'congestion'], note: 'Soothes cough and throat' },
  { id: 5, name: 'Adhesive Bandages (pack of 20)', category: 'pharmacy', price: 60, tags: ['cut', 'wound', 'injury', 'first-aid'], keywords: ['bandage', 'band aid', 'cut', 'wound', 'injury', 'first aid'], note: 'Covers minor cuts' },
  { id: 6, name: 'Antiseptic Liquid 100ml', category: 'pharmacy', price: 85, tags: ['cut', 'wound', 'injury', 'first-aid'], keywords: ['antiseptic', 'dettol', 'cut', 'wound', 'disinfect'], note: 'Cleans wounds to prevent infection' },
  { id: 7, name: 'Antacid Tablets (strip of 10)', category: 'pharmacy', price: 35, tags: ['acidity', 'stomach', 'hangover', 'indigestion'], keywords: ['antacid', 'acidity', 'gas', 'indigestion', 'heartburn', 'stomach'], note: 'Relieves acidity and indigestion' },
  { id: 8, name: 'Electrolyte Energy Drink 500ml', category: 'pharmacy', price: 60, tags: ['dehydration', 'hangover', 'tired', 'drinks'], keywords: ['electrolyte', 'energy drink', 'hangover', 'tired', 'rehydrate'], note: 'Quick rehydration boost' },
  { id: 31, name: 'Pain Relief Spray 55g', category: 'pharmacy', price: 165, tags: ['pain', 'muscle', 'sprain', 'first-aid'], keywords: ['pain spray', 'muscle pain', 'sprain', 'back pain', 'volini'], note: 'For muscle and joint pain' },
  { id: 32, name: 'Hand Sanitizer 200ml', category: 'pharmacy', price: 99, tags: ['hygiene', 'sanitizer', 'germs'], keywords: ['sanitizer', 'hand wash', 'germs', 'hygiene'], note: 'Kills germs on the go' },
  { id: 33, name: 'Face Masks (pack of 10)', category: 'pharmacy', price: 120, tags: ['hygiene', 'mask', 'cold', 'pollution'], keywords: ['mask', 'face mask', 'pollution', 'cold'], note: 'Everyday protection' },
  { id: 34, name: 'Vitamin C Tablets (strip of 10)', category: 'pharmacy', price: 90, tags: ['immunity', 'cold', 'vitamins'], keywords: ['vitamin c', 'immunity', 'cold', 'supplement'], note: 'Immunity support' },

  // ---------- Staples & cooking ----------
  { id: 35, name: 'Basmati Rice 1kg', category: 'staples', price: 130, tags: ['rice', 'cooking', 'staples', 'food'], keywords: ['rice', 'basmati', 'cooking', 'staple'], note: 'Everyday cooking staple' },
  { id: 36, name: 'Wheat Atta 5kg', category: 'staples', price: 240, tags: ['atta', 'flour', 'cooking', 'staples', 'roti'], keywords: ['atta', 'flour', 'wheat', 'roti', 'chapati'], note: 'For rotis and chapatis' },
  { id: 37, name: 'Toor Dal 1kg', category: 'staples', price: 160, tags: ['dal', 'lentils', 'cooking', 'protein', 'staples'], keywords: ['dal', 'toor', 'lentils', 'pulses'], note: 'Daily dal' },
  { id: 38, name: 'Cooking Oil 1L', category: 'staples', price: 150, tags: ['oil', 'cooking', 'staples'], keywords: ['oil', 'cooking oil', 'refined oil', 'sunflower'], note: 'Kitchen cooking oil' },
  { id: 39, name: 'Salt 1kg', category: 'staples', price: 28, tags: ['salt', 'cooking', 'staples'], keywords: ['salt', 'namak', 'cooking'], note: 'Iodised salt' },
  { id: 40, name: 'Sugar 1kg', category: 'staples', price: 50, tags: ['tea', 'essentials', 'sugar', 'staples'], keywords: ['sugar', 'cheeni', 'tea', 'sweet'], note: 'Kitchen essential' },
  { id: 41, name: 'Tea Powder 250g', category: 'staples', price: 140, tags: ['tea', 'essentials', 'guests', 'beverage'], keywords: ['tea', 'chai', 'tea powder', 'beverage'], note: 'For a round of chai' },
  { id: 42, name: 'Instant Coffee 50g', category: 'staples', price: 175, tags: ['coffee', 'beverage', 'morning'], keywords: ['coffee', 'instant coffee', 'caffeine', 'morning'], note: 'Quick cup of coffee' },
  { id: 43, name: 'Ghee 500ml', category: 'staples', price: 320, tags: ['ghee', 'cooking', 'staples'], keywords: ['ghee', 'clarified butter', 'cooking'], note: 'Pure ghee' },
  { id: 44, name: 'Mixed Spices Combo', category: 'staples', price: 199, tags: ['spices', 'masala', 'cooking'], keywords: ['spices', 'masala', 'turmeric', 'chilli', 'cooking'], note: 'Everyday masala set' },

  // ---------- Fruits & vegetables ----------
  { id: 45, name: 'Bananas (dozen)', category: 'fresh', price: 60, tags: ['fruit', 'fresh', 'healthy', 'breakfast'], keywords: ['banana', 'fruit', 'fresh'], note: 'Quick energy fruit' },
  { id: 46, name: 'Apples 1kg', category: 'fresh', price: 180, tags: ['fruit', 'fresh', 'healthy'], keywords: ['apple', 'fruit', 'fresh'], note: 'Fresh apples' },
  { id: 47, name: 'Tomatoes 1kg', category: 'fresh', price: 40, tags: ['vegetable', 'fresh', 'cooking'], keywords: ['tomato', 'vegetable', 'sabzi', 'cooking'], note: 'Cooking essential' },
  { id: 48, name: 'Onions 1kg', category: 'fresh', price: 45, tags: ['vegetable', 'fresh', 'cooking'], keywords: ['onion', 'pyaz', 'vegetable', 'cooking'], note: 'Cooking essential' },
  { id: 49, name: 'Potatoes 1kg', category: 'fresh', price: 35, tags: ['vegetable', 'fresh', 'cooking'], keywords: ['potato', 'aloo', 'vegetable', 'cooking'], note: 'Cooking essential' },
  { id: 50, name: 'Mixed Salad Pack 250g', category: 'fresh', price: 89, tags: ['vegetable', 'fresh', 'healthy', 'salad'], keywords: ['salad', 'greens', 'healthy', 'diet'], note: 'Ready-to-eat greens' },
  { id: 51, name: 'Lemons (pack of 4)', category: 'fresh', price: 30, tags: ['fruit', 'fresh', 'cooking', 'lemon'], keywords: ['lemon', 'nimbu', 'cooking', 'lemonade'], note: 'For cooking and drinks' },

  // ---------- Dairy, bread & eggs ----------
  { id: 11, name: 'Milk 1L', category: 'dairy', price: 66, tags: ['breakfast', 'tea', 'food', 'essentials', 'dairy'], keywords: ['milk', 'doodh', 'dairy', 'tea', 'breakfast'], note: 'Daily essential' },
  { id: 10, name: 'Whole Wheat Bread', category: 'bakery', price: 45, tags: ['hungry', 'breakfast', 'quick-meal', 'food', 'bread'], keywords: ['bread', 'loaf', 'breakfast', 'sandwich'], note: 'Quick fix for hunger' },
  { id: 12, name: 'Eggs (pack of 6)', category: 'dairy', price: 48, tags: ['hungry', 'breakfast', 'protein', 'food'], keywords: ['eggs', 'anda', 'protein', 'breakfast'], note: 'Protein to fill you up' },
  { id: 52, name: 'Butter 100g', category: 'dairy', price: 56, tags: ['breakfast', 'dairy', 'bread'], keywords: ['butter', 'makhan', 'bread', 'breakfast'], note: 'For toast and cooking' },
  { id: 53, name: 'Paneer 200g', category: 'dairy', price: 95, tags: ['dairy', 'protein', 'cooking', 'vegetarian'], keywords: ['paneer', 'cottage cheese', 'protein', 'cooking'], note: 'Vegetarian protein' },
  { id: 54, name: 'Curd 400g', category: 'dairy', price: 50, tags: ['dairy', 'breakfast', 'healthy'], keywords: ['curd', 'dahi', 'yogurt', 'dairy'], note: 'Probiotic and cooling' },
  { id: 55, name: 'Cheese Slices (pack of 10)', category: 'dairy', price: 130, tags: ['dairy', 'sandwich', 'breakfast'], keywords: ['cheese', 'slices', 'sandwich', 'burger'], note: 'For sandwiches and toast' },

  // ---------- Snacks, instant & sweets ----------
  { id: 9, name: 'Instant Noodles (pack of 4)', category: 'snacks', price: 56, tags: ['hungry', 'snack', 'quick-meal', 'midnight', 'food'], keywords: ['noodles', 'maggi', 'instant', 'midnight', 'hungry'], note: 'Ready in 2 minutes' },
  { id: 13, name: 'Potato Chips (large)', category: 'snacks', price: 50, tags: ['snack', 'midnight', 'party', 'food'], keywords: ['chips', 'crisps', 'snack', 'party'], note: 'Crunchy snack' },
  { id: 14, name: 'Chocolate Bar', category: 'snacks', price: 80, tags: ['snack', 'gift', 'craving', 'midnight', 'chocolate'], keywords: ['chocolate', 'choco', 'sweet', 'craving', 'gift'], note: 'Sweet craving sorted' },
  { id: 24, name: 'Namkeen Mix 400g', category: 'snacks', price: 90, tags: ['party', 'guests', 'snack', 'tea'], keywords: ['namkeen', 'mixture', 'snack', 'tea time'], note: 'Tea-time snack' },
  { id: 56, name: 'Biscuits Combo (4 packs)', category: 'snacks', price: 120, tags: ['snack', 'tea', 'breakfast'], keywords: ['biscuit', 'cookies', 'tea', 'snack'], note: 'Goes with tea' },
  { id: 57, name: 'Instant Cup Soup (pack of 3)', category: 'snacks', price: 99, tags: ['quick-meal', 'sick', 'warm', 'midnight'], keywords: ['soup', 'cup soup', 'warm', 'sick', 'light meal'], note: 'Warm and light' },
  { id: 58, name: 'Frozen French Fries 400g', category: 'snacks', price: 140, tags: ['snack', 'party', 'frozen', 'kids'], keywords: ['fries', 'frozen', 'snack', 'party'], note: 'Air-fry or deep-fry' },
  { id: 59, name: 'Popcorn (microwave, 3 packs)', category: 'snacks', price: 110, tags: ['snack', 'movie', 'party'], keywords: ['popcorn', 'movie', 'snack', 'night in'], note: 'Movie-night snack' },

  // ---------- Beverages ----------
  { id: 22, name: 'Soft Drink 2L', category: 'beverages', price: 95, tags: ['party', 'guests', 'drinks'], keywords: ['soft drink', 'cola', 'soda', 'cold drink', 'party'], note: 'Drinks for guests' },
  { id: 60, name: 'Packaged Water (6 x 1L)', category: 'beverages', price: 120, tags: ['water', 'essentials', 'party'], keywords: ['water', 'bottle', 'drinking water', 'mineral'], note: 'Drinking water' },
  { id: 61, name: 'Fruit Juice 1L', category: 'beverages', price: 110, tags: ['juice', 'breakfast', 'kids', 'healthy'], keywords: ['juice', 'fruit juice', 'breakfast', 'kids'], note: 'Real fruit juice' },
  { id: 62, name: 'Cold Coffee Tetra Pack (200ml x 3)', category: 'beverages', price: 135, tags: ['coffee', 'cold', 'beverage'], keywords: ['cold coffee', 'coffee', 'beverage'], note: 'Ready-to-drink coffee' },
  { id: 63, name: 'Energy Drink Can 250ml', category: 'beverages', price: 125, tags: ['energy', 'late-night', 'study', 'tired'], keywords: ['energy drink', 'red bull', 'study', 'late night', 'tired'], note: 'Late-night focus boost' },

  // ---------- Personal care ----------
  { id: 15, name: 'Toothpaste 150g', category: 'personal-care', price: 99, tags: ['essentials', 'hygiene', 'toiletries'], keywords: ['toothpaste', 'dental', 'brush', 'hygiene'], note: 'Daily hygiene' },
  { id: 16, name: 'Bath Soap (pack of 3)', category: 'personal-care', price: 120, tags: ['essentials', 'hygiene', 'toiletries'], keywords: ['soap', 'bath', 'hygiene'], note: 'Daily hygiene' },
  { id: 17, name: 'Shampoo 340ml', category: 'personal-care', price: 230, tags: ['essentials', 'hygiene', 'toiletries', 'hair'], keywords: ['shampoo', 'hair', 'hair wash'], note: 'Hair care essential' },
  { id: 19, name: 'Sanitary Pads (pack of 8)', category: 'personal-care', price: 90, tags: ['essentials', 'hygiene', 'period'], keywords: ['sanitary pads', 'period', 'menstrual', 'pads'], note: 'Personal care' },
  { id: 64, name: 'Deodorant 150ml', category: 'personal-care', price: 199, tags: ['hygiene', 'grooming'], keywords: ['deodorant', 'deo', 'perfume', 'grooming'], note: 'Stay fresh' },
  { id: 65, name: 'Toothbrush (pack of 2)', category: 'personal-care', price: 70, tags: ['hygiene', 'dental', 'toiletries'], keywords: ['toothbrush', 'brush', 'dental'], note: 'Oral care' },
  { id: 66, name: 'Shaving Razor + Gel', category: 'personal-care', price: 250, tags: ['grooming', 'shaving'], keywords: ['razor', 'shaving', 'shave', 'grooming'], note: 'Clean shave kit' },
  { id: 67, name: 'Face Wash 100ml', category: 'personal-care', price: 165, tags: ['skincare', 'hygiene', 'face'], keywords: ['face wash', 'skincare', 'face', 'acne'], note: 'Daily face care' },
  { id: 68, name: 'Moisturizer 200ml', category: 'personal-care', price: 210, tags: ['skincare', 'winter', 'dry skin'], keywords: ['moisturizer', 'lotion', 'dry skin', 'skincare'], note: 'For dry skin' },

  // ---------- Household & cleaning ----------
  { id: 18, name: 'Detergent Powder 1kg', category: 'household', price: 145, tags: ['essentials', 'cleaning', 'laundry'], keywords: ['detergent', 'washing powder', 'laundry', 'clothes'], note: 'Laundry cleaning' },
  { id: 69, name: 'Dishwash Liquid 500ml', category: 'household', price: 120, tags: ['cleaning', 'kitchen', 'dishes'], keywords: ['dishwash', 'vim', 'dishes', 'utensils', 'cleaning'], note: 'Cuts grease fast' },
  { id: 70, name: 'Floor Cleaner 1L', category: 'household', price: 99, tags: ['cleaning', 'floor', 'household'], keywords: ['floor cleaner', 'phenyl', 'mopping', 'cleaning'], note: 'Disinfectant floor cleaner' },
  { id: 71, name: 'Toilet Cleaner 500ml', category: 'household', price: 95, tags: ['cleaning', 'bathroom', 'household'], keywords: ['toilet cleaner', 'harpic', 'bathroom', 'cleaning'], note: 'Bathroom cleaning' },
  { id: 72, name: 'Garbage Bags (30 pcs)', category: 'household', price: 110, tags: ['cleaning', 'household', 'essentials'], keywords: ['garbage bags', 'trash', 'dustbin', 'bin liner'], note: 'Kitchen and home waste' },
  { id: 73, name: 'Tissue Paper Box (100 pulls)', category: 'household', price: 85, tags: ['household', 'hygiene', 'essentials'], keywords: ['tissue', 'napkin', 'paper', 'wipe'], note: 'Everyday tissues' },
  { id: 74, name: 'Aluminium Foil 9m', category: 'household', price: 99, tags: ['kitchen', 'household', 'cooking'], keywords: ['foil', 'aluminium', 'kitchen', 'wrap'], note: 'Kitchen wrap' },
  { id: 75, name: 'Room Freshener 250ml', category: 'household', price: 180, tags: ['household', 'fragrance', 'guests'], keywords: ['room freshener', 'air freshener', 'fragrance', 'guests'], note: 'Freshen the room before guests' },

  // ---------- Baby ----------
  { id: 20, name: 'Baby Diapers (pack of 20)', category: 'baby', price: 399, tags: ['baby', 'kids', 'essentials'], keywords: ['diapers', 'baby', 'nappy', 'infant'], note: 'For infants' },
  { id: 21, name: 'Baby Wipes (72 count)', category: 'baby', price: 175, tags: ['baby', 'kids', 'hygiene'], keywords: ['baby wipes', 'wipes', 'baby', 'infant'], note: 'Gentle cleaning wipes' },
  { id: 76, name: 'Baby Food Cereal 300g', category: 'baby', price: 285, tags: ['baby', 'food', 'kids'], keywords: ['baby food', 'cerelac', 'cereal', 'infant'], note: 'Nutritious baby cereal' },
  { id: 77, name: 'Baby Lotion 200ml', category: 'baby', price: 199, tags: ['baby', 'skincare', 'kids'], keywords: ['baby lotion', 'baby', 'skincare'], note: 'Gentle baby skincare' },

  // ---------- Home essentials / electronics / misc ----------
  { id: 25, name: 'AA Batteries (pack of 4)', category: 'home', price: 110, tags: ['emergency', 'electronics', 'power-cut'], keywords: ['batteries', 'aa', 'cells', 'remote', 'torch'], note: 'For remotes and torches' },
  { id: 26, name: 'Candles (pack of 6)', category: 'home', price: 70, tags: ['emergency', 'power-cut'], keywords: ['candles', 'power cut', 'light', 'emergency'], note: 'Backup light in a power cut' },
  { id: 27, name: 'USB-C Fast Charger', category: 'electronics', price: 599, tags: ['electronics', 'phone', 'emergency'], keywords: ['charger', 'usb-c', 'phone', 'charging', 'cable'], note: 'Charge a dying phone fast' },
  { id: 28, name: 'Mosquito Repellent Liquid', category: 'home', price: 75, tags: ['essentials', 'mosquito'], keywords: ['mosquito', 'repellent', 'all out', 'insects'], note: 'Mosquito protection' },
  { id: 78, name: 'Power Bank 10000mAh', category: 'electronics', price: 999, tags: ['electronics', 'phone', 'travel', 'emergency'], keywords: ['power bank', 'battery', 'phone', 'travel', 'charging'], note: 'Backup phone power' },
  { id: 79, name: 'Earphones (wired)', category: 'electronics', price: 299, tags: ['electronics', 'music', 'travel'], keywords: ['earphones', 'headphones', 'music', 'earbuds'], note: 'Wired earphones' },
  { id: 80, name: 'Umbrella (compact)', category: 'home', price: 349, tags: ['rain', 'travel', 'monsoon'], keywords: ['umbrella', 'rain', 'monsoon', 'travel'], note: 'For sudden rain' },
  { id: 81, name: 'Raincoat', category: 'home', price: 450, tags: ['rain', 'monsoon', 'travel'], keywords: ['raincoat', 'rain', 'monsoon'], note: 'Stay dry in the rain' },
  { id: 82, name: 'Notebook + Pen Set', category: 'stationery', price: 120, tags: ['study', 'stationery', 'work', 'student'], keywords: ['notebook', 'pen', 'stationery', 'study', 'exam'], note: 'For study and notes' },
  { id: 83, name: 'Sticky Notes + Highlighters', category: 'stationery', price: 150, tags: ['study', 'stationery', 'exam', 'work'], keywords: ['sticky notes', 'highlighter', 'study', 'exam', 'revision'], note: 'Exam-prep stationery' },
  { id: 84, name: 'Gift Wrapping Paper + Ribbon', category: 'misc', price: 99, tags: ['gift', 'birthday', 'party'], keywords: ['gift wrap', 'wrapping', 'gift', 'birthday', 'present'], note: 'Wrap a last-minute gift' },
  { id: 85, name: 'Birthday Candles + Party Caps', category: 'misc', price: 130, tags: ['party', 'birthday', 'celebration'], keywords: ['birthday', 'candles', 'party', 'celebration'], note: 'Last-minute birthday kit' },
  { id: 86, name: 'Scented Candle (gift)', category: 'misc', price: 280, tags: ['gift', 'home', 'fragrance'], keywords: ['scented candle', 'gift', 'fragrance', 'decor'], note: 'Thoughtful small gift' },
  { id: 87, name: 'Dog Food 1kg', category: 'pet', price: 320, tags: ['pet', 'dog', 'food'], keywords: ['dog food', 'pet', 'dog', 'puppy'], note: 'For your dog' },
  { id: 88, name: 'Cat Food 1kg', category: 'pet', price: 340, tags: ['pet', 'cat', 'food'], keywords: ['cat food', 'pet', 'cat', 'kitten'], note: 'For your cat' },
  { id: 89, name: 'Mop + Bucket Set', category: 'household', price: 499, tags: ['cleaning', 'household'], keywords: ['mop', 'bucket', 'cleaning', 'floor'], note: 'Floor cleaning set' },
  { id: 90, name: 'Insect Killer Spray', category: 'home', price: 145, tags: ['home', 'insects', 'cleaning'], keywords: ['insect spray', 'cockroach', 'hit', 'pest', 'insects'], note: 'Kills household insects' }
];

export function catalogById(id) {
  return CATALOG.find((p) => p.id === id);
}
