import React, { useState } from "react";
import { 
  Map, Navigation, CheckCircle2, DollarSign, Bike, UploadCloud, 
  MapPin, Phone, MessageSquare, AlertCircle, RefreshCw, BarChart
} from "lucide-react";
import { OrderState } from "../types";

interface DeliveryPortalProps {
  orders: OrderState[];
  onSetOrderStatus: (orderId: string, status: OrderState["status"]) => void;
}

export default function DeliveryPortal({ orders, onSetOrderStatus }: DeliveryPortalProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.orderId || "");
  const [proofImage, setProofImage] = useState<string | null>(null);
  const [uploadingState, setUploadingState] = useState<"idle" | "done">("idle");
  const [gpsProgress, setGpsProgress] = useState(60); // route completion percentage slider

  const activeOrder = orders.find(o => o.orderId === selectedOrderId) || orders[0];

  // Mock Earnings database
  const earnings = {
    weeklyPayout: "₹4,280",
    tripsCompleted: 24,
    rating: "4.9 ★",
    incentivesMatched: "₹650",
    orderBreakdown: [
      { id: "TX-9902", date: "Today", fee: 180, bonus: 30, status: "Delivered" },
      { id: "TX-9871", date: "Yesterday", fee: 150, bonus: 20, status: "Delivered" },
      { id: "TX-9421", date: "June 13", fee: 220, bonus: 50, status: "Delivered" }
    ]
  };

  const handleCompleteDelivery = () => {
    if (!activeOrder) return;
    if (!proofImage) {
      alert("Please upload a picture or digital stamp as delivery proof to complete the payout transaction.");
      return;
    }
    onSetOrderStatus(activeOrder.orderId, "Delivered");
    alert(`Great work! Order #${activeOrder.orderId.slice(-6).toUpperCase()} is marked as Delivered. ₹180 Delivery payout added to your wallet!`);
    setProofImage(null);
    setUploadingState("idle");
  };

  const handleSimulateGPSMovement = () => {
    setGpsProgress(100);
    onSetOrderStatus(activeOrder.orderId, "OutForDelivery");
    alert("GPS path optimization updated: You are now at the client's gateway doorstep!");
  };

  return (
    <div id="delivery-partner-portal" className="space-y-6 max-w-6xl mx-auto">
      {/* Overview stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-800 text-white p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] uppercase font-mono text-indigo-200">Active Wallet Balance</span>
            <h4 className="text-2xl font-bold font-sans mt-0.5">{earnings.weeklyPayout}</h4>
            <span className="text-[10px] text-emerald-400 font-semibold">₹350 Earned Today</span>
          </div>
          <div className="bg-indigo-700/50 p-2 rounded-xl text-white">
            <DollarSign className="w-6 h-6 text-emerald-400" />
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] uppercase font-mono text-slate-400">Total Trips Completed</span>
            <h4 className="text-2xl font-bold text-slate-800 mt-0.5">{earnings.tripsCompleted}</h4>
            <span className="text-[10px] text-slate-500">Target Reached 100%</span>
          </div>
          <div className="bg-slate-50 p-2 rounded-xl text-indigo-600">
            <Bike className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] uppercase font-mono text-slate-400">Merchant Rating</span>
            <h4 className="text-2xl font-bold text-slate-800 mt-0.5">{earnings.rating}</h4>
            <span className="text-[10px] text-emerald-500 font-semibold">Super-Fast Dispatch Badge</span>
          </div>
          <div className="bg-slate-50 p-2 rounded-xl text-amber-500">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-5 rounded-2xl flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] uppercase font-mono text-slate-400">Pending Assignments</span>
            <h4 className="text-2xl font-bold text-slate-800 mt-0.5">
              {orders.filter(o => o.status !== "Delivered").length} Active
            </h4>
            <span className="text-[10px] text-zinc-400">Assigned directly to you</span>
          </div>
          <div className="bg-slate-50 p-2 rounded-xl text-slate-600 font-bold uppercase text-xs">
            GPS
          </div>
        </div>
      </div>

      {/* Main route optimization container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Assigned Tasks List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm space-y-3">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Navigation className="w-4 h-4 text-indigo-600 animate-spin" />
              <span>Assigned Deliveries ({orders.filter(o => o.status !== "Delivered").length})</span>
            </h3>

            {orders.filter(o => o.status !== "Delivered").length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs font-mono">
                No currently pending orders. All dispatched successfully!
              </div>
            ) : (
              <div className="space-y-2">
                {orders.filter(o => o.status !== "Delivered").map((item) => (
                  <div 
                    key={item.orderId}
                    onClick={() => setSelectedOrderId(item.orderId)}
                    className={`p-3 rounded-xl border cursor-pointer transition text-xs ${
                      selectedOrderId === item.orderId 
                        ? "bg-indigo-50 border-indigo-200 ring-1 ring-indigo-100" 
                        : "bg-white border-slate-100 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>Order #{item.orderId.slice(-6).toUpperCase()}</span>
                      <span className="text-[10px] text-indigo-700 font-mono">₹{item.totalAmount}</span>
                    </div>

                    <p className="text-[10px] text-slate-500 mt-1 truncate">{item.deliveryAddress.addressLine}</p>
                    <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-slate-50 font-mono text-[10px]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {item.deliveryAddress.city} Pincode: {item.deliveryAddress.pincode}
                      </span>
                      <span className="text-indigo-600 font-bold uppercase">{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Earnings History widget */}
          <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <BarChart className="w-4 h-4 text-slate-400" />
              <span>Earnings History Ledger</span>
            </h3>

            <div className="space-y-2 text-xs">
              {earnings.orderBreakdown.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <div>
                    <span className="font-bold text-slate-700 block">{item.id}</span>
                    <span className="text-[10px] text-slate-400">{item.date}</span>
                  </div>

                  <div className="text-right">
                    <span className="font-bold text-slate-800 block">₹{item.fee + item.bonus}</span>
                    <span className="text-[8px] bg-emerald-150 text-emerald-800 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Columns: Active Order Optimizations & Proof Portal */}
        <div className="lg:col-span-2">
          {activeOrder ? (
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-6">
              
              {/* Client header details */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] bg-indigo-100 text-indigo-700 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Client Dispatch Gateway
                  </span>
                  <h3 className="font-bold text-slate-800 text-base mt-2">Recipient: {activeOrder.deliveryAddress.fullName}</h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">Cell: {activeOrder.deliveryAddress.phone}</p>
                </div>

                <div className="flex gap-2">
                  <a href={`tel:${activeOrder.deliveryAddress.phone}`} className="bg-slate-150 hover:bg-slate-200 text-slate-700 p-2.5 rounded-xl transition flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </a>
                  <button onClick={() => alert("Simulation: Sending WhatsApp status ping to client")} className="bg-teal-50 hover:bg-teal-100 text-teal-800 p-2.5 rounded-xl transition flex items-center justify-center">
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Destination Address details */}
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs text-slate-600 leading-relaxed font-mono space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans block">Client Gate Address:</span>
                <p className="font-sans text-slate-800 font-semibold">{activeOrder.deliveryAddress.addressLine}</p>
                <p>{activeOrder.deliveryAddress.city}, {activeOrder.deliveryAddress.state} - {activeOrder.deliveryAddress.pincode}</p>
              </div>

              {/* Route GPS Optimization map simulation */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-slate-500 uppercase tracking-wider block">Neural Route Optimization Map</span>
                  
                  <span className="text-[11px] font-bold text-indigo-600 flex items-center font-mono gap-1">
                    <Map className="w-3.5 h-3.5" />
                    Distance remaining: {(1.2 * (100 - gpsProgress)/100).toFixed(1)} km
                  </span>
                </div>

                {/* Styled Visual SVG Map Grid */}
                <div className="relative h-44 bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center border border-slate-800">
                  {/* Map Grid Pattern background */}
                  <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  
                  {/* Vector Route Path lines */}
                  <svg className="absolute inset-0 w-full h-full p-4" xmlns="http://www.w3.org/2000/svg">
                    {/* Road Network backbones */}
                    <path d="M 50 100 Q 250 20 450 120 T 650 40" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                    <path d="M 120 40 L 400 150" fill="none" stroke="#223047" strokeWidth="3" />
                    
                    {/* Active Optimized Green Route */}
                    <path 
                      id="opt-route"
                      d="M 50 100 Q 250 20 450 120 T 650 40" 
                      fill="none" 
                      stroke="#4f46e5" 
                      strokeWidth="5" 
                      strokeDasharray="600" 
                      strokeDashoffset={(600 * (100 - gpsProgress)/100).toFixed(0)}
                      strokeLinecap="round" 
                      className="transition-all duration-1000"
                    />
                  </svg>

                  {/* Marker Pin 1: Pharmacy Dispatch */}
                  <div className="absolute left-[30px] bottom-[30px] text-center">
                    <span className="text-[9px] bg-slate-800 text-slate-300 font-bold px-1.5 py-0.5 rounded border border-slate-700 font-mono block">MED STORE</span>
                    <div className="w-3 h-3 rounded-full bg-slate-500 border-2 border-white mx-auto mt-1 animate-ping"></div>
                  </div>

                  {/* Marker Pin 2: Active delivery driver */}
                  <div 
                    className="absolute text-center transition-all duration-1000"
                    style={{
                      left: `${30 + (gpsProgress / 100 * 80)}%`,
                      top: `${60 - (gpsProgress / 100 * 30)}%`
                    }}
                  >
                    <div className="bg-indigo-600 text-white rounded-full p-1.5 shadow-lg border border-white inline-block animate-bounce">
                      <Bike className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Marker Pin 3: Client Destination */}
                  <div className="absolute right-[30px] top-[15px] text-center">
                    <span className="text-[9px] bg-teal-600 text-white font-bold px-1.5 py-0.5 rounded border border-emerald-500 font-mono block">RECIPIENT</span>
                    <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white mx-auto mt-1 anim-pulse"></div>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <input 
                    type="range" 
                    min="1" 
                    max="100" 
                    value={gpsProgress} 
                    onChange={(e) => setGpsProgress(parseInt(e.target.value))}
                    className="flex-1 accent-indigo-600 bg-slate-200 rounded-lg h-2" 
                  />
                  <button 
                    onClick={handleSimulateGPSMovement}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-4 py-1.5 rounded-lg font-bold transition whitespace-nowrap"
                  >
                    Set Doorstep Arrival
                  </button>
                </div>
              </div>

              {/* Delivery Proof Settlement Section */}
              <div className="bg-indigo-50/40 border border-indigo-100 rounded-2xl p-4 space-y-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">3. Digital Payout Proof Settlement</span>
                
                {proofImage ? (
                  <div className="flex justify-between items-center bg-white border border-slate-200 p-2.5 rounded-xl text-xs">
                    <div className="flex items-center gap-2">
                      <div className="bg-emerald-100 text-emerald-800 rounded p-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div>
                        <span className="font-bold text-slate-800 block">POD_SCAN_STAMP.JPG</span>
                        <span className="text-[10px] text-slate-400 font-mono">Proof uploaded successfully</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setProofImage(null)}
                      className="text-red-500 hover:text-red-700 px-2 py-1 hover:bg-red-50 rounded"
                    >
                      Delete
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2.5 items-center">
                    <button 
                      onClick={() => {
                        setUploadingState("done");
                        setProofImage("https://images.unsplash.com/photo-1540340144-55de899a47b6?w=200");
                      }}
                      className="bg-white border border-slate-200 text-slate-700 hover:border-indigo-500 flex-1 py-4 rounded-xl text-center text-xs flex flex-col items-center justify-center transition border-dashed cursor-pointer"
                    >
                      <UploadCloud className="w-5 h-5 text-indigo-500 mb-1" />
                      <span>Upload Delivery Photo / Sign-Off</span>
                    </button>

                    <button 
                      onClick={() => {
                        setUploadingState("done");
                        setProofImage("https://images.unsplash.com/photo-1540340144-55de899a47b6?w=200");
                      }}
                      className="border border-indigo-200 hover:bg-slate-50 text-indigo-700 hover:text-indigo-800 text-xs font-semibold px-4 py-8 rounded-xl block font-mono whitespace-nowrap select-none"
                    >
                      ⚡ Preset Snap
                    </button>
                  </div>
                )}

                {/* Settle button */}
                <div className="pt-2 flex justify-end">
                  <button 
                    onClick={handleCompleteDelivery}
                    disabled={activeOrder.status === "Delivered"}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2 rounded-xl text-xs flex items-center gap-1.5 transition disabled:opacity-50"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Settle and Complete Delivery</span>
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white p-12 rounded-xl border border-dashed border-slate-200 text-center text-slate-400 flex flex-col items-center justify-center min-h-[300px]">
              <MapPin className="w-12 h-12 text-slate-300 mb-2 animate-bounce" />
              <h3 className="font-bold text-slate-700 mb-1">Assigned Route Navigator</h3>
              <p className="text-xs text-slate-400 max-w-sm">Select an active assigned parcel assignment on the left to review maps, phone contact details, and upload digital proof of delivery.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
