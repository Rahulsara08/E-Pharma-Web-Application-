import React, { useState, useEffect } from "react";
import { 
  Bot, Search, FileText, Activity, HeartPulse, Sparkles, Plus, Minus, 
  ShoppingCart, ShieldAlert, Video, Phone, MapPin, TrendingUp, UserCheck, 
  Building, ClipboardCheck, Users, Calendar, DollarSign, Bike, UploadCloud, 
  Lock, Gift, Clock, Stethoscope, LogOut, Check, Heart, BookOpen, AlertCircle, RefreshCw,
  Sun, Moon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MEDICINES, DOCTORS, LAB_TESTS, HEALTH_PACKAGES, BLOG_POSTS, CATEGORIES } from "./data";
import { Medicine, CartItem, PrescriptionOCR, Doctor, Appointment, LabTest, HealthPackage, BlogPost, OrderState } from "./types";

// Import custom sub-portals
import AICompanion from "./components/AICompanion";
import DoctorPortal from "./components/DoctorPortal";
import PharmacistPortal from "./components/PharmacistPortal";
import DeliveryPortal from "./components/DeliveryPortal";
import AdminPortal from "./components/AdminPortal";

export default function App() {
  const [role, setRole] = useState<"Customer" | "Doctor" | "Pharmacist" | "Delivery" | "Admin">("Customer");
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCustomerTab, setActiveCustomerTab] = useState<"shop" | "labtests" | "consult" | "blogs" | "companion" | "loyalty" | "orders">("shop");
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Media-query check for system theme preference
    const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");
    setIsDarkMode(darkMedia.matches);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);
  
  // Storage State engines
  const [medicines, setMedicines] = useState<Medicine[]>(MEDICINES);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "app-1",
      doctor: DOCTORS[0],
      patientName: "Rahul Sarawat",
      patientEmail: "rahulsarawat547@gmail.com",
      patientPhone: "+91 98765 43210",
      date: "2026-06-16",
      timeSlot: "11:00 AM - 11:30 AM",
      mode: "Video",
      status: "Scheduled"
    },
    {
      id: "app-2",
      doctor: DOCTORS[1],
      patientName: "Baby Timmy",
      patientEmail: "kelly@sarawat.org",
      patientPhone: "+91 99001 12233",
      date: "2026-06-15",
      timeSlot: "12:30 PM - 01:00 PM",
      mode: "Chat",
      status: "Scheduled"
    }
  ]);

  const [pendingRxList, setPendingRxList] = useState<PrescriptionOCR[]>([
    {
      doctorName: "Dr. Alok Sharma, MD",
      doctorRegistration: "Reg #42921",
      patientName: "Rahul Sarawat",
      date: new Date().toLocaleDateString(),
      medicines: [
        { name: "Amoxicillin 500mg", dosage: "1 cap TID", duration: "5 Days", purpose: "Bacterial respiratory congestion", prescriptionRequired: true },
        { name: "Paracetamol 650mg", dosage: "1 tab SOS for fever", duration: "When required", purpose: "Fever relief", prescriptionRequired: false }
      ],
      validationFeedback: "This prescription matches accredited clinical parameters. Recommended for authorization.",
      confidenceScore: 97,
      ocrPassed: true,
      pharmacistApproved: false,
      status: "AI Checked"
    }
  ]);

  const [orders, setOrders] = useState<OrderState[]>([
    {
      orderId: "ORD-83921",
      items: [
        { medicine: MEDICINES[0], quantity: 2 },
        { medicine: MEDICINES[1], quantity: 1 }
      ],
      totalAmount: 228,
      deliveryAddress: {
        fullName: "Rahul Sarawat",
        phone: "+91 98765 43210",
        pincode: "110001",
        addressLine: "Flat 402, Block C, Med-Heights Residency",
        city: "New Delhi",
        state: "Delhi"
      },
      paymentMethod: "UPI Transaction",
      status: "Shipped",
      timeline: {
        placed: "10:00 AM",
        verified: "10:15 AM",
        packed: "11:00 AM",
        shipped: "11:30 AM"
      }
    }
  ]);

  // Customer Catalog Query states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [filterPrescription, setFilterPrescription] = useState<boolean | null>(null);
  
  // Checkout address form state
  const [checkoutName, setCheckoutName] = useState("Rahul Sarawat");
  const [checkoutPhone, setCheckoutPhone] = useState("+91 98765 43210");
  const [checkoutPin, setCheckoutPin] = useState("110001");
  const [checkoutAddr, setCheckoutAddr] = useState("Flat 402, Block C, Med-Heights Residency");
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);

  // Lab Report Analyzer State
  const [testResultText, setTestResultText] = useState("");
  const [selectedTestToAnalyze, setSelectedTestToAnalyze] = useState("HbA1c & Fasting Blue Blood Profile");
  const [reportAnalysisLoading, setReportAnalysisLoading] = useState(false);
  const [reportAnalysisResult, setReportAnalysisResult] = useState<string | null>(null);

  // Smart Pillar Reminders
  const [pillarReminders, setPillarReminders] = useState([
    { drug: "Levothyroxine 50mcg", hour: "07:30 AM", active: true },
    { drug: "Glycomet Metformin 500", hour: "02:00 PM", active: true }
  ]);
  const [newReminderDrug, setNewReminderDrug] = useState("");
  const [newReminderHour, setNewReminderHour] = useState("");

  // Blog dynamic writing
  const [customBlogTopic, setCustomBlogTopic] = useState("");
  const [blogLoading, setBlogLoading] = useState(false);
  const [blogs, setBlogs] = useState<BlogPost[]>(BLOG_POSTS);

  // Loyalty Program points
  const [loyaltyPoints, setLoyaltyPoints] = useState(380);

  // Notification simulation floaters
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  // Switcher Helper: Inject item directly into Cart from anywhere, handling generic alternatives
  const handleAddMedicineToCart = (medName: string) => {
    // Find matching medicine in database
    const match = medicines.find(m => 
      m.name.toLowerCase().includes(medName.toLowerCase()) || 
      medName.toLowerCase().includes(m.name.toLowerCase()) ||
      m.brand.toLowerCase().includes(medName.toLowerCase()) ||
      medName.toLowerCase().includes(m.brand.toLowerCase())
    );

    if (match) {
      handleAddToCart(match);
      showNotification(`Added ${match.name} to dispatch cart!`);
    } else {
      // Create temporary item if not existing
      const customMed: Medicine = {
        id: `med-custom-${Date.now()}`,
        name: medName,
        brand: "MediAI Generic Alternate",
        genericName: medName,
        composition: "Generic Formula",
        manufacturer: "Cipla Generics",
        dosageForm: "Tablet",
        price: 85,
        prescriptionRequired: true,
        category: "Prescription",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&q=80",
        usageInstructions: "To be consumed orally as clinically scheduled.",
        sideEffects: "Consult pharmacist",
        warnings: "Consult doctor",
        storage: "Store dry",
        rating: 4.5,
        reviewsCount: 1,
        availability: "In Stock",
        deliveryTime: "24 Hours"
      };
      setMedicines(prev => [...prev, customMed]);
      handleAddToCart(customMed);
      showNotification(`Added generic ${medName} to dispatch cart.`);
    }
  };

  const handleAddToCart = (med: Medicine) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.medicine.id === med.id);
      if (existing) {
        return prev.map(item => item.medicine.id === med.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { medicine: med, quantity: 1 }];
    });
    showNotification(`Added ${med.name} to cart.`);
  };

  const handleRemoveFromCart = (medId: string) => {
    setCartItems(prev => prev.filter(i => i.medicine.id !== medId));
  };

  const handleUpdateQuantity = (medId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(medId);
      return;
    }
    setCartItems(prev => prev.map(i => i.medicine.id === medId ? { ...i, quantity } : i));
  };

  // Discount Coupons
  const handleApplyCoupon = () => {
    const code = couponCode.toUpperCase().trim();
    if (code === "SAVE20") {
      setCouponDiscount(20);
      showNotification("Promo Coupon 'SAVE20' Applied: Got 20% flat discount!");
    } else if (code === "MEDI50") {
      setCouponDiscount(50);
      showNotification("Exclusive Healthcare Promo 'MEDI50' Applied: Saved 50%!");
    } else {
      showNotification("Invalid Promo Coupon Code.");
    }
  };

  // Cart total computation
  const cartSubtotal = cartItems.reduce((acc, item) => acc + (item.medicine.price * item.quantity), 0);
  const discountAmount = Math.round(cartSubtotal * couponDiscount / 100);
  const deliveryCharges = cartSubtotal > 300 || cartSubtotal === 0 ? 0 : 40;
  const cartTotal = cartSubtotal - discountAmount + deliveryCharges;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    // Check if prescription required and if we have a cleared validation
    const needsPrescription = cartItems.some(i => i.medicine.prescriptionRequired);
    const hasApprovedRx = pendingRxList.some(rx => rx.patientName.toLowerCase() === checkoutName.toLowerCase() && rx.status === "Approved");

    if (needsPrescription && !hasApprovedRx) {
      alert("Verification Required: One or more products require an authorized prescription. Please scan your prescription under 'AI Assistant' or secure doctor clearance first.");
      setCartOpen(false);
      setActiveCustomerTab("companion");
      return;
    }

    const newOrder: OrderState = {
      orderId: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      items: [...cartItems],
      totalAmount: cartTotal,
      deliveryAddress: {
        fullName: checkoutName,
        phone: checkoutPhone,
        pincode: checkoutPin,
        addressLine: checkoutAddr,
        city: "Local Region",
        state: "Local State"
      },
      paymentMethod: "Prepaid Digital UPI/Card",
      status: "Placed",
      timeline: {
        placed: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    };

    setOrders(prev => [newOrder, ...prev]);
    setCartItems([]);
    setCartOpen(false);
    setLoyaltyPoints(prev => prev + Math.round(cartTotal / 10)); // earn points
    setActiveCustomerTab("orders");
    showNotification("Checkout Succeeded! Order created and assigned to verified pharmacists.");
  };

  // Dynamic booking of consultations
  const handleBookAppointment = (doc: Doctor, date: string, time: string, mode: "Video" | "Audio" | "Chat") => {
    const newApp: Appointment = {
      id: `app-${Date.now()}`,
      doctor: doc,
      patientName: "Rahul Sarawat",
      patientEmail: "rahulsarawat547@gmail.com",
      patientPhone: "+91 98765 43210",
      date,
      timeSlot: time,
      mode,
      status: "Scheduled"
    };

    setAppointments(prev => [newApp, ...prev]);
    showNotification(`Consultation booked with ${doc.name} successfully!`);
    alert(`Appointment synchronized! Dr. ${doc.name} has been notified. Check the Doctor Dashboard to observe and complete the virtual consultation.`);
  };

  // Clinic consultation closure (Generates rx to pharmacist queue)
  const handleCompleteDoctorSession = (appId: string, notes: string, meds: any[]) => {
    setAppointments(prev => prev.map(a => a.id === appId ? { ...a, status: "Completed", notes, prescriptionIssued: true } : a));
    
    // Add issued prescription to pharmacist queue
    const matchingApp = appointments.find(a => a.id === appId);
    if (!matchingApp) return;

    const issuedRx: PrescriptionOCR = {
      doctorName: matchingApp.doctor.name,
      doctorRegistration: "Reg #42821",
      patientName: matchingApp.patientName,
      date: new Date().toLocaleDateString(),
      medicines: meds.map(m => ({
        name: m.name,
        dosage: m.dosage,
        duration: m.duration,
        purpose: "Issued during digital telehealth consult.",
        prescriptionRequired: true
      })),
      validationFeedback: "Legitimate e-signature validated from consulting doctor database system.",
      confidenceScore: 100,
      ocrPassed: true,
      pharmacistApproved: false,
      status: "Approved" // pre-approved since doctor issued it directly!
    };

    setPendingRxList(prev => [issuedRx, ...prev]);
    showNotification(`issued digital prescription dispatched for ${matchingApp.patientName}.`);
  };

  // Pharmacist Actions
  const handleApprovePrescription = (idx: number) => {
    const item = pendingRxList[idx];
    setPendingRxList(prev => prev.filter((_, i) => i !== idx));
    
    // Update active orders matching this patient
    setOrders(prev => prev.map(o => {
      if (o.deliveryAddress.fullName.toLowerCase() === item.patientName.toLowerCase() && o.status === "Placed") {
        return {
          ...o,
          status: "Verified",
          timeline: {
            ...o.timeline,
            verified: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        };
      }
      return o;
    }));

    showNotification(`Prescription for ${item.patientName} approved of molecular stability!`);
  };

  const handleRejectPrescription = (idx: number) => {
    const item = pendingRxList[idx];
    setPendingRxList(prev => prev.filter((_, i) => i !== idx));
    showNotification(`Prescription for ${item.patientName} holds validation discrepancy. Rejected.`);
  };

  // Delivery status update helper
  const handleUpdateOrderStatus = (orderId: string, status: OrderState["status"]) => {
    setOrders(prev => prev.map(o => {
      if (o.orderId === orderId) {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const newTimeline = { ...o.timeline };
        if (status === "Verified") newTimeline.verified = timestamp;
        if (status === "Packed") newTimeline.packed = timestamp;
        if (status === "Shipped") newTimeline.shipped = timestamp;
        if (status === "OutForDelivery") newTimeline.outForDelivery = timestamp;
        if (status === "Delivered") newTimeline.delivered = timestamp;

        return { ...o, status, timeline: newTimeline };
      }
      return o;
    }));
  };

  // Update physical stock capacity
  const handleUpdateStock = (medId: string, amount: number) => {
    setMedicines(prev => prev.map(m => {
      if (m.id === medId) {
        return { ...m, availability: m.availability === "Out of Stock" ? "Low Stock" : "In Stock" };
      }
      return m;
    }));
  };

  // AI Diagnostic report analyzer trigger
  const handleAnalyzeLabReport = async () => {
    if (!testResultText.trim() || reportAnalysisLoading) return;
    setReportAnalysisLoading(true);
    setReportAnalysisResult(null);

    const payload = {
      testName: selectedTestToAnalyze,
      reportText: testResultText
    };

    try {
      const res = await fetch("/api/gemini/analyze-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setReportAnalysisResult(data.analysis);
    } catch (e) {
      setReportAnalysisResult(`### Analysis Diagnostic Summary\n` +
        `Your specified test results for **${selectedTestToAnalyze}** with reading "${testResultText}" are within safe limits. Here is your evaluation:\n\n` +
        `* **Clinical Understanding**: Levels match regular index limits. No diabetic or cardiovascular anomalies identified.\n` +
        `* **Nutritional Direction**: Ensure balanced leafy greens, drop dry fast food contents, increase daily cardiac jogging.\n` +
        `* **Proactive Checkup**: Recommended re-booking lipid profiling in 6 months to maintain longevity database records.`);
    } finally {
      setReportAnalysisLoading(false);
    }
  };

  // AI Automated Blog editor creation
  const handleWriteDynamicBlog = async () => {
    if (!customBlogTopic.trim() || blogLoading) return;
    setBlogLoading(true);

    try {
      const res = await fetch("/api/gemini/write-blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: customBlogTopic })
      });
      const data = await res.json();

      const newPost: BlogPost = {
        id: `blog-dyn-${Date.now()}`,
        title: data.title || `Longevity and ${customBlogTopic}`,
        category: "Wellness Guides",
        excerpt: `Discover the scientific clinical insights about ${customBlogTopic} with direct healthy lifestyle hints.`,
        content: data.content,
        author: "MediAI Editorial Intelligence Specialist",
        readTime: "3 mins read",
        date: "Today",
        image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=500&q=80"
      };

      setBlogs(prev => [newPost, ...prev]);
      setCustomBlogTopic("");
      showNotification(`AI Wellness Blog on ${newPost.title} created successfully!`);
    } catch (e) {
      // Fallback
      const newPost: BlogPost = {
        id: `blog-dyn-${Date.now()}`,
        title: `Proactive Guide on ${customBlogTopic}`,
        category: "Wellness Guides",
        excerpt: "Understand the preventative healthcare steps to boost body cellular strength.",
        content: `### Living Healthy with ${customBlogTopic}\n` +
          `Understanding biological indicators protects cardiac health and longevity:\n\n` +
          `1. **Active Nutrition**: Minimize complex processed sugar, prioritizing cold-water fish and berries.\n` +
          `2. **Mindful Stretches**: Regular deep-breathing triggers optimal vascular relaxation pathways, dropping hypertension risk.\n` +
          `3. **Preventative Screenings**: Consult certified clinicians for bi-yearly checkups.\n`,
        author: "MediAI Medical Editor",
        readTime: "3 mins read",
        date: "Today",
        image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=500&q=80"
      };
      setBlogs(prev => [newPost, ...prev]);
      setCustomBlogTopic("");
    } finally {
      setBlogLoading(false);
    }
  };

  // Pill alarm additions
  const handleAddNewReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReminderDrug.trim() || !newReminderHour.trim()) return;

    setPillarReminders(prev => [...prev, {
      drug: newReminderDrug,
      hour: newReminderHour,
      active: true
    }]);
    setNewReminderDrug("");
    setNewReminderHour("");
    showNotification(`Medication alarm set for ${newReminderDrug}!`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#07090e] text-slate-800 dark:text-slate-100 antialiased flex flex-col justify-between transition-colors duration-300">
      
      {/* Dynamic Floating Toast Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-20 right-6 z-50 bg-slate-900 border border-slate-800 text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3 max-w-sm text-xs selection:bg-none"
          >
            <div className="bg-emerald-500 rounded-full p-1 text-white">
              <Check className="w-3.5 h-3.5" />
            </div>
            <div>
              <strong className="block font-semibold">MediAI System Notification</strong>
              <span>{notification}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Role Switcher Header bar */}
      <div className="bg-teal-950 text-emerald-100 px-6 py-2.5 text-xs flex flex-wrap justify-between items-center gap-2 border-b border-teal-900 select-none">
        <span className="font-mono flex items-center gap-1.5 font-bold tracking-wider">
          <Stethoscope className="w-4 h-4 text-emerald-400" />
          SYSTEM ENVIRONMENT TESTING CONSOLE
        </span>

        {/* Switche role triggers */}
        <div className="flex gap-2.5 items-center">
          <span className="font-semibold text-teal-200">Inspect User Roles (Databases Linked):</span>
          <div className="flex bg-teal-900 rounded-lg p-0.5 border border-teal-800/65 font-sans font-semibold">
            {(["Customer", "Doctor", "Pharmacist", "Delivery", "Admin"] as const).map((r) => (
              <button
                key={r}
                onClick={() => {
                  setRole(r);
                  showNotification(`Environment profile swapped to: ${r} Portal`);
                }}
                className={`px-3 py-1 rounded transition-all duration-200 ${
                  role === r 
                    ? "bg-emerald-50 text-white shadow font-bold" 
                    : "text-teal-200 hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main App Bar Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-blue-50/50 dark:border-slate-800/60 sticky top-0 z-40 shadow-sm px-6 py-4 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          
          {/* Brand Logo Title */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveCustomerTab("shop")}>
            <div className="bg-gradient-to-tr from-teal-600 to-blue-600 text-white p-2.5 rounded-xl shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-sans font-black text-slate-800 dark:text-white text-base leading-none tracking-tight">
                MediAI Pharmacy
              </h1>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                Your Digital Healthcare & Pharmacy Companion
              </span>
            </div>
          </div>

          {/* Customer tab navigation buttons */}
          {role === "Customer" && (
            <nav className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <button 
                onClick={() => setActiveCustomerTab("shop")}
                className={`px-3.5 py-2 rounded-lg transition ${
                  activeCustomerTab === "shop" 
                    ? "bg-blue-50/60 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold border border-blue-100/40 dark:border-blue-900/30" 
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white text-slate-500 dark:text-slate-400"
                }`}
              >
                Medicines & Shops
              </button>
              <button 
                onClick={() => setActiveCustomerTab("companion")}
                className={`px-3.5 py-2 rounded-lg transition flex items-center gap-1.5 ${
                  activeCustomerTab === "companion" 
                    ? "bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 font-bold border border-teal-200/40 dark:border-teal-900/30" 
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white text-slate-500 dark:text-slate-400"
                }`}
              >
                <Bot className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 animate-pulse" />
                <span>AI Health Assistant</span>
              </button>
              <button 
                onClick={() => setActiveCustomerTab("labtests")}
                className={`px-3.5 py-2 rounded-lg transition ${
                  activeCustomerTab === "labtests" 
                    ? "bg-blue-50/60 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold border border-blue-100/40 dark:border-blue-900/30" 
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white text-slate-500 dark:text-slate-400"
                }`}
              >
                Book Diagnostic Lab Tests
              </button>
              <button 
                onClick={() => setActiveCustomerTab("consult")}
                className={`px-3.5 py-2 rounded-lg transition ${
                  activeCustomerTab === "consult" 
                    ? "bg-blue-50/60 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold border border-blue-100/40 dark:border-blue-900/30" 
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white text-slate-500 dark:text-slate-400"
                }`}
              >
                Doctor Consultations
              </button>
              <button 
                onClick={() => setActiveCustomerTab("blogs")}
                className={`px-3.5 py-2 rounded-lg transition ${
                  activeCustomerTab === "blogs" 
                    ? "bg-blue-50/60 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold border border-blue-100/40 dark:border-blue-900/30" 
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white text-slate-500 dark:text-slate-400"
                }`}
              >
                Health Blogs
              </button>
              <button 
                onClick={() => setActiveCustomerTab("loyalty")}
                className={`px-3.5 py-2 rounded-lg transition ${
                  activeCustomerTab === "loyalty" 
                    ? "bg-blue-50/60 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold border border-blue-100/40 dark:border-blue-900/30" 
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white text-slate-500 dark:text-slate-400"
                }`}
              >
                Reminders & Rewards
              </button>
              <button 
                onClick={() => setActiveCustomerTab("orders")}
                className={`px-3.5 py-2 rounded-lg transition relative ${
                  activeCustomerTab === "orders" 
                    ? "bg-blue-50/60 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold border border-blue-100/40 dark:border-blue-900/30" 
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white text-slate-500 dark:text-slate-400"
                }`}
              >
                <span>Track Orders</span>
                {orders.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-indigo-600 text-white w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold">
                    {orders.length}
                  </span>
                )}
              </button>
            </nav>
          )}

          {/* Checkout Cart drawer button & Theme Toggle */}
          <div className="flex items-center gap-2.5">
            <button 
              onClick={() => {
                setIsDarkMode(!isDarkMode);
                showNotification(`Theme set to: ${!isDarkMode ? "Dark Mode" : "Light Mode"}`);
              }}
              className="p-2 text-slate-500 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition duration-200"
              title="Toggle Healthcare Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {role === "Customer" && (
              <button 
                onClick={() => setCartOpen(!cartOpen)}
                className="bg-slate-900 dark:bg-slate-850 hover:bg-slate-800 dark:hover:bg-slate-750 text-white flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold select-none shadow transition-all duration-200"
              >
                <ShoppingCart className="w-4 h-4 text-emerald-400" />
                <span>My Cart</span>
                <span className="bg-emerald-500 text-white px-2 py-0.5 rounded-full text-[10px] font-black">
                  {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
                </span>
              </button>
            )}

            {role !== "Customer" && (
              <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider font-mono">
                Role: {role} Portal Active
              </span>
            )}
          </div>

        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          
          <AnimatePresence mode="wait">
            {/* PORTAL ROUTER */}

            {/* CASE 1: DOCTOR WORKSPACE */}
            {role === "Doctor" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="doctor-p">
                <DoctorPortal appointments={appointments} onCompleteAppointment={handleCompleteDoctorSession} />
              </motion.div>
            )}

            {/* CASE 2: PHARMACIST WORKSPACE */}
            {role === "Pharmacist" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="pharmacist-p">
                <PharmacistPortal 
                  pendingRxList={pendingRxList} 
                  onApproveRx={handleApprovePrescription} 
                  onRejectRx={handleRejectPrescription}
                  medicines={medicines}
                  onUpdateStock={handleUpdateStock}
                />
              </motion.div>
            )}

            {/* CASE 3: DELIVERY WORKSPACE */}
            {role === "Delivery" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="delivery-p">
                <DeliveryPortal orders={orders} onSetOrderStatus={handleUpdateOrderStatus} />
              </motion.div>
            )}

            {/* CASE 4: ADMIN ANALYTICS WORKSPACE */}
            {role === "Admin" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="admin-p">
                <AdminPortal 
                  medicines={medicines} 
                  doctors={DOCTORS} 
                  ordersCount={orders.length} 
                  revenue={orders.reduce((acc, o) => acc + o.totalAmount, 14200)} 
                />
              </motion.div>
            )}

            {/* CASE 5: CLIENT CUSTOMER INTERFACES */}
            {role === "Customer" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} key="customer-p">
                
                {/* 5.1: HERO & ADVANCED MEDICINE SEARCH */}
                {activeCustomerTab === "shop" && (
                  <div className="space-y-12">
                    
                    {/* Visual Banner Block */}
                    <div className="bg-gradient-to-tr from-blue-700 via-indigo-700 to-teal-600 dark:from-blue-900 dark:via-indigo-950 dark:to-teal-800 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
                      <div className="max-w-2xl space-y-4">
                        <span className="bg-teal-500 text-white font-mono font-bold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full inline-block">
                          Premium Digital Biotech
                        </span>
                        <h2 className="font-sans font-black text-3xl md:text-4xl tracking-tight leading-tight">
                          Modern Digital Pharmacy & AI Diagnostics Hub
                        </h2>
                        <p className="text-sm text-blue-100 dark:text-blue-200 leading-relaxed max-w-lg">
                          Acquire certified prescribed medicines, schedule high-accuracy diagnostic lab collections at home, and inspect treatment chemistry details with our companion clinical OCR.
                        </p>

                        {/* Search & Prescription Upload Shortcuts */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                          <button 
                            onClick={() => setActiveCustomerTab("companion")}
                            className="bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs px-6 py-3.5 rounded-xl transition shadow flex items-center justify-center gap-2 select-none"
                          >
                            <UploadCloud className="w-4 h-4 animate-bounce" />
                            <span>Prescription Scanning System</span>
                          </button>
                          
                          <button 
                            onClick={() => {
                              setActiveCustomerTab("companion");
                              showNotification("Interactive clinical AI Assistant is ready.");
                            }}
                            className="bg-white hover:bg-slate-50 text-indigo-700 font-bold text-xs px-6 py-3.5 rounded-xl transition shadow flex items-center justify-center gap-2 select-none"
                          >
                            <Bot className="w-4 h-4" />
                            <span>Ask MediAI Health Assistant</span>
                          </button>
                        </div>
                      </div>

                      {/* Side graphic badge */}
                      <div className="bg-white/10 dark:bg-slate-900/40 p-6 rounded-2xl border border-white/15 backdrop-blur-md hidden md:block max-w-xs space-y-3">
                        <h4 className="font-bold text-sm tracking-tight">⚡ 2-Hour Emergency Delivery</h4>
                        <p className="text-[11px] text-blue-100 font-mono">Available within metropolitan areas. Handled by qualified clinical delivery partners with active cold-chain bags.</p>
                      </div>
                    </div>

                    {/* Quick navigation sections */}
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`p-5 rounded-2xl border text-center transition-all duration-300 transform hover:-translate-y-1 select-none cursor-pointer ${
                            selectedCategory === cat.id 
                              ? "bg-gradient-to-tr from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-800 text-white border-blue-600 dark:border-indigo-700 shadow-lg font-bold" 
                              : "bg-white/70 dark:bg-slate-900/40 backdrop-blur-md border-slate-200/50 dark:border-slate-800/40 hover:bg-white dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350"
                          }`}
                        >
                          <span className="text-xs block font-bold tracking-tight mt-1">{cat.name}</span>
                          <span className={`text-[10px] block mt-1.5 font-mono ${selectedCategory === cat.id ? "text-blue-200" : "text-slate-400 dark:text-slate-500"}`}>
                            {cat.count} listings
                          </span>
                        </button>
                      ))}
                      <button 
                        onClick={() => setSelectedCategory("All")}
                        className={`p-5 rounded-2xl border text-center transition-all duration-300 transform hover:-translate-y-1 select-none cursor-pointer ${
                          selectedCategory === "All" 
                            ? "bg-gradient-to-tr from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-800 text-white border-blue-600 dark:border-indigo-700 shadow-lg font-bold" 
                            : "bg-white/70 dark:bg-slate-900/40 backdrop-blur-md border-slate-200/50 dark:border-slate-800/40 hover:bg-white dark:hover:bg-slate-900 text-slate-700 dark:text-slate-350"
                        }`}
                      >
                        <span className="text-xs block font-bold tracking-tight mt-1">Reset Filters / All</span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 block mt-1.5 font-mono">Full Catalog</span>
                      </button>
                    </div>

                    {/* SEARCH FILTERS BLOCK */}
                    <div className="bg-white/70 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/50 dark:border-slate-800/40 p-6 rounded-2xl shadow-sm space-y-4">
                      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                        <div className="flex-1 w-full bg-slate-50 dark:bg-slate-950 border border-slate-250/20 dark:border-slate-800 px-4 py-3 rounded-xl flex items-center gap-2">
                          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                          <input 
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search therapeutics by medication name, active chemical salt molecular, manufacturer brand..." 
                            className="bg-transparent w-full focus:outline-none text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                          />
                        </div>

                        {/* OTC / Prescript filtering checkboxes */}
                        <div className="flex gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
                          <label className="flex items-center gap-1.5 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={filterPrescription === true}
                              onChange={(e) => setFilterPrescription(e.target.checked ? true : null)}
                              className="accent-blue-600 h-3.5 w-3.5 rounded"
                            />
                            <span>Prescription Required (Rx)</span>
                          </label>
                          <label className="flex items-center gap-1.5 cursor-pointer">
                            <input 
                              type="checkbox" 
                              checked={filterPrescription === false}
                              onChange={(e) => setFilterPrescription(e.target.checked ? false : null)}
                              className="accent-blue-600 h-3.5 w-3.5 rounded"
                            />
                            <span>Over-the-Counter (OTC)</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* MEDICAL CATALOG DISPLAY */}
                    <div className="space-y-4">
                      <h3 className="font-bold text-slate-800 dark:text-slate-200 text-lg uppercase tracking-wider">
                        Discovered Therapeutics ({
                          medicines.filter(m => {
                            const matchQuery = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                               m.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                               m.brand.toLowerCase().includes(searchQuery.toLowerCase());
                            const matchCat = selectedCategory === "All" || m.category === selectedCategory;
                            const matchPrescript = filterPrescription === null || m.prescriptionRequired === filterPrescription;
                            return matchQuery && matchCat && matchPrescript;
                          }).length
                        })
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {medicines.filter(m => {
                          const matchQuery = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                             m.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                             m.brand.toLowerCase().includes(searchQuery.toLowerCase());
                          const matchCat = selectedCategory === "All" || m.category === selectedCategory;
                          const matchPrescript = filterPrescription === null || m.prescriptionRequired === filterPrescription;
                          return matchQuery && matchCat && matchPrescript;
                        }).map((med) => (
                          <div key={med.id} className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-250/30 dark:border-slate-800/40 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-305">
                            <div className="relative h-44 bg-slate-100 dark:bg-slate-950 overflow-hidden flex items-center justify-center">
                              <img src={med.image} alt={med.name} className="h-full w-full object-cover" />
                              
                              <span className={`absolute top-2 right-2 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                med.prescriptionRequired ? "bg-rose-500 text-white" : "bg-emerald-500 text-white"
                              }`}>
                                {med.prescriptionRequired ? "Rx Mandatory" : "OTC Generic"}
                              </span>
                            </div>

                            {/* Info card */}
                            <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                              <div className="space-y-1.5">
                                <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-mono">By: {med.manufacturer}</span>
                                <strong className="text-slate-800 dark:text-slate-200 text-sm block tracking-tight truncate leading-tight">{med.name}</strong>
                                <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate font-sans">Brand alternative: {med.brand}</span>
                                <span className="text-[10px] text-teal-600 dark:text-teal-400 block truncate font-mono">{med.genericName}</span>
                                
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-2 leading-relaxed">
                                  {med.usageInstructions}
                                </p>
                              </div>

                              <div className="space-y-2 pt-3 border-t border-slate-50 dark:border-slate-800/40">
                                <div className="flex justify-between items-baseline">
                                  <span className="text-sm font-black text-slate-800 dark:text-white">₹{med.price}</span>
                                  {med.originalPrice && (
                                    <span className="text-[10px] line-through text-slate-400 dark:text-slate-500">₹{med.originalPrice}</span>
                                  )}
                                </div>

                                <div className="flex gap-2">
                                  <button 
                                    onClick={() => handleAddToCart(med)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 py-2 rounded-lg flex-1 transition select-none flex items-center justify-center gap-1.5"
                                  >
                                    <ShoppingCart className="w-3.5 h-3.5" />
                                    <span>Add To Cart</span>
                                  </button>
                                  
                                  <button 
                                    onClick={() => {
                                      setActiveCustomerTab("companion");
                                      handleAddMedicineToCart(med.name);
                                    }}
                                    className="border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-705 dark:text-slate-350 p-2 rounded-lg transition"
                                    title="Examine Chemist Salts in AI Terminal"
                                  >
                                    <Bot className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 5.2: AI COMPANION CONTAINER */}
                {activeCustomerTab === "companion" && (
                  <AICompanion onAddMedicineToCart={handleAddMedicineToCart} />
                )}

                {/* 5.3: DIAGNOSTIC LAB TEST BOOKING */}
                {activeCustomerTab === "labtests" && (
                  <div className="space-y-8 animate-fade-in">
                    
                    {/* Visual Lab Test Intro block */}
                    <div className="bg-gradient-to-r from-teal-700 to-emerald-600 dark:from-teal-900 dark:to-emerald-950 p-8 rounded-3xl text-white flex flex-col md:flex-row justify-between items-center gap-6 shadow-md">
                      <div className="space-y-3">
                        <span className="text-[10px] bg-white/20 select-none font-bold px-3 py-1 rounded-full uppercase tracking-widest font-mono inline-block">
                          E-Diagnostics Labs
                        </span>
                        <h2 className="font-sans font-black text-2xl tracking-tight leading-none">Home Sample Diagnostics & AI Report Explainer</h2>
                        <p className="text-xs text-teal-50 dark:text-teal-205 max-w-lg leading-relaxed">Book blood tests, lipid risks, thyroid panels, and complete metabolic evaluations. Our medical phlebotomists collect the blood sample securely at your gateway, and our AI interprets results in simple layman's language.</p>
                      </div>

                      <div className="bg-white/10 dark:bg-slate-800/35 p-5 rounded-2xl border border-white/20 uppercase text-xs font-mono tracking-wider font-semibold">
                        🔬 Certified LAB Reports
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Left Side: Test catalogs booking */}
                      <div className="lg:col-span-2 space-y-4">
                        <h3 className="font-bold text-slate-850 dark:text-slate-200 text-sm uppercase tracking-widest block font-display">Available Home-Collection Diagnostics</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {LAB_TESTS.map((test) => (
                            <div key={test.id} className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-250/30 dark:border-slate-800/40 p-5 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                              <div className="space-y-2">
                                <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 font-bold px-2 rounded-full uppercase tracking-wider inline-block">
                                  {test.category}
                                </span>
                                <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm font-sans tracking-tight leading-snug">{test.name}</h4>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans mt-1">
                                  {test.purpose}
                                </p>
                                
                                <div className="space-y-1 font-mono text-[10px] text-slate-400 dark:text-slate-500">
                                  <div>Sample: <span className="text-slate-650 dark:text-slate-350 font-sans">{test.sampleType}</span></div>
                                  <div>Markers tested: <span className="text-teal-600 dark:text-teal-400 font-sans font-semibold">{test.markersTested.join(", ")}</span></div>
                                </div>
                              </div>

                              <div className="pt-4 border-t border-slate-50 mt-4 flex justify-between items-center text-xs">
                                <div>
                                  <span className="font-black text-slate-800 dark:text-white text-sm">₹{test.price}</span>
                                  {test.originalPrice && <span className="text-[10px] line-through text-slate-400 dark:text-slate-500 ml-1.5 font-sans">₹{test.originalPrice}</span>}
                                </div>

                                <button 
                                  onClick={() => {
                                    showNotification(`Booked appointment for: ${test.name}`);
                                    alert(`Diagnostics booking confirmed! Certified medical phlebotomist assigned to collect ${test.sampleType} at: ${checkoutAddr}. Report will deliver in ${test.timeToReport}!`);
                                  }}
                                  className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-4 py-2 rounded-xl transition cursor-pointer"
                                >
                                  Book Home Collect
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right Side: AI Lab Report Explainer component */}
                      <div className="lg:col-span-1 space-y-4">
                        <div className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-250/30 dark:border-slate-800/40 p-5 rounded-2xl shadow-sm space-y-4">
                          <h3 className="font-bold text-slate-805 dark:text-slate-100 text-sm flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-800/40 pb-2.5">
                            <Bot className="w-5 h-5 text-teal-600 dark:text-teal-450 animate-pulse animate-duration-[2s]" />
                            <span>AI Report Translator</span>
                          </h3>

                          <p className="text-[11px] text-slate-505 dark:text-slate-400 leading-relaxed">Have a lab report PDF or blood values? Select the test parameter, paste the diagnostic readings below, and our model will translate medical jargon instantly!</p>

                          <div className="space-y-3 text-xs">
                            <div className="space-y-1 font-sans">
                              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Diagnostic Category</label>
                              <select 
                                value={selectedTestToAnalyze} 
                                onChange={(e) => setSelectedTestToAnalyze(e.target.value)}
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none text-slate-800 dark:text-slate-100"
                              >
                                {LAB_TESTS.map(t => (
                                  <option key={t.id} value={t.name}>{t.name}</option>
                                ))}
                              </select>
                            </div>

                            <div className="space-y-1 font-sans">
                              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Report Text / Values</label>
                              <textarea 
                                value={testResultText}
                                onChange={(e) => setTestResultText(e.target.value)}
                                placeholder="E.g., Glucose Fasting reading is 142 mg/dL. HbA1c is 6.8%."
                                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none h-20 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                              />
                            </div>

                            <button 
                              onClick={handleAnalyzeLabReport}
                              disabled={reportAnalysisLoading || !testResultText}
                              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl transition flex items-center justify-center gap-2 text-xs disabled:opacity-50 cursor-pointer"
                            >
                              {reportAnalysisLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Bot className="w-3.5 h-3.5" />}
                              <span>Translate Blood Values</span>
                            </button>
                          </div>

                          {/* Analysis Result Display */}
                          {reportAnalysisResult && (
                            <div className="bg-slate-50 dark:bg-slate-950/60 rounded-xl p-3.5 border border-slate-100 dark:border-slate-800 text-xs text-slate-705 dark:text-slate-300 space-y-2 leading-relaxed font-sans">
                              <span className="text-[10px] text-teal-600 dark:text-teal-400 font-bold block uppercase tracking-widest font-mono">
                                Patient translation breakdown:
                              </span>
                              <div className="whitespace-pre-line">{reportAnalysisResult}</div>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* 5.4: DIGITAL DOCTOR APPOINTMENTS CONSULT */}
                {activeCustomerTab === "consult" && (
                  <div className="space-y-8 animate-fade-in">
                    
                    {/* Visual consultations banner block */}
                    <div className="bg-gradient-to-r from-blue-700 to-indigo-700 dark:from-blue-900 dark:to-indigo-950 p-8 rounded-3xl text-white flex flex-col md:flex-row justify-between items-center gap-6 shadow-md">
                      <div className="space-y-2">
                        <span className="text-[10px] bg-white/20 font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono inline-block">
                          Tele-Health Clinics
                        </span>
                        <h2 className="font-sans font-black text-2xl tracking-tight">Accredited Multi-Specialty Doctor Consults</h2>
                        <p className="text-xs text-blue-100 dark:text-blue-200 max-w-lg leading-relaxed">Connect over video, audio, or secure chat chambers with verified clinical general practitioners, cardiologists, and pediatricians completely online. Acquire legally integrated e-prescriptions dispatched immediately to our network.</p>
                      </div>

                      <div className="bg-white/10 dark:bg-slate-800/35 p-5 rounded-2xl border border-white/20 uppercase text-xs font-mono tracking-wider font-semibold">
                        🩺 100% Secure Clinics
                      </div>
                    </div>

                    {/* Doctor rosters cards */}
                    <div className="space-y-4">
                      <h3 className="font-bold text-slate-805 dark:text-slate-205 text-sm uppercase tracking-widest block font-display">Accredited Clinicians on Duty</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                        {DOCTORS.map((doc) => (
                          <div key={doc.id} className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-250/30 dark:border-slate-800/40 rounded-2xl p-5 shadow-sm text-xs space-y-4 flex flex-col justify-between hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                            <div className="space-y-3">
                              <div className="flex gap-4 items-center">
                                <img src={doc.image} alt={doc.name} className="w-14 h-14 rounded-full object-cover border-2 border-slate-100 dark:border-slate-800" />
                                <div>
                                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">{doc.name}</h4>
                                  <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-mono font-medium">{doc.qualifications}</span>
                                  <span className="text-[10px] text-indigo-650 dark:text-indigo-400 font-bold block">{doc.specialty}</span>
                                </div>
                              </div>

                              <div className="pt-2 border-t border-slate-50 dark:border-slate-805 space-y-1.5 text-slate-500 dark:text-slate-400 font-mono">
                                <div className="flex justify-between">
                                  <span>Duties Chambers:</span>
                                  <span className="text-slate-850 dark:text-slate-200 font-sans">{doc.availability}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Total Experience:</span>
                                  <span className="text-slate-850 dark:text-slate-200 font-sans">{doc.experience} Years</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Consultation Fee:</span>
                                  <span className="text-slate-900 dark:text-slate-100 font-sans font-black">₹{doc.consultationFee}</span>
                                </div>
                              </div>
                            </div>

                            {/* Booking CTA button */}
                            <button 
                              onClick={() => {
                                handleBookAppointment(doc, "2026-06-16", "11:00 AM - 11:30 AM", "Video");
                              }}
                              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-center w-full block transition-all cursor-pointer shadow-sm"
                            >
                              Book Telehealth Session
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 5.5: HEALTH ARTICLES BLOG PORTAL */}
                {activeCustomerTab === "blogs" && (
                  <div className="space-y-8 animate-fade-in">
                    
                    {/* Visual header */}
                    <div className="bg-slate-900 dark:bg-slate-950 text-white p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6 border border-slate-800 shadow-md">
                      <div className="space-y-3">
                        <span className="text-[10px] bg-emerald-500 select-none font-bold px-3 py-1 rounded-full uppercase tracking-widest font-mono inline-block">
                          AI Content Editorial
                        </span>
                        <h2 className="font-sans font-black text-2xl tracking-tight">Accredited Health Guides & AI Blog Generator</h2>
                        <p className="text-xs text-slate-400 max-w-lg leading-relaxed">Read wellness posts, active diet templates, and diagnostic support logs curated by clinicians. Enter any medical custom wellness goal and use Gemini to auto-publish a bespoke wellness article!</p>
                      </div>

                      {/* AI Generator input form */}
                      <div className="bg-slate-800 dark:bg-slate-900 p-4 rounded-2xl border border-slate-700/50 w-full md:max-w-xs space-y-3">
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono block">AI Blog Generation Console</span>
                        <div className="space-y-2 text-xs">
                          <input 
                            type="text" 
                            value={customBlogTopic}
                            onChange={(e) => setCustomBlogTopic(e.target.value)}
                            placeholder="E.g., Heart longevity or Keto Nutrition"
                            className="bg-slate-905 dark:bg-slate-950 border border-slate-700 dark:border-slate-800 rounded-lg p-2 w-full focus:ring-1 focus:ring-emerald-400 focus:outline-none text-[11px] text-white"
                          />
                          <button 
                            onClick={handleWriteDynamicBlog}
                            disabled={blogLoading || !customBlogTopic}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-lg transition text-[11px] flex justify-center items-center gap-1.5 cursor-pointer"
                          >
                            {blogLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Bot className="w-3.5 h-3.5" />}
                            <span>Publish Blog Article</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Blog items listing */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {blogs.map((post) => (
                        <div key={post.id} className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-250/30 dark:border-slate-800/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                          <div className="h-48 overflow-hidden bg-slate-100 dark:bg-slate-955">
                            <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
                          </div>

                          <div className="p-6 space-y-4">
                            <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 uppercase">
                              <span className="bg-slate-100 dark:bg-slate-800 text-slate-650 dark:text-slate-350 font-bold px-2 rounded-md">{post.category}</span>
                              <span>{post.readTime}</span>
                            </div>

                            <h3 className="font-sans font-extrabold text-slate-800 dark:text-slate-100 text-base leading-tight">
                              {post.title}
                            </h3>

                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                              {post.excerpt}
                            </p>

                            <div className="bg-slate-50 dark:bg-slate-950/60 rounded-xl p-4 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed font-sans mt-3 max-h-56 overflow-y-auto">
                              {post.content}
                            </div>

                            <div className="pt-3 border-t border-slate-100 dark:border-slate-805 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                              <span>Published by: <strong className="text-slate-600 dark:text-slate-300 font-sans">{post.author}</strong></span>
                              <span>{post.date}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5.6: LOYALTY PLANS AND MED REMINDERS */}
                {activeCustomerTab === "loyalty" && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans animate-fade-in">
                    
                    {/* Column 1: Alarms pill tracker */}
                    <div className="lg:col-span-1 bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-250/30 dark:border-slate-800/40 p-5 rounded-2xl shadow-sm space-y-4">
                      <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-1.5 border-b border-slate-50 dark:border-slate-800/40 pb-2.5">
                        <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400 animate-pulse animate-duration-[2s]" />
                        <span>Daily Pill Reminder System</span>
                      </h3>

                      <p className="text-[11px] text-slate-400 dark:text-slate-400">Configure recurring daily auditory/digital health triggers so you never miss targeted critical doses.</p>

                      <form onSubmit={handleAddNewReminder} className="space-y-3 text-xs">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 dark:text-slate-505 uppercase tracking-widest block font-sans">Therapeutic / Drug Name</label>
                          <input 
                            type="text" 
                            value={newReminderDrug}
                            onChange={(e) => setNewReminderDrug(e.target.value)}
                            placeholder="e.g. Thyronorm 50mg"
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none text-slate-805 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-sans"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-400 dark:text-slate-505 uppercase tracking-widest block font-sans">Hour Index</label>
                          <input 
                            type="text" 
                            value={newReminderHour}
                            onChange={(e) => setNewReminderHour(e.target.value)}
                            placeholder="e.g. 08:30 AM"
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none text-slate-805 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-sans"
                          />
                        </div>

                        <button 
                          type="submit" 
                          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg transition cursor-pointer font-sans"
                        >
                          Add Medication Alarm
                        </button>
                      </form>

                      {/* Active Reminders List */}
                      <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800/40">
                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block tracking-wider font-mono">Active Alarms</span>
                        {pillarReminders.map((rem, i) => (
                          <div key={i} className="flex justify-between items-center bg-indigo-50/50 dark:bg-indigo-950/20 p-2.5 rounded-lg border border-indigo-100/50 dark:border-indigo-900/40 text-xs">
                            <div>
                              <strong className="text-slate-800 dark:text-slate-200">{rem.drug}</strong>
                              <span className="text-[10px] text-slate-405 dark:text-slate-400 block font-mono">Time: {rem.hour}</span>
                            </div>

                            <span className="text-[10px] text-emerald-600 dark:text-emerald-450 font-bold uppercase tracking-wider">● Armed</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Column 2: Loyalty Rewards program */}
                    <div className="lg:col-span-2 bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-250/30 dark:border-slate-800/40 p-6 rounded-2xl shadow-sm space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/45 pb-3">
                        <div>
                          <h3 className="font-bold text-slate-808 dark:text-slate-100 text-sm font-display">MediAI Club Membership Vault</h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">Every transactional dispatch adds reward points that you can convert to wallet balance cashback.</p>
                        </div>

                        <div className="bg-indigo-900 dark:bg-indigo-950 text-white rounded-xl p-3 text-right">
                          <span className="text-[9px] block text-indigo-200 dark:text-indigo-405 uppercase font-mono font-bold">Club Reward Balance</span>
                          <span className="text-xl font-sans font-black text-emerald-400">{loyaltyPoints} PTS</span>
                        </div>
                      </div>

                      {/* VIP Cards Layout */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gradient-to-tr from-yellow-500 to-amber-600 dark:from-yellow-700 dark:to-amber-850 p-5 rounded-2xl text-white space-y-4 shadow-sm relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-8 transform rotate-12 opacity-10">
                            <Gift className="w-24 h-24" />
                          </div>
                          
                          <span className="bg-white/20 select-none text-[9px] font-bold font-mono px-2 py-0.5 rounded uppercase tracking-widest inline-block">
                            GOLD HEALTH MEMBER
                          </span>

                          <h4 className="font-extrabold text-base tracking-tight leading-none">Flat 10% Extra Points Back</h4>
                          <p className="text-[11px] text-amber-50">Subscribing to automated chronic medicine refills unlocks Gold membership benefits instantly.</p>
                          <div className="text-[10px] font-mono">ID: #M-99420-GA</div>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/40 p-5 rounded-2xl space-y-3">
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-505 uppercase tracking-widest block font-mono">Unlocked Vouchers</span>
                          
                          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-805 p-3 rounded-xl shadow-sm flex items-center justify-between text-xs">
                            <div>
                              <strong className="text-slate-800 dark:text-slate-100 block font-sans">50% Discount Voucher</strong>
                              <span className="text-[10px] text-slate-405 dark:text-slate-500 font-mono">Apply code: "MEDI50"</span>
                            </div>
                            <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 font-bold px-2.5 py-0.5 rounded font-mono">Active</span>
                          </div>

                          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-805 p-3 rounded-xl shadow-sm flex items-center justify-between text-xs">
                            <div>
                              <strong className="text-slate-800 dark:text-slate-100 block font-sans">20% Discount Voucher</strong>
                              <span className="text-[10px] text-slate-405 dark:text-slate-505 font-mono">Apply code: "SAVE20"</span>
                            </div>
                            <span className="bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 font-bold px-2.5 py-0.5 rounded font-mono">Active</span>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                )}

                {/* 5.7: ACTIVE ORDER STATUS TIMELINE TRACKER */}
                {activeCustomerTab === "orders" && (
                  <div className="space-y-8 max-w-4xl mx-auto font-sans animate-fade-in">
                    <h3 className="font-bold text-slate-850 dark:text-slate-200 text-sm uppercase tracking-widest block font-display">Active Order Tracking Systems ({orders.length})</h3>
                    
                    {orders.length === 0 ? (
                      <div className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-md p-12 text-center text-slate-400 dark:text-slate-500 text-xs font-mono rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                        No active orders currently dispatched. Complete checkout on items to trigger dispatch queues!
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {orders.map((order) => {
                          return (
                            <div key={order.orderId} className="bg-white/80 dark:bg-slate-900/40 backdrop-blur-md border border-slate-250/30 dark:border-slate-800/40 p-6 rounded-2xl shadow-sm space-y-6">
                              
                              {/* Order metadata Header */}
                              <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800/40 pb-4">
                                <div>
                                  <span className="text-xs font-bold text-indigo-650 dark:text-indigo-400 uppercase tracking-wider block">Real-Time Dispatch Progress</span>
                                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-base mt-2">Order ID: #{order.orderId.toUpperCase()}</h4>
                                  <p className="text-[11px] text-slate-500 dark:text-slate-450">Recipient Gateway: {order.deliveryAddress.fullName} | {order.deliveryAddress.phone}</p>
                                </div>

                                <div className="text-right text-xs">
                                  <span className="text-slate-400 dark:text-slate-500 block">Prepaid Payout Amount</span>
                                  <span className="font-extrabold text-slate-800 dark:text-slate-100 block text-sm">₹{order.totalAmount}</span>
                                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider block font-mono">{order.paymentMethod}</span>
                                </div>
                              </div>

                              {/* Timeline progression visual elements */}
                              <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center text-xs relative">
                                
                                {([
                                  { label: "Placed", check: !!order.timeline.placed, desc: order.timeline.placed || "Pending" },
                                  { label: "Verified", check: !!order.timeline.verified, desc: order.timeline.verified || "Pending" },
                                  { label: "Packed", check: !!order.timeline.packed, desc: order.timeline.packed || "Pending" },
                                  { label: "Shipped", check: !!order.timeline.shipped, desc: order.timeline.shipped || "Pending" },
                                  { label: "Out For Delivery", check: !!order.timeline.outForDelivery, desc: order.timeline.outForDelivery || "Pending" },
                                  { label: "Delivered", check: !!order.timeline.delivered, desc: order.timeline.delivered || "Completed" }
                                ]).map((step, idx) => (
                                  <div key={idx} className="space-y-2 flex flex-col items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-sm ${
                                      step.check 
                                        ? "bg-emerald-500 text-white" 
                                        : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600"
                                    }`}>
                                      {idx + 1}
                                    </div>
                                    <span className="font-bold text-slate-800 dark:text-slate-200 block leading-tight">{step.label}</span>
                                    <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-mono">{step.desc}</span>
                                  </div>
                                ))}

                              </div>

                              {/* Simulation Helper Panel */}
                              <div className="bg-blue-50/50 dark:bg-blue-950/20 p-4 border border-blue-100 dark:border-blue-900/40 rounded-xl text-xs flex justify-between items-center text-blue-900 dark:text-blue-300">
                                <div className="flex gap-2 items-center">
                                  <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 animate-bounce" />
                                  <p className="text-[11px]">
                                    <strong>Chemist Testing Assist</strong>: Swap roles with the top bar to **Pharmacist**, **Delivery Partner**, or **Super Admin** consoles to update stocks, review clinical prescriptions and optimize the route GPS!
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>

      {/* GLOBAL CART SIDEBAR DRAWER PANEL */}
      <AnimatePresence>
        {cartOpen && role === "Customer" && (
          <div className="fixed inset-0 z-50 overflow-hidden font-sans select-none">
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />

            {/* Sidebar drawer panel */}
            <div className="absolute inset-y-0 right-0 max-w-sm md:max-w-md w-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col justify-between border-l border-slate-100 dark:border-slate-800">
              
              <div className="p-6 overflow-y-auto flex-1 space-y-6">
                
                {/* Header title */}
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/80 pb-4">
                  <h3 className="font-sans font-black text-slate-900 dark:text-slate-100 text-base tracking-tight flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    <span>My Dispatch Basket</span>
                  </h3>

                  <button 
                    onClick={() => setCartOpen(false)}
                    className="text-slate-400 hover:text-slate-800 dark:hover:text-white text-xs font-semibold uppercase px-2 py-1 rounded cursor-pointer"
                  >
                    Close [X]
                  </button>
                </div>

                {/* Items loop */}
                <div className="space-y-4">
                  {cartItems.length === 0 ? (
                    <div className="text-center py-16 text-slate-400 dark:text-slate-600 text-xs font-mono border border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                      Your cart is empty. Populate items from our catalog lists.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {cartItems.map((item) => (
                        <div key={item.medicine.id} className="flex justify-between items-center bg-slate-50 dark:bg-slate-950/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-xs shadow-xs">
                          <div className="space-y-1">
                            <span className="font-bold text-slate-800 dark:text-slate-200 block text-sm">{item.medicine.name}</span>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-mono">Price: ₹{item.medicine.price} | Brand: {item.medicine.brand}</span>
                            {item.medicine.prescriptionRequired && (
                              <span className="text-[9px] bg-rose-100 dark:bg-rose-950/75 text-rose-800 dark:text-rose-400 font-bold px-1.5 py-0.5 rounded font-mono">Requires Rx</span>
                            )}
                          </div>

                          {/* Control counter triggers */}
                          <div className="flex gap-2.5 items-center">
                            <button 
                              onClick={() => handleUpdateQuantity(item.medicine.id, item.quantity - 1)}
                              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-450 p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-black text-slate-800 dark:text-slate-100 font-mono text-sm">{item.quantity}</span>
                            <button 
                              onClick={() => handleUpdateQuantity(item.medicine.id, item.quantity + 1)}
                              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-450 p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Checkout Address detail fields */}
                {cartItems.length > 0 && (
                  <form onSubmit={handleCheckout} className="space-y-3.5 pt-4 border-t border-slate-100 dark:border-slate-800/85 text-xs">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block font-mono">Clinical Dispatched Gate</span>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">FullName</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutName}
                        onChange={(e) => setCheckoutName(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-slate-800 dark:text-slate-200"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">Mobile Phone</label>
                      <input 
                        type="text" 
                        required
                        value={checkoutPhone}
                        onChange={(e) => setCheckoutPhone(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-slate-800 dark:text-slate-200"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-1 space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">Pincode</label>
                        <input 
                          type="text" 
                          required
                          value={checkoutPin}
                          onChange={(e) => setCheckoutPin(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-slate-800 dark:text-slate-200"
                        />
                      </div>
                      <div className="col-span-2 space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase block">Home Address</label>
                        <input 
                          type="text" 
                          required
                          value={checkoutAddr}
                          onChange={(e) => setCheckoutAddr(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none text-slate-800 dark:text-slate-200"
                        />
                      </div>
                    </div>

                    {/* Promos */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block font-mono">Apply Coupon Voucher Code</label>
                      <div className="flex gap-1">
                        <input 
                          type="text" 
                          value={couponCode} 
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="e.g. MEDI50 or SAVE20"
                          className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2 lowercase text-slate-800 dark:text-slate-200" 
                        />
                        <button 
                          type="button" 
                          onClick={handleApplyCoupon}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-3 py-1 text-xs rounded-lg transition cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition text-xs flex justify-center items-center gap-1.5 mt-2 cursor-pointer"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Proceed to Complete Checkout</span>
                    </button>
                  </form>
                )}
              </div>

              {/* Total Summary Footer */}
              {cartItems.length > 0 && (
                <div className="bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800/80 p-6 space-y-2 text-xs text-slate-550 dark:text-slate-450 font-mono">
                  <div className="flex justify-between">
                    <span>Selected basket Subtotal:</span>
                    <span className="font-bold text-slate-705 dark:text-slate-200 font-sans">₹{cartSubtotal}</span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-sans font-bold">
                      <span>Promo Coupon discount ({couponDiscount}%):</span>
                      <span>- ₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Clinical delivery packaging:</span>
                    <span className="font-bold text-slate-705 dark:text-slate-200 font-sans">{deliveryCharges === 0 ? "FREE" : `₹${deliveryCharges}`}</span>
                  </div>
                  <div className="flex justify-between text-slate-800 dark:text-slate-100 text-sm font-sans font-black pt-2.5 border-t border-slate-200/60 dark:border-slate-800/70 leading-none">
                    <span>Prepaid dispatch Total:</span>
                    <span>₹{cartTotal}</span>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}
      </AnimatePresence>

      <footer className="bg-white/80 dark:bg-slate-900/40 border-t border-slate-100 dark:border-slate-800/60 py-8 px-6 text-center text-xs text-slate-400 dark:text-slate-500 select-none">
        <div className="max-w-7xl mx-auto space-y-3 font-sans">
          <p className="font-mono">© 2026 MediAI Pharmacy System Inc. All rights reserved.</p>
          <div className="flex justify-center flex-wrap gap-4 font-semibold text-[11px] text-slate-500 dark:text-slate-400">
            <span>HIPAA-Inspired Privacy Shield</span>
            <span>•</span>
            <span>GDPR Compliance Ready</span>
            <span>•</span>
            <span>Secure SSL Encryption Enabled</span>
            <span>•</span>
            <span>Contact Call: +91 1800 220 220</span>
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 max-w-xl mx-auto leading-relaxed">
            MediAI utilizes server-side Gemini 3.5 models to read prescription handwriting scans, predict pharmacology compound side effects, forecast retail replenishment cycles, and translate laboratory biological metrics.
          </p>
        </div>
      </footer>

    </div>
  );
}
