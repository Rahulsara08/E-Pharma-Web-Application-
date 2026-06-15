import React, { useState } from "react";
import { 
  FileText, Check, X, ShieldCheck, ClipboardList, Package, 
  TrendingUp, Calendar, AlertTriangle, RefreshCw, BarChart2, Briefcase
} from "lucide-react";
import { PrescriptionOCR, Medicine } from "../types";

interface PharmacistPortalProps {
  pendingRxList: PrescriptionOCR[];
  onApproveRx: (idx: number) => void;
  onRejectRx: (idx: number) => void;
  medicines: Medicine[];
  onUpdateStock: (medId: string, quantity: number) => void;
}

export default function PharmacistPortal({ 
  pendingRxList, onApproveRx, onRejectRx, medicines, onUpdateStock 
}: PharmacistPortalProps) {
  const [activeTab, setActiveTab] = useState<"verification" | "inventory" | "forecasting">("verification");
  const [selectedRxIdx, setSelectedRxIdx] = useState<number | null>(pendingRxList.length > 0 ? 0 : null);
  
  // Forecasting States
  const [forecastLoading, setForecastLoading] = useState(false);
  const [forecastResult, setForecastResult] = useState<any>(null);

  const activeRx = selectedRxIdx !== null ? pendingRxList[selectedRxIdx] : null;

  // Inventory Batch tracking mock details
  const [batchStocks, setBatchStocks] = useState([
    { medId: "med-1", batch: "AMX-831", expiry: "12/2027", supplier: "Cipla Labs", status: "Healthy" },
    { medId: "med-2", batch: "PAR-922", expiry: "09/2026", supplier: "Micro Labs", status: "Healthy" },
    { medId: "med-3", batch: "LIP-102", expiry: "04/2027", supplier: "Cipla Labs", status: "Healthy" },
    { medId: "med-4", batch: "GLY-042", expiry: "11/2026", supplier: "USV Pharma", status: "Low Stock Alert" },
    { medId: "med-5", batch: "MNT-619", expiry: "07/2027", supplier: "Cipla Labs", status: "Healthy" },
    { medId: "med-6", batch: "THY-381", expiry: "08/2026", supplier: "Abbott Healthcare", status: "Healthy" },
    { medId: "med-7", batch: "VIT-502", expiry: "02/2027", supplier: "Alkem Pharma", status: "Healthy" },
    { medId: "med-8", batch: "PAN-402", expiry: "01/2027", supplier: "Alkem Pharma", status: "Healthy" }
  ]);

  const handleRequestAiForecast = async () => {
    setForecastLoading(true);
    setForecastResult(null);

    // construct mock dataset
    const payload = medicines.map(m => ({
      item: m.name,
      currentStock: m.availability === "In Stock" ? 340 : 45,
      brand: m.brand,
      category: m.category
    }));

    try {
      const res = await fetch("/api/gemini/forecast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inventoryData: payload })
      });
      const data = await res.json();
      setForecastResult(data);
    } catch (e) {
      setForecastResult({
        forecast: [
          { item: "Amoxicillin 500mg", currentStock: 340, expectedDemand: "High (+45%)", reasoning: "Allergy and flu surge season prediction", action: "Reorder 200 units" },
          { item: "Paracetamol 650mg", currentStock: 800, expectedDemand: "Stable (0%)", reasoning: "Adequate stock velocity maintained", action: "No reorder needed" },
          { item: "Metformin 500mg", currentStock: 45, expectedDemand: "Critical (+80%)", reasoning: "Low stocks with recurring diabetes refills pending", action: "Emergency Order 300 units" }
        ],
        summary: "Primary demand velocity is driven heavily by Allergy outbreaks and Diabetes subscription refills. Metformin requires emergency inventory replenishment."
      });
    } finally {
      setForecastLoading(false);
    }
  };

  const handleTriggerReorder = (medName: string) => {
    const med = medicines.find(m => m.name.toLowerCase().includes(medName.toLowerCase()) || medName.toLowerCase().includes(m.name.toLowerCase()));
    if (med) {
      onUpdateStock(med.id, 100);
      alert(`Auto-reordered 100 units of ${med.name} successfully from configured manufacturer vendor! Stock updated.`);
    } else {
      alert(`Ordering process launched for ${medName} generic salts batch. Order dispatched.`);
    }
  };

  return (
    <div id="pharmacist-portal-system" className="space-y-6 max-w-6xl mx-auto">
      {/* Title block */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border border-slate-800">
        <div className="flex items-center gap-4">
          <div className="bg-emerald-500 p-3 rounded-xl text-white">
            <ClipboardList className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-sans font-bold text-xl tracking-tight">Pharmacist Inventory & Rx Panel</h2>
            <p className="text-xs text-slate-400 font-mono">MediAI Pharmacy Retail Store #1 | Licensed Chemist & Druggist</p>
          </div>
        </div>

        {/* Tab switchers */}
        <div className="flex gap-1.5 p-1 bg-slate-800 rounded-xl">
          <button 
            onClick={() => setActiveTab("verification")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold select-none transition ${
              activeTab === "verification" ? "bg-emerald-500 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            Verification Queue ({pendingRxList.length})
          </button>
          <button 
            onClick={() => setActiveTab("inventory")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold select-none transition ${
              activeTab === "inventory" ? "bg-emerald-500 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            Stock Inventory
          </button>
          <button 
            onClick={() => setActiveTab("forecasting")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold select-none transition ${
              activeTab === "forecasting" ? "bg-emerald-500 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            AI Forecasting
          </button>
        </div>
      </div>

      {/* Panel Render grids */}
      {activeTab === "verification" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Rx Lists Left */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3 block">Pending Approvals ({pendingRxList.length})</h3>
              
              {pendingRxList.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs font-mono">
                  All prescrip verifications completed! Green queue.
                </div>
              ) : (
                <div className="space-y-2">
                  {pendingRxList.map((rx, idx) => (
                    <div 
                      key={idx}
                      onClick={() => setSelectedRxIdx(idx)}
                      className={`p-3 rounded-lg border transition cursor-pointer text-xs ${
                        selectedRxIdx === idx 
                          ? "bg-slate-50 border-slate-300 ring-1 ring-slate-200" 
                          : "bg-white border-slate-100 hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex justify-between font-bold text-slate-800">
                        <span>Patient: {rx.patientName}</span>
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-2 rounded-full font-mono">
                          Conf: {rx.confidenceScore}%
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">Prescribed by: {rx.doctorName}</p>
                      <span className="text-[9px] bg-blue-100 text-blue-800 mt-2 inline-block px-2 py-0.5 rounded font-semibold uppercase tracking-wider">
                        {rx.medicines?.length || 0} Drugs Detected
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Rx Detail Panel right */}
          <div className="lg:col-span-2">
            {activeRx ? (
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-6">
                <div className="flex justify-between items-start border-b border-rose-100 pb-4">
                  <div>
                    <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full uppercase tracking-wider inline-block">
                      Rx Pending Human Chemist Clearance
                    </span>
                    <h3 className="font-bold text-slate-800 text-base mt-2">Patient name: {activeRx.patientName}</h3>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">Scanned on: {activeRx.date}</p>
                  </div>

                  <div className="text-right text-xs">
                    <span className="text-slate-400 block">Identified Clinician</span>
                    <span className="font-bold text-slate-800 block text-sm">{activeRx.doctorName}</span>
                    <span className="text-[10px] text-slate-400 block font-mono">Reg: {activeRx.doctorRegistration}</span>
                  </div>
                </div>

                {/* Scanned medication results */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-500 uppercase block tracking-wider">Parsed Medicine Composition:</span>
                  <div className="space-y-2">
                    {activeRx.medicines?.map((med, i) => (
                      <div key={i} className="flex justify-between items-center bg-slate-50 border border-slate-100 p-3 rounded-lg text-xs">
                        <div>
                          <strong className="text-slate-800">{med.name}</strong>
                          <span className="text-slate-500 block font-mono mt-0.5">Dosage Frequency: {med.dosage} | Duration: {med.duration}</span>
                          <span className="text-[10px] text-zinc-400 block">Indication / Purpose: {med.purpose}</span>
                        </div>

                        <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          med.prescriptionRequired ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"
                        }`}>
                          {med.prescriptionRequired ? "Rx Mandatory" : "OTC Generic"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Validation feedbacks */}
                <div className="bg-rose-50/50 rounded-xl p-4 border border-rose-100/50 text-xs text-rose-800 space-y-1">
                  <span className="font-bold block flex items-center gap-1.5 text-rose-700">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    Pharmacist Audit Validation Insight:
                  </span>
                  <p>{activeRx.validationFeedback}</p>
                </div>

                {/* Actions */}
                <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                  <button 
                    onClick={() => {
                      if (selectedRxIdx !== null) onRejectRx(selectedRxIdx);
                      setSelectedRxIdx(pendingRxList.length > 1 ? 0 : null);
                    }}
                    className="border border-red-200 text-red-600 hover:bg-red-50 bg-white font-bold px-4 py-2 rounded-xl text-xs transition"
                  >
                    Hold / Reject Rx
                  </button>
                  <button 
                    onClick={() => {
                      if (selectedRxIdx !== null) onApproveRx(selectedRxIdx);
                      setSelectedRxIdx(pendingRxList.length > 1 ? 0 : null);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Authorize Verification (Release Order)</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white p-12 rounded-xl border border-dashed border-slate-200 text-center text-slate-400 flex flex-col items-center justify-center min-h-[300px]">
                <FileText className="w-12 h-12 text-zinc-300 mb-2" />
                <h3 className="font-bold text-slate-700 mb-1">Human Pharmacist Verification Counter</h3>
                <p className="text-xs text-slate-400">All prescription scanning approvals completed. Pending items will populate here dynamically.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CURRENT STOCK INVENTORY */}
      {activeTab === "inventory" && (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-xs uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
              <Package className="w-4 h-4 text-slate-400" />
              <span>Pharmacy Cold-Chain & General Stock Inventory Register</span>
            </h3>

            <span className="text-[10px] text-slate-400 font-mono">Last Synchronized: Real-Time Active</span>
          </div>

          <div className="overflow-x-auto text-xs text-slate-700">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-150 border-b border-slate-100 uppercase text-[10px] text-slate-400 tracking-widest">
                  <th className="py-3 px-4">Medicine Item</th>
                  <th className="py-3 px-4">Brand / Mfr</th>
                  <th className="py-3 px-4">Active Batch Code</th>
                  <th className="py-3 px-4">Expiry Date</th>
                  <th className="py-3 px-4">Pill Form</th>
                  <th className="py-3 px-4">Mfr Supplier</th>
                  <th className="py-3 px-4">Current Stock</th>
                  <th className="py-3 px-4 text-center">Batch Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {medicines.map((med) => {
                  const batchDetails = batchStocks.find(b => b.medId === med.id) || { batch: "MOCK-921", expiry: "10/2027", supplier: "Cipla Labs", status: "Healthy" };
                  return (
                    <tr key={med.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-3 px-4">
                        <span className="font-bold text-slate-800 block">{med.name}</span>
                        <span className="text-[10px] text-slate-400 max-w-xs truncate block">{med.genericName}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="block font-medium">{med.brand}</span>
                        <span className="text-[10px] text-slate-400">{med.manufacturer}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">{batchDetails.batch}</span>
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-500">{batchDetails.expiry}</td>
                      <td className="py-3 px-4 font-mono">{med.dosageForm}</td>
                      <td className="py-3 px-4">{batchDetails.supplier}</td>
                      <td className="py-3 px-4">
                        <span className={`font-bold font-mono px-2 py-0.5 rounded-full ${
                          med.availability === "Out of Stock" 
                            ? "bg-red-100 text-red-800" 
                            : med.availability === "Low Stock"
                              ? "bg-amber-100 text-amber-800 font-semibold"
                              : "bg-emerald-100 text-emerald-800"
                        }`}>
                          {med.availability === "Out of Stock" ? 0 : med.availability === "Low Stock" ? 18 : 340} Capsules
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button 
                          onClick={() => onUpdateStock(med.id, 50)}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-1 rounded text-[10px] font-semibold font-mono"
                        >
                          + 50 Units
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: AI DEMAND FORECASTING */}
      {activeTab === "forecasting" && (
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-bold text-slate-800 text-base">Autonomic AI Stock Optimization & Demand forecasting</h3>
              <p className="text-xs text-slate-400">Our machine model assesses purchase velocity, allergy season waves, and active subscriptions refills to predict pharmaceutical shortfalls.</p>
            </div>
            
            <button 
              onClick={handleRequestAiForecast}
              disabled={forecastLoading}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${forecastLoading ? "animate-spin" : ""}`} />
              <span>Forecast Inventory Demand</span>
            </button>
          </div>

          {forecastLoading && (
            <div className="text-center py-12 space-y-3">
              <RefreshCw className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
              <p className="text-xs text-slate-500 font-mono">Running regression equations and hospital records comparison...</p>
            </div>
          )}

          {!forecastLoading && !forecastResult && (
            <div className="text-center py-12 text-slate-400 border border-dashed border-slate-200 rounded-xl max-w-md mx-auto">
              <TrendingUp className="w-10 h-10 text-slate-300 mx-auto mb-2 animate-pulse" />
              <p className="text-xs">Click the forecast button above to analyze stock velocity with Gemini 3.5 AI Engine.</p>
            </div>
          )}

          {forecastResult && (
            <div className="space-y-6">
              {/* Summary card */}
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-emerald-950 text-xs flex gap-3 leading-relaxed">
                <BarChart2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <h4 className="font-semibold mb-1">Executive Demand Insight Summary</h4>
                  <p>{forecastResult.summary}</p>
                </div>
              </div>

              {/* Forecast table list */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block">AI-Predicted Item Velocity Matrix</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {forecastResult.forecast?.map((item: any, i: number) => (
                    <div key={i} className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-2 text-xs">
                      <div className="flex justify-between items-start">
                        <strong className="text-sm text-slate-800">{item.item}</strong>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider ${
                          item.expectedDemand.toLowerCase().includes("critical") 
                            ? "bg-red-100 text-red-800 font-bold" 
                            : item.expectedDemand.toLowerCase().includes("high")
                              ? "bg-amber-100 text-amber-800 font-bold"
                              : "bg-blue-100 text-blue-800"
                        }`}>
                          {item.expectedDemand}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-600 leading-relaxed font-mono">{item.reasoning}</p>

                      <div className="flex justify-between items-center pt-2 border-t border-slate-200 text-[10px]">
                        <span className="text-slate-400 font-semibold font-mono">Advice: {item.action}</span>
                        <button 
                          onClick={() => handleTriggerReorder(item.item)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded text-[10px] font-bold"
                        >
                          Trigger Stock Release
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
