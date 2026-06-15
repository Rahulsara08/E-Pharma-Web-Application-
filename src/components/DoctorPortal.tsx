import React, { useState } from "react";
import { 
  Users, Video, Calendar, FileText, CheckCircle, Clock, 
  ChevronRight, Plus, Eye, Send, Trash2, HeartPulse, ShieldCheck
} from "lucide-react";
import { Appointment, Doctor } from "../types";
import { DOCTORS } from "../data";

interface DoctorPortalProps {
  appointments: Appointment[];
  onCompleteAppointment: (id: string, notes: string, meds: any[]) => void;
}

export default function DoctorPortal({ appointments, onCompleteAppointment }: DoctorPortalProps) {
  const [selectedDocId, setSelectedDocId] = useState<string>("doc-1");
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(appointments[0] || null);
  
  // E-Prescription Creator States
  const [notes, setNotes] = useState("");
  const [prescribedMeds, setPrescribedMeds] = useState<Array<{ name: string; dosage: string; duration: string }>>([
    { name: "Amoxicillin 500mg", dosage: "1 Cap TID (Three times a day) after meals", duration: "5 Days" }
  ]);
  const [newMedName, setNewMedName] = useState("");
  const [newMedDosage, setNewMedDosage] = useState("");
  const [newMedDuration, setNewMedDuration] = useState("");

  const currentDoctor = DOCTORS.find(d => d.id === selectedDocId) || DOCTORS[0];
  const activeAppointments = appointments.filter(app => app.doctor.id === selectedDocId);

  const handleAddMedToPrescription = () => {
    if (!newMedName.trim() || !newMedDosage.trim()) return;
    setPrescribedMeds(prev => [...prev, {
      name: newMedName,
      dosage: newMedDosage,
      duration: newMedDuration || "As needed (SOS)"
    }]);
    setNewMedName("");
    setNewMedDosage("");
    setNewMedDuration("");
  };

  const handleRemovePrescribedMed = (idx: number) => {
    setPrescribedMeds(prev => prev.filter((_, i) => i !== idx));
  };

  const handleIssueEPrescription = () => {
    if (!selectedAppointment) return;
    onCompleteAppointment(selectedAppointment.id, notes, prescribedMeds);
    
    // reset states
    setSelectedAppointment(null);
    setNotes("");
    setPrescribedMeds([
      { name: "Amoxicillin 500mg", dosage: "1 Cap TID (Three times a day) after meals", duration: "5 Days" }
    ]);
  };

  return (
    <div id="doctor-portal-system" className="space-y-6 max-w-6xl mx-auto">
      {/* Header Info */}
      <div className="bg-gradient-to-r from-blue-700 to-teal-600 p-6 rounded-2xl text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <img src={currentDoctor.image} alt={currentDoctor.name} className="w-16 h-16 rounded-full border-2 border-white object-cover" />
          <div>
            <h2 className="font-sans font-bold text-xl">{currentDoctor.name}</h2>
            <p className="text-xs text-blue-100 font-mono">{currentDoctor.qualifications} | {currentDoctor.specialty}</p>
            <p className="text-xs text-emerald-300 mt-1 flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
              Consultant Online Queue Active
            </p>
          </div>
        </div>

        {/* Doctor Switcher for Demo */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-blue-100">Consultant Practitioner Identity:</span>
          <select 
            value={selectedDocId} 
            onChange={(e) => {
              setSelectedDocId(e.target.value);
              const docArr = appointments.filter(a => a.doctor.id === e.target.value);
              setSelectedAppointment(docArr[0] || null);
            }}
            className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
          >
            {DOCTORS.map(d => (
              <option key={d.id} value={d.id} className="text-slate-800">{d.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid Layout of Appointments & Prescription Vault */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: Upcoming Patient list */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              <span>Diagnostic Consultation Queue ({activeAppointments.length})</span>
            </h3>

            {activeAppointments.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-400 font-mono">
                No active appointments scheduled.
              </div>
            ) : (
              <div className="space-y-2">
                {activeAppointments.map((app) => (
                  <div 
                    key={app.id}
                    onClick={() => setSelectedAppointment(app)}
                    className={`p-3 rounded-xl border transition-all duration-200 cursor-pointer text-xs ${
                      selectedAppointment?.id === app.id 
                        ? "bg-blue-50/70 border-blue-200 ring-1 ring-blue-100" 
                        : "bg-white border-slate-100 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-semibold text-slate-800 block text-sm">{app.patientName}</span>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold ${
                        app.status === "Scheduled" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    
                    <p className="text-[10px] text-slate-400 mt-1 font-mono">{app.patientPhone} | {app.patientEmail}</p>
                    
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-50 text-[10px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {app.timeSlot}
                      </span>
                      <span className="flex items-center gap-1 font-bold text-teal-600 uppercase">
                        <Video className="w-3 h-3" />
                        {app.mode} Mode
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Columns: Appointment Workspace & E-Prescription Terminal */}
        <div className="lg:col-span-2 space-y-4">
          {selectedAppointment ? (
            <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm space-y-6">
              
              {/* Patient header info */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded-full">Active Encounter</span>
                  <h3 className="font-bold text-slate-800 text-lg mt-1">{selectedAppointment.patientName}</h3>
                  <p className="text-xs text-slate-400 mt-0.5 font-mono">Date: {selectedAppointment.date} | Consultation Room #{selectedAppointment.id.slice(-4).toUpperCase()}</p>
                </div>

                <div className="bg-teal-50 text-teal-800 border border-teal-100 rounded-lg p-3 text-right">
                  <span className="text-[10px] block font-semibold text-teal-600">Encrypted Clinical Room</span>
                  <span className="text-xs font-bold font-mono">Telehealth Channel #831</span>
                </div>
              </div>

              {/* Patient bio history */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">Clinical History & Symptom Notes:</span>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                  User is reporting severe dry cough matching asthma bronchospasms over past 4 days. Sore throat index. Normal temperature. Has historical penicillin allergies.
                </p>
              </div>

              {/* Digital E-prescription Terminal */}
              <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100/50 space-y-4">
                <div className="flex items-center gap-2 border-b border-blue-100 pb-2.5">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <h4 className="font-bold text-slate-800 text-sm">Clinical E-Prescription Portal</h4>
                </div>

                {/* Form to append medication */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">Medication Name</label>
                    <input 
                      type="text" 
                      value={newMedName}
                      onChange={(e) => setNewMedName(e.target.value)}
                      placeholder="e.g. Paracetamol 650mg"
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase block">Frequency & Dosage</label>
                    <input 
                      type="text" 
                      value={newMedDosage}
                      onChange={(e) => setNewMedDosage(e.target.value)}
                      placeholder="e.g. 1 tab BD after lunch"
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex gap-2">
                    <div className="space-y-1 flex-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase block">Duration</label>
                      <input 
                        type="text" 
                        value={newMedDuration}
                        onChange={(e) => setNewMedDuration(e.target.value)}
                        placeholder="e.g. 5 Days"
                        className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      />
                    </div>
                    <button 
                      onClick={handleAddMedToPrescription}
                      className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg text-xs font-bold transition flex items-center justify-center p-3"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* List of currently added drugs */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Prescribed Therapeutics:</span>
                  {prescribedMeds.length === 0 ? (
                    <div className="text-center py-4 bg-white/50 rounded-lg border border-dashed border-slate-200 text-[10px] text-slate-400">
                      Empty RX. Add above items to populate.
                    </div>
                  ) : (
                    <div className="space-y-1 text-xs">
                      {prescribedMeds.map((med, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-slate-100 shadow-sm">
                          <div>
                            <span className="font-bold text-slate-800">{med.name}</span>
                            <span className="text-[10px] text-slate-500 block font-mono">Dosage: {med.dosage} | Duration: {med.duration}</span>
                          </div>
                          <button 
                            onClick={() => handleRemovePrescribedMed(idx)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Consultant advice text */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase block">Doctor Remarks & Lifestyle Advice</label>
                  <textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="E.g., Complete antibiotic course. Flush hydration. Gargle twice daily."
                    className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none h-16"
                  />
                </div>

                {/* Submit Trigger */}
                <div className="pt-2 flex justify-end gap-3">
                  <button 
                    onClick={() => setSelectedAppointment(null)}
                    className="border border-slate-200 text-slate-600 bg-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-slate-50 transition"
                  >
                    Pause Consultation
                  </button>
                  <button 
                    onClick={handleIssueEPrescription}
                    disabled={notes.trim() === ""}
                    className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-5 py-2 rounded-xl text-xs flex items-center gap-1.5 transition disabled:opacity-50"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Issue and Dispatch Rx</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-xl border border-dashed border-slate-200 text-center text-slate-400 flex flex-col items-center justify-center min-h-[300px]">
              <HeartPulse className="w-12 h-12 text-blue-200 mb-2 animate-bounce" />
              <h3 className="font-bold text-slate-700 mb-1">Clinic Consultation Chamber</h3>
              <p className="text-xs text-slate-400 max-w-sm">Select an active patient encounter from the upcoming appointment queue on the left to review reports and write custom legal Rx scripts.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
