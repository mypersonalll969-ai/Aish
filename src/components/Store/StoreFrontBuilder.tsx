import React, { useState } from 'react';
import { 
  Store, 
  Palette, 
  Globe, 
  CheckCircle2, 
  Instagram, 
  Youtube, 
  Linkedin, 
  Send as TelegramIcon, 
  MessageCircle, 
  ExternalLink, 
  Sparkles, 
  Plus, 
  Trash2, 
  ArrowUpRight, 
  Download, 
  Calendar, 
  ShieldCheck, 
  Smartphone,
  Star,
  Copy,
  Check
} from 'lucide-react';
import { CreatorProfile, DigitalProduct, ServiceBooking } from '../../types';

interface StoreFrontBuilderProps {
  profile: CreatorProfile;
  setProfile: React.Dispatch<React.SetStateAction<CreatorProfile>>;
  products: DigitalProduct[];
  services: ServiceBooking[];
  onOpenCheckoutForProduct: (product: DigitalProduct) => void;
  onOpenCheckoutForService: (service: ServiceBooking) => void;
}

export const StoreFrontBuilder: React.FC<StoreFrontBuilderProps> = ({
  profile,
  setProfile,
  products,
  services,
  onOpenCheckoutForProduct,
  onOpenCheckoutForService
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'branding' | 'links' | 'testimonials' | 'faqs'>('branding');
  const [previewTab, setPreviewTab] = useState<'products' | 'services' | 'about'>('products');
  const [copiedLink, setCopiedLink] = useState(false);

  // New testimonial form state
  const [newAuthor, setNewAuthor] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newTestimonial, setNewTestimonial] = useState('');

  // New FAQ form state
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');

  const handleCopyStore = () => {
    navigator.clipboard.writeText(`https://creatorkart.in/${profile.handle}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleAddTestimonial = () => {
    if (!newAuthor || !newTestimonial) return;
    const t = {
      id: `t_${Date.now()}`,
      authorName: newAuthor,
      authorRole: newRole || 'Customer',
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150`,
      content: newTestimonial,
      rating: 5
    };
    setProfile(prev => ({ ...prev, testimonials: [...prev.testimonials, t] }));
    setNewAuthor('');
    setNewRole('');
    setNewTestimonial('');
  };

  const handleAddFAQ = () => {
    if (!newQuestion || !newAnswer) return;
    const f = {
      id: `f_${Date.now()}`,
      question: newQuestion,
      answer: newAnswer
    };
    setProfile(prev => ({ ...prev, faqs: [...prev.faqs, f] }));
    setNewQuestion('');
    setNewAnswer('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span> Live Bio Store
            </span>
            <span className="text-xs text-slate-400">Stan Store style for Indian Creators</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1 font-syne">
            Customize Storefront: creatorkart.in/{profile.handle}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopyStore}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-purple-400" />}
            <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
          </button>
        </div>
      </div>

      {/* Editor & Live Phone Preview Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Controls Editor (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Sub Navigation */}
          <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs font-semibold overflow-x-auto">
            <button
              onClick={() => setActiveSubTab('branding')}
              className={`px-4 py-2 rounded-xl transition ${
                activeSubTab === 'branding' 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🎨 Branding & Colors
            </button>
            <button
              onClick={() => setActiveSubTab('links')}
              className={`px-4 py-2 rounded-xl transition ${
                activeSubTab === 'links' 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🔗 Socials & Domain
            </button>
            <button
              onClick={() => setActiveSubTab('testimonials')}
              className={`px-4 py-2 rounded-xl transition ${
                activeSubTab === 'testimonials' 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ⭐ Testimonials ({(profile.testimonials || []).length})
            </button>
            <button
              onClick={() => setActiveSubTab('faqs')}
              className={`px-4 py-2 rounded-xl transition ${
                activeSubTab === 'faqs' 
                  ? 'bg-purple-600 text-white shadow-md' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ❓ FAQs ({(profile.faqs || []).length})
            </button>
          </div>

          {/* Tab 1: Branding & Profile */}
          {activeSubTab === 'branding' && (
            <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-5">
              <h3 className="text-base font-bold text-white font-syne">Profile & Visual Identity</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Creator Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Store Handle (@)</label>
                  <input
                    type="text"
                    value={profile.handle}
                    onChange={(e) => setProfile({ ...profile, handle: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Creator Bio</label>
                <textarea
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Profile Avatar URL</label>
                  <input
                    type="text"
                    value={profile.avatar}
                    onChange={(e) => setProfile({ ...profile, avatar: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Cover Header Image URL</label>
                  <input
                    type="text"
                    value={profile.coverImage}
                    onChange={(e) => setProfile({ ...profile, coverImage: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              {/* Theme Colors */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Accent Theme Color</label>
                <div className="flex items-center gap-3">
                  {['#6C4CF5', '#EC4899', '#10B981', '#3B82F6', '#F59E0B', '#8B5CF6'].map((color) => (
                    <button
                      key={color}
                      onClick={() => setProfile({ ...profile, themeColor: color })}
                      style={{ backgroundColor: color }}
                      className={`w-8 h-8 rounded-full border-2 transition ${
                        profile.themeColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-80'
                      }`}
                    ></button>
                  ))}
                  <input
                    type="color"
                    value={profile.themeColor}
                    onChange={(e) => setProfile({ ...profile, themeColor: e.target.value })}
                    className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer"
                  />
                </div>
              </div>

              {/* Button Shape */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">Button Corners Style</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'rounded-full', label: 'Full Pill' },
                    { id: 'rounded-2xl', label: 'Soft Rounded' },
                    { id: 'rounded-none', label: 'Sharp Minimal' },
                  ].map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setProfile({ ...profile, buttonStyle: style.id as any })}
                      className={`py-2 rounded-xl text-xs font-semibold border transition ${
                        profile.buttonStyle === style.id
                          ? 'bg-purple-600 text-white border-purple-500'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verified Badge Toggle */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-purple-400" />
                  <div>
                    <p className="text-xs font-bold text-white">CreatorKart Verified Badge</p>
                    <p className="text-[10px] text-slate-400">Display verified blue checkmark on store page</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={profile.verified}
                  onChange={(e) => setProfile({ ...profile, verified: e.target.checked })}
                  className="w-5 h-5 accent-purple-600 rounded cursor-pointer"
                />
              </div>
            </div>
          )}

          {/* Tab 2: Socials & Custom Domain */}
          {activeSubTab === 'links' && (
            <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-5">
              <h3 className="text-base font-bold text-white font-syne">Custom Domain & Social Funnels</h3>

              <div className="p-4 rounded-2xl bg-slate-900 border border-purple-500/30 space-y-2">
                <label className="block text-xs font-bold text-purple-300">Custom Domain (CNAME)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={profile.customDomain || ''}
                    onChange={(e) => setProfile({ ...profile, customDomain: e.target.value })}
                    placeholder="e.g. store.ishaanbuilds.in"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-purple-500"
                  />
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-2.5 py-2 rounded-xl">
                    SSL Active
                  </span>
                </div>
                <p className="text-[10px] text-slate-400">Point CNAME record <code className="text-purple-300">cname.creatorkart.in</code> in Cloudflare or GoDaddy.</p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300">Social Media Links</h4>
                {(profile.socialLinks || []).map((s, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-24 text-xs font-semibold text-slate-400">{s.platform}:</span>
                    <input
                      type="text"
                      value={s.url}
                      onChange={(e) => {
                        const updated = [...(profile.socialLinks || [])];
                        updated[idx].url = e.target.value;
                        setProfile({ ...profile, socialLinks: updated });
                      }}
                      className="flex-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Testimonials */}
          {activeSubTab === 'testimonials' && (
            <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-5">
              <h3 className="text-base font-bold text-white font-syne">Manage Creator Testimonials</h3>

              <div className="space-y-3">
                {(profile.testimonials || []).map((t) => (
                  <div key={t.id} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <img src={t.avatar} alt={t.authorName} className="w-9 h-9 rounded-full object-cover border border-purple-500/30" />
                      <div>
                        <p className="text-xs font-bold text-white">{t.authorName} <span className="text-[10px] text-slate-400 font-normal">({t.authorRole})</span></p>
                        <p className="text-xs text-slate-300 mt-1 italic">"{t.content}"</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setProfile(prev => ({ ...prev, testimonials: (prev.testimonials || []).filter(x => x.id !== t.id) }))}
                      className="text-slate-500 hover:text-rose-400 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Testimonial */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-purple-300">Add Customer Review</h4>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Customer Name"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Role (e.g. Creator / Freelancer)"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Review comment..."
                  value={newTestimonial}
                  onChange={(e) => setNewTestimonial(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                ></textarea>
                <button
                  onClick={handleAddTestimonial}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
                >
                  Add Testimonial
                </button>
              </div>
            </div>
          )}

          {/* Tab 4: FAQs */}
          {activeSubTab === 'faqs' && (
            <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-5">
              <h3 className="text-base font-bold text-white font-syne">Manage Store FAQs</h3>

              <div className="space-y-3">
                {(profile.faqs || []).map((f) => (
                  <div key={f.id} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-purple-300">Q: {f.question}</p>
                      <p className="text-xs text-slate-300 mt-1">A: {f.answer}</p>
                    </div>
                    <button
                      onClick={() => setProfile(prev => ({ ...prev, faqs: (prev.faqs || []).filter(x => x.id !== f.id) }))}
                      className="text-slate-500 hover:text-rose-400 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-purple-300">Add Custom FAQ</h4>
                <input
                  type="text"
                  placeholder="Question"
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
                <textarea
                  rows={2}
                  placeholder="Answer"
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                ></textarea>
                <button
                  onClick={handleAddFAQ}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
                >
                  Add FAQ
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Smartphone Live Bio Store Mockup (5 cols) */}
        <div className="lg:col-span-5 flex justify-center sticky top-20">
          <div className="w-full max-w-[380px] rounded-[42px] border-[10px] border-slate-900 bg-slate-950 shadow-2xl overflow-hidden purple-glow-sm flex flex-col min-h-[620px] max-h-[720px] relative">
            {/* Phone Speaker Notch */}
            <div className="w-32 h-4 bg-slate-900 mx-auto rounded-b-xl flex items-center justify-center z-30">
              <div className="w-10 h-1 bg-slate-800 rounded-full"></div>
            </div>

            {/* Scrollable Store Contents */}
            <div className="flex-1 overflow-y-auto no-scrollbar text-white pb-6">
              {/* Cover Banner */}
              <div className="h-28 w-full relative bg-slate-800">
                <img src={profile.coverImage} alt="Cover" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              </div>

              {/* Creator Info */}
              <div className="px-5 relative -mt-10 text-center space-y-2">
                <div className="relative inline-block">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-slate-950 mx-auto shadow-xl"
                  />
                  {profile.verified && (
                    <span className="absolute bottom-1 right-1 p-1 bg-purple-600 text-white rounded-full shadow">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white font-syne flex items-center justify-center gap-1.5">
                    {profile.name}
                  </h2>
                  <p className="text-[11px] font-mono text-purple-400">@{profile.handle}</p>
                  <p className="text-xs text-slate-300 mt-1 max-w-xs mx-auto leading-relaxed">
                    {profile.bio}
                  </p>
                </div>

                {/* Social Badges */}
                <div className="flex items-center justify-center gap-2 pt-1">
                  <a href="#" className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-pink-400 border border-slate-800"><Instagram className="w-3.5 h-3.5" /></a>
                  <a href="#" className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-red-500 border border-slate-800"><Youtube className="w-3.5 h-3.5" /></a>
                  <a href="#" className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-sky-400 border border-slate-800"><Linkedin className="w-3.5 h-3.5" /></a>
                  <a href="#" className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-blue-400 border border-slate-800"><TelegramIcon className="w-3.5 h-3.5" /></a>
                  <a href="#" className="p-2 rounded-full bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-800"><MessageCircle className="w-3.5 h-3.5" /></a>
                </div>

                {/* Switch Tabs inside phone */}
                <div className="flex items-center justify-center gap-1 bg-slate-900/90 p-1 rounded-full border border-slate-800 text-[11px] font-bold mt-3">
                  <button
                    onClick={() => setPreviewTab('products')}
                    className={`flex-1 py-1.5 rounded-full transition ${previewTab === 'products' ? 'bg-purple-600 text-white' : 'text-slate-400'}`}
                  >
                    Products ({(products || []).length})
                  </button>
                  <button
                    onClick={() => setPreviewTab('services')}
                    className={`flex-1 py-1.5 rounded-full transition ${previewTab === 'services' ? 'bg-purple-600 text-white' : 'text-slate-400'}`}
                  >
                    1:1 Calls ({(services || []).length})
                  </button>
                  <button
                    onClick={() => setPreviewTab('about')}
                    className={`flex-1 py-1.5 rounded-full transition ${previewTab === 'about' ? 'bg-purple-600 text-white' : 'text-slate-400'}`}
                  >
                    About
                  </button>
                </div>
              </div>

              {/* Phone Content Items */}
              <div className="px-4 mt-4 space-y-3">
                {previewTab === 'products' && (
                  (products || []).map((p) => (
                    <div
                      key={p.id}
                      onClick={() => onOpenCheckoutForProduct && onOpenCheckoutForProduct(p)}
                      className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/50 transition cursor-pointer flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img src={p.coverImage} alt={p.title} className="w-11 h-11 rounded-xl object-cover border border-slate-700 flex-shrink-0" />
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-white truncate group-hover:text-purple-300">
                            {p.title}
                          </h4>
                          <p className="text-[10px] text-slate-400">{p.type} • Instant Download</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-xs font-bold text-white bg-purple-600 px-2.5 py-1 rounded-full block font-syne">
                          ₹{p.price}
                        </span>
                      </div>
                    </div>
                  ))
                )}

                {previewTab === 'services' && (
                  (services || []).map((s) => (
                    <div
                      key={s.id}
                      onClick={() => onOpenCheckoutForService && onOpenCheckoutForService(s)}
                      className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/50 transition cursor-pointer flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="h-11 w-11 rounded-xl bg-purple-600/20 text-purple-300 flex items-center justify-center flex-shrink-0 border border-purple-500/30">
                          <Calendar className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-white truncate group-hover:text-purple-300">
                            {s.title}
                          </h4>
                          <p className="text-[10px] text-slate-400">{s.durationMinutes} Mins • {s.platform}</p>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-xs font-bold text-white bg-indigo-600 px-2.5 py-1 rounded-full block font-syne">
                          ₹{s.price}
                        </span>
                      </div>
                    </div>
                  ))
                )}

                {previewTab === 'about' && (
                  <div className="space-y-3 text-xs text-slate-300 p-2">
                    <p>{profile.aboutMe}</p>
                    <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                      <p className="font-bold text-white text-xs mb-1">UPI & GST Verified Store</p>
                      <p className="text-[10px] text-slate-400">UPI: {profile.upiId}</p>
                      <p className="text-[10px] text-slate-400">GSTIN: {profile.gstin}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
