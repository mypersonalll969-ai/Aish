import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  Video, 
  Plus, 
  CheckCircle2, 
  ExternalLink, 
  UserCheck, 
  MessageSquare, 
  Zap, 
  ShieldCheck,
  Send,
  Trash2
} from 'lucide-react';
import { ServiceBooking, ServiceType } from '../../types';

interface ServicesManagerProps {
  services: ServiceBooking[];
  setServices: React.Dispatch<React.SetStateAction<ServiceBooking[]>>;
  onOpenCheckoutForService: (s: ServiceBooking) => void;
}

export const ServicesManager: React.FC<ServicesManagerProps> = ({
  services,
  setServices,
  onOpenCheckoutForService
}) => {
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [type, setType] = useState<ServiceType>('1:1 Call');
  const [durationMinutes, setDurationMinutes] = useState<number>(45);
  const [price, setPrice] = useState<number>(1499);
  const [description, setDescription] = useState('');
  const [platform, setPlatform] = useState<'Google Meet' | 'Zoom' | 'WhatsApp Call'>('Google Meet');

  const handleCreateService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newServ: ServiceBooking = {
      id: `s_${Date.now()}`,
      title,
      type,
      durationMinutes,
      price,
      description: description || "Interactive live session with creator.",
      platform,
      availableDays: ["Mon", "Wed", "Fri", "Sat"],
      totalBookings: 0,
      nextSlot: "Tomorrow, 5:00 PM IST"
    };

    setServices([newServ, ...services]);
    setShowAddModal(false);
    setTitle('');
    setDescription('');
  };

  const handleDeleteService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              High-Ticket Consulting
            </span>
            <span className="text-xs text-slate-400">1:1 Calls, Audits, Mentorship & Services</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1 font-syne">
            1:1 Calls & Booking Calendar ({services.length})
          </h1>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition"
        >
          <Plus className="w-4 h-4" /> Add 1:1 Service
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((s) => (
          <div
            key={s.id}
            className="p-6 rounded-3xl glass-panel border border-slate-800 hover:border-purple-500/40 transition space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {s.type}
                </span>
                <button
                  onClick={() => handleDeleteService(s.id)}
                  className="text-slate-500 hover:text-rose-400 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <h3 className="text-base font-bold text-white font-syne">
                {s.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {s.description}
              </p>

              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-purple-400" />
                  <span>{s.durationMinutes} Minutes</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Video className="w-4 h-4 text-indigo-400" />
                  <span>{s.platform}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span>{s.totalBookings} Call Booked</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-400">Booking Fee</p>
                <p className="text-xl font-bold text-white font-syne">₹{s.price}</p>
              </div>

              <button
                onClick={() => onOpenCheckoutForService(s)}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" /> Book Call Slot
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Service Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-3xl glass-panel border border-purple-500/30 p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white font-syne flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-400" /> Add 1:1 Booking Service
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleCreateService} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Service Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 1:1 Creator Strategy & Bio Audit Call"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Service Category</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as ServiceType)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                  >
                    <option value="1:1 Call">1:1 Call</option>
                    <option value="Coaching">Coaching / Mentorship</option>
                    <option value="Resume Review">Resume Review</option>
                    <option value="Portfolio Review">Portfolio Review</option>
                    <option value="Design Service">Design Service</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Fee (₹ INR)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Duration (Mins)</label>
                  <select
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                  >
                    <option value={15}>15 Minutes</option>
                    <option value={30}>30 Minutes</option>
                    <option value={45}>45 Minutes</option>
                    <option value={60}>60 Minutes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Video Platform</label>
                  <select
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value as any)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                  >
                    <option value="Google Meet">Google Meet</option>
                    <option value="Zoom">Zoom</option>
                    <option value="WhatsApp Call">WhatsApp Video</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain what the buyer will gain from this session..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                ></textarea>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-slate-400 text-xs font-bold hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30"
                >
                  Publish Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
