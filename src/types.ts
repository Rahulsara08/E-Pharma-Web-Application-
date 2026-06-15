export interface Medicine {
  id: string;
  name: string;
  brand: string;
  genericName: string;
  composition: string;
  manufacturer: string;
  dosageForm: string; // e.g., "Tablet", "Capsule", "Suspension", "Inhaler"
  price: number;
  originalPrice?: number;
  prescriptionRequired: boolean;
  category: "Prescription" | "Over-the-Counter" | "Chronic Care" | "Wellness" | "Personal Care";
  image: string;
  usageInstructions: string;
  sideEffects: string;
  warnings: string;
  storage: string;
  rating: number;
  reviewsCount: number;
  availability: "In Stock" | "Low Stock" | "Out of Stock";
  deliveryTime: string; // e.g., "24 Hours", "2 Hours"
}

export interface CartItem {
  medicine: Medicine;
  quantity: number;
}

export interface PrescriptionOCR {
  doctorName: string;
  doctorRegistration: string;
  patientName: string;
  date: string;
  medicines: Array<{
    name: string;
    dosage: string;
    duration: string;
    purpose: string;
    prescriptionRequired: boolean;
  }>;
  validationFeedback: string;
  confidenceScore: number;
  ocrPassed: boolean;
  pharmacistApproved: boolean;
  status: "Pending" | "AI Checked" | "Approved" | "Rejected";
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  qualifications: string;
  experience: number; // in years
  rating: number;
  consultationFee: number;
  availability: string; // e.g., "10:00 AM - 04:00 PM"
  image: string;
  isOnline: boolean;
}

export interface Appointment {
  id: string;
  doctor: Doctor;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  date: string;
  timeSlot: string;
  mode: "Video" | "Audio" | "Chat";
  status: "Scheduled" | "Completed" | "Cancelled";
  notes?: string;
  prescriptionIssued?: boolean;
}

export interface LabTest {
  id: string;
  name: string;
  category: "Blood Test" | "Full Body" | "Diabetes" | "Thyroid" | "Heart" | "Vitamin";
  price: number;
  originalPrice?: number;
  timeToReport: string; // e.g., "12 Hours"
  sampleType: string; // e.g., "Blood", "Urine"
  homeCollection: boolean;
  purpose: string;
  markersTested: string[];
}

export interface HealthPackage {
  id: string;
  name: string;
  testsCount: number;
  price: number;
  originalPrice?: number;
  description: string;
  testsIncluded: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: "Nutrition" | "Chronic Disease" | "Healthcare News" | "Wellness Guides";
  excerpt: string;
  content: string;
  author: string;
  readTime: string;
  date: string;
  image: string;
}

export interface OrderState {
  orderId: string;
  items: CartItem[];
  totalAmount: number;
  deliveryAddress: {
    fullName: string;
    phone: string;
    pincode: string;
    addressLine: string;
    city: string;
    state: string;
  };
  paymentMethod: string;
  status: "Placed" | "Verified" | "Packed" | "Shipped" | "OutForDelivery" | "Delivered";
  prescriptionScans?: string[];
  timeline: {
    placed: string;
    verified?: string;
    packed?: string;
    shipped?: string;
    outForDelivery?: string;
    delivered?: string;
  };
  couponApplied?: string;
  discountPercentage?: number;
}
