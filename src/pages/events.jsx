// src/pages/EventsPage.jsx
import React, { useState, useEffect } from "react";
import { Search, Plus, Calendar, MapPin, Tag, Filter, ChevronDown, X, Users, Type, AlignLeft } from "lucide-react";

/* -------------------------------------------------------------------------- */
/* ADD EVENT MODAL (Wide & Compact Two-Column Layout)                         */
/* -------------------------------------------------------------------------- */
const AddEventModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    type: "",
    location: "",
    invitedMembers: []
  });

  // Mock family members for the checklist
  const familyMembers = [
    { id: 1, name: "Nina" },
    { id: 2, name: "Candice" },
    { id: 3, name: "Kat" },
    { id: 4, name: "Ian" },
    { id: 5, name: "Paul" },
    { id: 6, name: "Ryan" },
    { id: 7, name: "Kristin" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ ...formData, id: Date.now() });
    onClose();
  };

  const toggleMember = (id) => {
    setFormData(prev => ({
      ...prev,
      invitedMembers: prev.invitedMembers.includes(id)
        ? prev.invitedMembers.filter(m => m !== id)
        : [...prev.invitedMembers, id]
    }));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      {/* Width set to max-w-3xl for a wider, landscape feel */}
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="px-8 pt-6 pb-4 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-800">Event Details</h2>
            <p className="text-xs text-slate-500 mt-1">Create a new family event and invite family members.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body - Two Column Grid to save vertical space */}
        <form onSubmit={handleSubmit} className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
            
            {/* Left Column: Basic Info */}
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Event Title *</label>
                <input 
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[var(--heritage-sage)] focus:border-[var(--heritage-forest)] outline-none transition-all text-sm"
                  placeholder="e.g. Family Reunion 2024"
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Event Date</label>
                  <input 
                    type="date"
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[var(--heritage-sage)] outline-none text-sm"
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Event Type</label>
                  <select 
                    required
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[var(--heritage-sage)] outline-none appearance-none text-sm"
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option value="">Select type...</option>
                    <option value="reunion">Reunion</option>
                    <option value="wedding">Wedding</option>
                    <option value="birthday">Birthday</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Location</label>
                <input 
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[var(--heritage-sage)] outline-none text-sm"
                  placeholder="Location"
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>
            </div>

            {/* Right Column: Description & Members */}
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Description</label>
                <textarea 
                  rows="3"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-[var(--heritage-sage)] focus:border-[var(--heritage-forest)] outline-none resize-none transition-all text-sm"
                  placeholder="Tell us about the event..."
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Invite Members</label>
                <div className="border border-slate-200 rounded-lg h-[104px] overflow-y-auto bg-slate-50 p-2 space-y-1 custom-scrollbar">
                  {familyMembers.map((member) => (
                    <label key={member.id} className="flex items-center gap-3 p-1.5 hover:bg-white rounded cursor-pointer transition-colors">
                      <input 
                        type="checkbox"
                        className="w-4 h-4 rounded border-slate-300 accent-[var(--heritage-forest)]"
                        checked={formData.invitedMembers.includes(member.id)}
                        onChange={() => toggleMember(member.id)}
                      />
                      <span className="text-xs text-slate-600">{member.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-6 mt-4 border-t border-slate-100">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-2.5 border border-slate-200 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-colors text-sm"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 px-6 py-2.5 bg-[var(--heritage-forest)] hover:bg-[var(--heritage-sage)] text-[var(--heritage-gold)] rounded-xl font-bold shadow-lg transition-all active:scale-95 text-sm"
            >
              Create Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* EVENTS PAGE                                                                */
/* -------------------------------------------------------------------------- */
export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All Types");

   

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "All Types" || event.type === typeFilter.toLowerCase();
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-[#f8f9f7] p-8">
      {/* Scrollbar style for the invite list */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>

      {/* Header Section */}
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <Calendar size={42} style={{ color: 'var(--heritage-forest)' }} />
          <span style={{ color: 'var(--heritage-forest)' }}>Family Events</span>
        </h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all hover:scale-105 bg-[var(--heritage-forest)] text-[var(--heritage-cream)] hover:bg-[var(--heritage-gold)]"
        >
          <Plus size={20} />
          New Event
        </button>
      </div>

      {/* Filter Bar Section */}
      <div className="max-w-7xl mx-auto bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap gap-6 mb-10">
        <div className="flex-1 min-w-[300px]">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Search</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search events..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all focus:ring-2 focus:ring-[var(--heritage-sage)] focus:border-[var(--heritage-forest)] font-medium" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="w-64">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Event Type</label>
          <div className="relative">
            <select 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none appearance-none font-medium transition-all focus:ring-2 focus:ring-[var(--heritage-sage)] focus:border-[var(--heritage-forest)]"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option>All Types</option>
              <option>Reunion</option>
              <option>Wedding</option>
              <option>Birthday</option>
              <option>Funeral</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>
        </div>

        <div className="w-64">
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Date Filter</label>
          <div className="relative">
            <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none appearance-none font-medium text-slate-500 focus:ring-2 focus:ring-[var(--heritage-sage)] focus:border-[var(--heritage-forest)]">
              <option>All Dates</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
          </div>
        </div>
      </div>

      {/* Events List Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEvents.map((event) => (
          <div key={event.id} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold text-slate-800 leading-tight group-hover:text-[var(--heritage-forest)] transition-colors">
                {event.title}
              </h2>
              <span className="bg-[var(--heritage-sage)] text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full shadow-sm">
                {event.type}
              </span>
            </div>
            
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              {event.description}
            </p>

            <div className="space-y-3 border-t pt-6">
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                <Calendar size={16} className="text-[var(--heritage-forest)]" />
                {event.date}
              </div>
              <div className="flex items-center gap-3 text-slate-500 text-sm">
                <MapPin size={16} className="text-[var(--heritage-forest)]" />
                {event.location}
              </div>
            </div>
          </div>
        ))}
        {filteredEvents.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
             <p className="text-slate-400 font-medium">No events matches your search.</p>
          </div>
        )}
      </div>

      {/* Modal Trigger */}
      {isModalOpen && (
        <AddEventModal 
          onClose={() => setIsModalOpen(false)} 
          onAdd={(newEvent) => setEvents([...events, newEvent])} 
        />
      )}
    </div>
  );
}