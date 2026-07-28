import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Instagram, 
  Youtube, 
  Zap, 
  IndianRupee,
  ShieldCheck
} from 'lucide-react';
import { CreatorProfile } from '../../types';

interface CreatorOnboardingModalProps {
  profile: CreatorProfile;
  setProfile: React.Dispatch<React.SetStateAction<CreatorProfile>>;
  onClose: () => void;
}

export const CreatorOnboardingModal: React.FC<CreatorOnboardingModalProps> = ({
  profile,
  setProfile,
  onClose
}) => {
  const [step, setStep] = useState(1);

  const categories = [
    'Instagram Creator',
    'YouTuber',
    'AI Creator',
    'Course Creator',
    'Designer',
    'Coach & Mentor'
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-3xl glass-panel border border-purple-500/30 p-6 space-y-6 shadow-2xl animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold text-xs">
              CK
            </div>
            <h3 className="text-base font-bold text-white font-syne">Creator Store Onboarding</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="flex items-center justify-between text-xs text-slate-400 font-semibold px-2">
          <span className={step >= 1 ? 'text-purple-400 font-bold' : ''}>1. Category</span>
          <span className={step >= 2 ? 'text-purple-400 font-bold' : ''}>2. Profile</span>
          <span className={step >= 3 ? 'text-purple-400 font-bold' : ''}>3. UPI & GST</span>
          <span className={step >= 4 ? 'text-purple-400 font-bold' : ''}>4. Launch</span>
        </div>

        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
          <div
            style={{ width: `${(step / 4) * 100}%` }}
            className="bg-purple-600 h-full rounded-full transition-all duration-300"
          ></div>
        </div>

        {/* Step 1: Category */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white font-syne">Select Your Creator Niche</h2>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setProfile({ ...profile, category: cat as any })}
                  className={`p-3.5 rounded-2xl text-xs font-bold border text-left transition ${
                    profile.category === cat ? 'bg-purple-600 text-white border-purple-500 shadow-lg' : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <span>Next: Profile Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Handle & Bio */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white font-syne">Set Your Creator Handle & Bio</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Creator Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Store URL Handle</label>
                <input
                  type="text"
                  value={profile.handle}
                  onChange={(e) => setProfile({ ...profile, handle: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono"
                />
              </div>
            </div>
            <button
              onClick={() => setStep(3)}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <span>Next: Setup Payments</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 3: UPI VPA */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white font-syne">Connect UPI & GST Tax Details</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">UPI ID (VPA) for Instant Payouts</label>
                <input
                  type="text"
                  value={profile.upiId}
                  onChange={(e) => setProfile({ ...profile, upiId: e.target.value })}
                  placeholder="e.g. name@okicici"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">GSTIN Number (Optional)</label>
                <input
                  type="text"
                  value={profile.gstin || ''}
                  onChange={(e) => setProfile({ ...profile, gstin: e.target.value })}
                  placeholder="27AABCU9603R1ZN"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono uppercase"
                />
              </div>
            </div>
            <button
              onClick={() => setStep(4)}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition flex items-center justify-center gap-2"
            >
              <span>Next: Launch Store</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 4: Ready */}
        {step === 4 && (
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-purple-600/20 text-purple-400 rounded-full flex items-center justify-center mx-auto border border-purple-500/40">
              <Zap className="w-8 h-8 fill-current" />
            </div>
            <h2 className="text-2xl font-bold text-white font-syne">Your Bio Store is Ready! 🚀</h2>
            <p className="text-xs text-slate-300">
              Your link <span className="text-purple-300 font-mono">creatorkart.in/{profile.handle}</span> is live. Copy and add to your Instagram & YouTube bio!
            </p>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-xl transition"
            >
              Enter Creator Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
