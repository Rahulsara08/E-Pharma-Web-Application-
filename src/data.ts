import { Medicine, Doctor, LabTest, HealthPackage, BlogPost } from "./types";

export const CATEGORIES = [
  { name: "Prescription", id: "Prescription", count: 18, icon: "FileText" },
  { name: "Over-the-Counter", id: "Over-the-Counter", count: 24, icon: "Layers" },
  { name: "Chronic Care", id: "Chronic Care", count: 32, icon: "Activity" },
  { name: "Wellness & Supplements", id: "Wellness", count: 40, icon: "HeartPulse" },
  { name: "Personal Care", id: "Personal Care", count: 15, icon: "Sparkles" }
];

export const MEDICINES: Medicine[] = [
  {
    id: "med-1",
    name: "Amoxicillin 500mg",
    brand: "Novamox 500",
    genericName: "Amoxicillin Trihydrate",
    composition: "Amoxicillin Trihydrate IP 500mg",
    manufacturer: "Cipla Ltd",
    dosageForm: "Capsule",
    price: 98,
    originalPrice: 120,
    prescriptionRequired: true,
    category: "Prescription",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&q=80",
    usageInstructions: "To be taken orally with water, as directed by the physician. Complete the full course of therapy.",
    sideEffects: "Nausea, diarrhea, vomiting, skin rashes, or hypersensitivity.",
    warnings: "Do not take if you have a known allergy to penicillin. Use caution in patients with renal impairment.",
    storage: "Store below 25°C in dry conditions. Keep out of reach of children.",
    rating: 4.6,
    reviewsCount: 340,
    availability: "In Stock",
    deliveryTime: "2 Hours"
  },
  {
    id: "med-2",
    name: "Paracetamol 650mg",
    brand: "Dolo 650",
    genericName: "Paracetamol",
    composition: "Paracetamol IP 650mg",
    manufacturer: "Micro Labs Ltd",
    dosageForm: "Tablet",
    price: 32,
    originalPrice: 35,
    prescriptionRequired: false,
    category: "Over-the-Counter",
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=100&q=80",
    usageInstructions: "1 tablet whenever fever or pain occurs, maintaining a gap of at least 4-6 hours. Do not exceed 4 tablets in 24 hours.",
    sideEffects: "Allergic skin reactions, liver damage if taken in severe excess.",
    warnings: "Avoid taking concurrent medications containing paracetamol. Inform vendor of pre-existing liver disease.",
    storage: "Store in a cool, dark, and dry place. Keep protected from direct sunlight.",
    rating: 4.9,
    reviewsCount: 1240,
    availability: "In Stock",
    deliveryTime: "24 Hours"
  },
  {
    id: "med-3",
    name: "Atorvastatin 10mg",
    brand: "Lipvas 10",
    genericName: "Atorvastatin Calcium",
    composition: "Atorvastatin Calcium IP equivalent to Atorvastatin 10mg",
    manufacturer: "Cipla Ltd",
    dosageForm: "Tablet",
    price: 145,
    originalPrice: 168,
    prescriptionRequired: true,
    category: "Chronic Care",
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=100&q=80",
    usageInstructions: "Standard adult dose is 1 tablet once daily, preferably at bedtime, or as advised by your cardiologist.",
    sideEffects: "Headache, muscle pain (myalgia), digestive issues, elevated liver enzymes.",
    warnings: "Strictly contraindicated in active liver disease or during pregnancy. Report unexplained muscle aches immediately.",
    storage: "Store in dry place below 30°C. Protect from moisture.",
    rating: 4.7,
    reviewsCount: 412,
    availability: "In Stock",
    deliveryTime: "2 Hours"
  },
  {
    id: "med-4",
    name: "Metformin 500mg",
    brand: "Glycomet 500",
    genericName: "Metformin Hydrochloride",
    composition: "Metformin Hydrochloride IP 500mg",
    manufacturer: "USV Private Ltd",
    dosageForm: "Tablet",
    price: 25,
    originalPrice: 30,
    prescriptionRequired: true,
    category: "Chronic Care",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=100&q=80",
    usageInstructions: "To be taken orally with meals, usually 1 or 2 tablets daily to minimize stomach irritation.",
    sideEffects: "Nausea, metallic taste, gas, abdominal bloating, lactic acidosis (exceedingly rare).",
    warnings: "Do not use if suffering from critical kidney failure. Pause medication preceding any contrast CT scans.",
    storage: "Store below 25°C. Protect from heat and moisture.",
    rating: 4.8,
    reviewsCount: 890,
    availability: "In Stock",
    deliveryTime: "2 Hours"
  },
  {
    id: "med-5",
    name: "Montelukast & Levocetirizine",
    brand: "Montair LC",
    genericName: "Montelukast Sodium & Levocetirizine Dihydrochloride",
    composition: "Montelukast Sodium IP 10mg + Levocetirizine Dihydrochloride IP 5mg",
    manufacturer: "Cipla Ltd",
    dosageForm: "Tablet",
    price: 185,
    originalPrice: 210,
    prescriptionRequired: true,
    category: "Prescription",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=100&q=80",
    usageInstructions: "1 tablet once daily, ideally in the evening or night, with or without food.",
    sideEffects: "Mild drowsiness, dry mouth, headache, sore throat, or abdominal pain.",
    warnings: "Avoid tasks requiring complete alertness (such as driving) until your relative sedation is tested.",
    storage: "Store in a well-closed light-resistant container at room temperature.",
    rating: 4.5,
    reviewsCount: 220,
    availability: "In Stock",
    deliveryTime: "2 Hours"
  },
  {
    id: "med-6",
    name: "Levothyroxine 50mcg",
    brand: "Thyronorm 50",
    genericName: "Levothyroxine Sodium",
    composition: "Levothyroxine Sodium IP 50mcg",
    manufacturer: "Abbott India Ltd",
    dosageForm: "Tablet",
    price: 112,
    originalPrice: 125,
    prescriptionRequired: true,
    category: "Chronic Care",
    image: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=100&q=80",
    usageInstructions: "1 tablet daily strictly in the morning on an empty stomach, at least 30-45 minutes before tea, milk, or breakfast.",
    sideEffects: "Symptoms of hyperthyroidism if overdosed, e.g., palpitation, tremors, weight loss.",
    warnings: "Adhere to specific dosage; regular blood monitoring of TSH is highly advised.",
    storage: "Store between 2° to 8°C ideally, or in tight containers away from direct heat.",
    rating: 4.9,
    reviewsCount: 650,
    availability: "In Stock",
    deliveryTime: "24 Hours"
  },
  {
    id: "med-7",
    name: "Vitamin D3 Gold 60K",
    brand: "Uprise-D3 60K",
    genericName: "Cholecalciferol (Vitamin D3)",
    composition: "Cholecalciferol IP 60000 IU",
    manufacturer: "Alkem Laboratories Ltd",
    dosageForm: "Capsule",
    price: 135,
    originalPrice: 155,
    prescriptionRequired: false,
    category: "Wellness",
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=100&q=80",
    usageInstructions: "1 capsule once a week for 8-12 weeks with milk or a heavy fat meal, or as suggested by your physician.",
    sideEffects: "High blood calcium levels (hypercalcemia) if consumed in extreme volumes repeatedly.",
    warnings: "Avoid concurrent mega-dose supplements of calcium. Regular level measurement is ideal.",
    storage: "Protect from light and moisture. Store below 25°C.",
    rating: 4.8,
    reviewsCount: 920,
    availability: "In Stock",
    deliveryTime: "2 Hours"
  },
  {
    id: "med-8",
    name: "Pantoprazole Gastro-Resistant",
    brand: "Pan 40",
    genericName: "Pantoprazole Sodium",
    composition: "Pantoprazole Sodium IP equivalent to Pantoprazole 40mg",
    manufacturer: "Alkem Laboratories Ltd",
    dosageForm: "Tablet",
    price: 85,
    originalPrice: 102,
    prescriptionRequired: true,
    category: "Prescription",
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=100&q=80",
    usageInstructions: "1 tablet once daily, morning or before meal, swallowed whole (do not crush or chew).",
    sideEffects: "Headache, diarrhea, bloating, nausea, or dizziness.",
    warnings: "Prolonged use can impact Vitamin B12 absorption. Report chronic bone aches.",
    storage: "Store dry. Keep below 25°C.",
    rating: 4.7,
    reviewsCount: 480,
    availability: "In Stock",
    deliveryTime: "24 Hours"
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Alok Sharma, MD",
    specialty: "General Physician & Diabetologist",
    qualifications: "MD (Internal Medicine), PG Dip in Diabetology",
    experience: 16,
    rating: 4.9,
    consultationFee: 500,
    availability: "09:00 AM - 01:00 PM, 05:00 PM - 08:00 PM",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&q=80",
    isOnline: true
  },
  {
    id: "doc-2",
    name: "Dr. Rachel Green, MBBS",
    specialty: "Pediatrician & Child Specialist",
    qualifications: "MBBS, DCH (Diploma in Child Health)",
    experience: 12,
    rating: 4.8,
    consultationFee: 400,
    availability: "11:00 AM - 03:00 PM",
    image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?w=150&q=80",
    isOnline: true
  },
  {
    id: "doc-3",
    name: "Dr. Sandeep Nair, DM",
    specialty: "Cardiologist & Vascular Consultant",
    qualifications: "MD, DM (Cardiology), FACC",
    experience: 20,
    rating: 5.0,
    consultationFee: 800,
    availability: "04:00 PM - 07:00 PM",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&q=80",
    isOnline: false
  }
];

export const LAB_TESTS: LabTest[] = [
  {
    id: "lab-1",
    name: "HbA1c & Fasting Blue Blood Profile",
    category: "Diabetes",
    price: 399,
    originalPrice: 799,
    timeToReport: "12 Hours",
    sampleType: "Blood",
    homeCollection: true,
    purpose: "Evaluate average red blood sugar records over past 3 months to monitor diabetic tendencies.",
    markersTested: ["HbA1c Group Index", "Diagnostic Fasting Plasma Glucose Level"]
  },
  {
    id: "lab-2",
    name: "Active Lipid Cardiac Risk Profile",
    category: "Heart",
    price: 499,
    originalPrice: 999,
    timeToReport: "12 Hours",
    sampleType: "Blood",
    homeCollection: true,
    purpose: "Assess vital blood cholesterol indexes to determine cardiovascular stability and lipid deposit ratios.",
    markersTested: ["Total Cholesterol", "HDL 'Good' Cholesterol", "LDL 'Bad' Cholesterol", "Serum Triglycerides"]
  },
  {
    id: "lab-3",
    name: "Thyroid Active Marker Panel (T3, T4, TSH)",
    category: "Thyroid",
    price: 350,
    originalPrice: 600,
    timeToReport: "24 Hours",
    sampleType: "Blood",
    homeCollection: true,
    purpose: "Understand hormonal thyroid performance, diagnosing Hypothyroidism or Hyperthyroidism anomalies.",
    markersTested: ["Triiodothyronine T3", "Thyroxine T4", "Thyroid Stimulating Hormone TSH"]
  },
  {
    id: "lab-4",
    name: "Executive Ultimate Gold Full Body Wellness Care",
    category: "Full Body",
    price: 1499,
    originalPrice: 2999,
    timeToReport: "24 Hours",
    sampleType: "Blood, Urine",
    homeCollection: true,
    purpose: "Holistic, extensive wellness screening checking liver function, kidney filtering stats, vitamins, and minerals.",
    markersTested: ["Liver Function (LFT - 12 Markers)", "Kidney Wellness (KFT - 8 Markers)", "Complete Blood Count (CBC - 24 Markers)", "Vitamin D3", "Vitamin B12", "Urinalysis Index Panel"]
  }
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: "pack-1",
    name: "Senior Citizen Wellness Package",
    testsCount: 42,
    price: 1999,
    originalPrice: 3999,
    description: "Tailored multi-system health scanning for geriatric parents, tracking heart rate markers, arthritis, bone calcium levels, and digestive functions.",
    testsIncluded: ["Liver Test Panel", "Kidney Clearance Test", "Dual Vit-Supplement Scan", "Bone Mineral Calcium Analysis"]
  },
  {
    id: "pack-2",
    name: "Fit India Active Nutrition Package",
    testsCount: 18,
    price: 899,
    originalPrice: 1599,
    description: "Specially formulated parameters designed for fitness enthusiasts tracking base anemia, active vitamin indices, muscle lactic profile, and thyroid velocity.",
    testsIncluded: ["Vitamin D Capsule Count", "Serum Ferritin Level", "Total Blood CBC Profiling", "Thyroid TSH Clearance"]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "10 Surprising Superfoods for Cardiac Longevity and Lower BP",
    category: "Nutrition",
    excerpt: "Learn how minor active nutritional additions such as berries, pumpkin seeds, and spinach protect cardiac endothelial cells from high cholesterol.",
    content: `A healthy heart is the cornerstone of life. Incorporating specific superfoods can drastically reduce systolic pressure, cleanse arteries, and foster high-density lipoprotein (HDL) synthesis. Let's look at the science of food:
    
### 1. Leafy Greens
Spinach and kale are packed with dietary Nitrates, which relax vessel walls, dropping arterial friction.

### 2. Deep Blueberries and Blackberries
Anthocyanins inside berries act as powerful cell defense mechanisms, preventing fat oxidation inside arterial pathways.

### 3. Chia Seeds and Walnut Meals
Loaded with Omega-3 active fatty acids, walnuts drop serum level triglycerides, inhibiting clot risks.

### 4. Raw Garlic Extractions
Alicin compound exhibits natural vasodilator attributes, keeping peripheral arteries supple.`,
    author: "Dr. Alok Sharma, MD",
    readTime: "5 mins read",
    date: "June 12, 2026",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=500&q=80"
  },
  {
    id: "blog-2",
    title: "The Ultimate Guide to Understanding Thyroid Health & Hypothyroidism",
    category: "Chronic Disease",
    excerpt: "Feeling persistently exhausted? Discover the silent signs of low levothyroxine production and how to manage thyroid levels effectively.",
    content: `The thyroid is a tiny butterfly-shaped endocrine gland in your throat that controls your metabolic speedometer. When it slows down, every cellular function lags. Let's list critical items:

### High Alert Symptoms of Hypothyroidism
* Unexplained fat gains even beneath tight calorie logs.
* Persistent morning brain fog and physical exhaustion.
* Dry flaky skin, hair thinning, and feeling cold in warm environments.
* Muscle tremors or fluctuating heartbeat profiles.

### Effective Medical Solutions
Take your **Levothyroxine** capsules strictly on an empty stomach with standard clear water. Calcium, milk, or breakfast coffee can lower its absorption rate by over 40%. Conduct thyroid TSH checks every 6 months to maintain correct dosing ranges.`,
    author: "Dr. Rachel Green, MBBS",
    readTime: "4 mins read",
    date: "June 10, 2026",
    image: "https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?w=500&q=80"
  }
];
