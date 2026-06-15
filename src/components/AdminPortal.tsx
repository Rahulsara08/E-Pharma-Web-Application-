import React, { useState } from "react";
import { 
  Building, ShieldCheck, ClipboardCheck, Trash2, Edit3, Plus, Search, UserCheck
} from "lucide-react";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, BarChart, Bar, Legend, PieChart, Pie, Cell 
} from "recharts";
import { Medicine, Doctor } from "../types";
import { MEDICINES, DOCTORS } from "../data";

interface AdminPortalProps {
  medicines: Medicine[];
  doctors: Doctor[];
  ordersCount: number;
  revenue: number;
}

export default function AdminPortal({ medicines, doctors, ordersCount, revenue }: AdminPortalProps) {
  const [activeTab, setActiveTab] = useState<"analytics" | "products" | "doctors" | "logs">("analytics");
  const [searchQuery, setSearchQuery] = useState("");

  // Recharts Chart Mock Data
  const revenueChartData = [
    { name: "Jan", revenue: 45000, orders: 120 },
    { name: "Feb", revenue: 52000, orders: 150 },
    { name: "Mar", revenue: 49000, orders: 140 },
    { name: "Apr", revenue: 63000, orders: 210 },
    { name: "May", revenue: 78000, orders: 280 },
    { name: "Jun", revenue: revenue || 85000, orders: ordersCount || 310 }
  ];

  const popularMedsData = [
    { name: "Paracetamol 650", sales: 420, fill: "#10b981" },
    { name: "Amoxicillin 500", sales: 280, fill: "#3b82f6" },
    { name: "Lipvas 10", sales: 190, fill: "#6366f1" },
    { name: "Glycomet 500", sales: 160, fill: "#f59e0b" },
    { name: "Montair LC", sales: 120, fill: "#f43f5e" }
  ];

  const userLogs = [
    { user: "Pharmacist Alok", event: "Approved Prescription #RX-8392", time: "10 mins ago", type: "Security" },
    { user: "Doctor green", event: "Issued E-Prescription for Baby Timmy", time: "30 mins ago", type: "Clinical" },
    { user: "Delivery Partner Rahul", event: "Settled Order #ORD-4921", time: "1 hour ago", type: "E-Commerce" },
    { user: "Super Admin", event: "Integrated active database backup nodes", time: "3 hours ago", type: "Security" }
  ];

  return (
    <div id="admin-analytics-portal" className="space-y-6 max-w-6xl mx-auto font-sans">
      
      {/* Executive stats rows */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase">Gross Revenue Flow</span>
            <h4 className="text-xl font-bold text-slate-800 tracking-tight mt-1">₹{revenue.toLocaleString()}</h4>
            <span className="text-[10px] text-emerald-500 font-semibold">↑ 18.4% This Month</span>
          </div>
          <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
            <Building className="w-5 h-5 text-blue-600" />
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase">Total Orders Dispatched</span>
            <h4 className="text-xl font-bold text-slate-800 tracking-tight mt-1">{ordersCount}</h4>
            <span className="text-[10px] text-emerald-500 font-semibold">↑ 34.1% YoY</span>
          </div>
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase">Registered Clinicians</span>
            <h4 className="text-xl font-bold text-slate-800 tracking-tight mt-1">{doctors.length} Doctors</h4>
            <span className="text-[10px] text-teal-500 font-semibold">Active Consulting Rooms</span>
          </div>
          <div className="bg-purple-50 text-purple-600 p-3 rounded-xl">
            <UserCheck className="w-5 h-5 text-purple-600" />
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase">Clinical Server Node</span>
            <h4 className="text-xl font-bold text-slate-800 tracking-tight mt-1">99.98% Up</h4>
            <span className="text-[10px] text-emerald-500 font-semibold">HIPAA Compliant</span>
          </div>
          <div className="bg-rose-50 text-rose-600 p-3 rounded-xl">
            <ClipboardCheck className="w-5 h-5 text-rose-600" />
          </div>
        </div>

      </div>

      {/* Navigation options for Admin */}
      <div className="flex border-b border-slate-200 text-xs font-semibold">
        <button 
          onClick={() => setActiveTab("analytics")}
          className={`py-3 px-4 border-b-2 transition ${
            activeTab === "analytics" ? "border-b-blue-600 text-blue-600 font-bold" : "border-b-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Company Intelligence & Metrics
        </button>
        <button 
          onClick={() => setActiveTab("products")}
          className={`py-3 px-4 border-b-2 transition ${
            activeTab === "products" ? "border-b-blue-600 text-blue-600 font-bold" : "border-b-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Catalogs Management ({medicines.length})
        </button>
        <button 
          onClick={() => setActiveTab("doctors")}
          className={`py-3 px-4 border-b-2 transition ${
            activeTab === "doctors" ? "border-b-blue-600 text-blue-600 font-bold" : "border-b-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Consultants Roster ({doctors.length})
        </button>
        <button 
          onClick={() => setActiveTab("logs")}
          className={`py-3 px-4 border-b-2 transition ${
            activeTab === "logs" ? "border-b-blue-600 text-blue-600 font-bold" : "border-b-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Security Audit Logs
        </button>
      </div>

      {/* Grid rendering modules */}
      {activeTab === "analytics" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart Left */}
          <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Monthly Revenue & Order Streams</h3>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <Tooltip formatter={(value) => [`₹${value}`, "Revenue"]} />
                  <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Popular Medicines Right */}
          <div className="lg:col-span-1 bg-white p-5 rounded-xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Best-Selling Therapeutics</h3>
            
            <div className="h-64 flex flex-col justify-between">
              <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={popularMedsData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={9} tickLine={false} />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-1 mt-4 text-[10px] text-slate-500 font-mono">
                <div className="flex justify-between">
                  <span>Paracetamol 650 (Dolo):</span>
                  <span className="font-bold text-slate-700">420 Units</span>
                </div>
                <div className="flex justify-between">
                  <span>Amoxicillin 500 (Novamox):</span>
                  <span className="font-bold text-slate-700">280 Units</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Catalog lists view */}
      {activeTab === "products" && (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden text-xs">
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
            <span className="font-bold text-slate-600 block text-[11px] uppercase tracking-wider">Enterprise Catalog Ledger</span>
            <div className="flex bg-white border border-slate-200 px-2.5 py-1 rounded-lg items-center gap-1">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search catalog drugs..." 
                className="focus:outline-none text-[11px]"
              />
            </div>
          </div>

          <div className="overflow-x-auto text-slate-600">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-100/50 uppercase text-[9px] text-slate-400 tracking-widest border-b border-slate-100">
                  <th className="py-2.5 px-4">Item Details</th>
                  <th className="py-2.5 px-4">Dosage Form</th>
                  <th className="py-2.5 px-4">Manufacturer</th>
                  <th className="py-2.5 px-4">Price</th>
                  <th className="py-2.5 px-4">Required Authorization</th>
                  <th className="py-2.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {medicines.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase())).map((med) => (
                  <tr key={med.id} className="hover:bg-slate-50/50 transition">
                    <td className="py-2.5 px-4">
                      <strong className="text-slate-800">{med.name}</strong>
                      <span className="text-[10px] text-slate-400 block">{med.brand}</span>
                    </td>
                    <td className="py-2.5 px-4">{med.dosageForm}</td>
                    <td className="py-2.5 px-4">{med.manufacturer}</td>
                    <td className="py-2.5 px-4 font-bold font-mono">₹{med.price}</td>
                    <td className="py-2.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        med.prescriptionRequired ? "bg-rose-50 text-rose-800" : "bg-emerald-50 text-emerald-800"
                      }`}>
                        {med.prescriptionRequired ? "PRESCRIPTION ONLY (Rx)" : "OTC OK"}
                      </span>
                    </td>
                    <td className="py-2.5 px-4">
                      <span className="text-emerald-600 font-bold">● Active</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Consultants Management */}
      {activeTab === "doctors" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <div key={doc.id} className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 space-y-4 text-xs">
              <div className="flex gap-4 items-center">
                <img src={doc.image} alt={doc.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{doc.name}</h4>
                  <span className="text-[10px] text-slate-400 font-mono italic block">{doc.qualifications}</span>
                  <span className="text-[10px] text-blue-600 font-bold block">{doc.specialty}</span>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-50 font-mono text-slate-500">
                <div className="flex justify-between">
                  <span>Duty Chambers:</span>
                  <span className="text-slate-700">{doc.availability}</span>
                </div>
                <div className="flex justify-between">
                  <span>Professional rating:</span>
                  <span className="text-slate-700 font-bold text-amber-500">{doc.rating} ★</span>
                </div>
                <div className="flex justify-between">
                  <span>Consultant Fee:</span>
                  <span className="text-slate-800 font-bold">₹{doc.consultationFee}</span>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2 text-[10px]">
                <button 
                  onClick={() => alert(`Active session scheduling configured for ${doc.name}`)}
                  className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-200 transition font-semibold"
                >
                  Adjust Chamber
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Logs and security monitoring */}
      {activeTab === "logs" && (
        <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-slate-50 pb-3">
            <h3 className="font-bold text-slate-800 text-sm">Continuous Security Audit & HIPAA Access Logs</h3>
            <span className="bg-emerald-100 text-emerald-800 font-bold text-[9px] px-2.5 py-0.5 rounded-full font-mono uppercase tracking-wider block">
              GDPR Shield Verified
            </span>
          </div>

          <div className="space-y-2 text-xs">
            {userLogs.map((log, i) => (
              <div key={i} className="flex justify-between items-center bg-slate-50 border border-slate-100 p-3 rounded-xl">
                <div className="flex gap-3 items-center">
                  <div className={`w-2 h-2 rounded-full ${
                    log.type === "Security" ? "bg-rose-500" : log.type === "Clinical" ? "bg-purple-500" : "bg-blue-500"
                  }`} />
                  <div>
                    <span className="font-mono text-[10px] text-slate-400 block">{log.time} | Scope: {log.type}</span>
                    <p className="text-slate-700">{log.event}</p>
                  </div>
                </div>

                <span className="font-bold text-slate-500 font-mono text-[11px]">{log.user}</span>
              </div>
            ))}
          </div>

          <div className="text-[10px] text-slate-400 leading-relaxed pt-2">
            *All database records are protected under AES-256 state encryption blocks. Client transaction routes proxy requests via localized SSL wrappers.
          </div>
        </div>
      )}

    </div>
  );
}
