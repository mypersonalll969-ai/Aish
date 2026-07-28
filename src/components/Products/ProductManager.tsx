import React, { useState } from 'react';
import { 
  Plus, 
  Package, 
  Sparkles, 
  IndianRupee, 
  FileText, 
  Download, 
  Trash2, 
  ExternalLink, 
  CheckCircle2, 
  Tag, 
  ShieldCheck, 
  Zap,
  Info,
  Loader2
} from 'lucide-react';
import { DigitalProduct, ProductType } from '../../types';

interface ProductManagerProps {
  products: DigitalProduct[];
  setProducts: React.Dispatch<React.SetStateAction<DigitalProduct[]>>;
  onOpenCheckoutForProduct: (p: DigitalProduct) => void;
}

export const ProductManager: React.FC<ProductManagerProps> = ({
  products,
  setProducts,
  onOpenCheckoutForProduct
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  // New product form
  const [title, setTitle] = useState('');
  const [type, setType] = useState<ProductType>('Notion Template');
  const [price, setPrice] = useState<number>(499);
  const [originalPrice, setOriginalPrice] = useState<number>(1499);
  const [description, setDescription] = useState('');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600');
  const [licenseType, setLicenseType] = useState('Single User Commercial License');

  // AI helper trigger
  const handleAIGenerateProductDetails = async () => {
    if (!title) {
      alert("Please enter a Product Title first!");
      return;
    }
    setIsAiGenerating(true);
    try {
      const res = await fetch("/api/ai/generate-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category: type,
          priceInINR: price,
          keyFeatures: "Instant digital download, lifetime access, Indian creator template"
        })
      });
      const data = await res.json();
      if (data.description) {
        setDescription(data.description + "\n\n✨ Key Highlights:\n" + (data.bulletPoints?.join("\n• ") || ""));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiGenerating(false);
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newProd: DigitalProduct = {
      id: `p_${Date.now()}`,
      title,
      type,
      price,
      originalPrice,
      description: description || "High quality digital product for creators.",
      coverImage: coverImage || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
      fileSize: "15.8 MB ZIP",
      downloadsCount: 0,
      salesCount: 0,
      revenue: 0,
      rating: 5.0,
      isFeatured: true,
      gstRate: 18,
      hsnCode: "998314",
      unlimitedDownloads: true,
      licenseType
    };

    setProducts([newProd, ...products]);
    setShowAddModal(false);
    // Reset
    setTitle('');
    setDescription('');
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Digital Commerce
            </span>
            <span className="text-xs text-slate-400">PDF, ZIP, Video, Prompt Packs, Templates</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1 font-syne">
            Digital Products Catalog ({products.length})
          </h1>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition"
        >
          <Plus className="w-4 h-4" /> Add Digital Product
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="rounded-3xl glass-panel border border-slate-800 hover:border-purple-500/40 transition overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <div className="h-44 w-full relative overflow-hidden bg-slate-900">
                <img
                  src={p.coverImage}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-950/80 text-purple-300 backdrop-blur border border-purple-500/30">
                  {p.type}
                </span>
                <button
                  onClick={() => handleDeleteProduct(p.id)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/80 text-slate-400 hover:text-rose-400 backdrop-blur transition"
                  title="Delete Product"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="p-5 space-y-3">
                <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition line-clamp-1">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {p.description}
                </p>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <div>
                    <p className="text-[10px] text-slate-400">Price Tag</p>
                    <div className="flex items-center gap-1.5">
                      <span className="text-base font-bold text-white font-syne">₹{p.price}</span>
                      {p.originalPrice && (
                        <span className="text-xs text-slate-500 line-through">₹{p.originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] text-slate-400">Total Sales</p>
                    <p className="text-xs font-bold text-emerald-400 font-mono">₹{p.revenue.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 pt-0 flex items-center gap-2">
              <button
                onClick={() => onOpenCheckoutForProduct(p)}
                className="flex-1 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" /> Test UPI Checkout
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl rounded-3xl glass-panel border border-purple-500/30 p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white font-syne flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-400" /> Create Digital Product
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕ Close
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 100+ High-Converting Reel Hooks for Creators"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Product Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as ProductType)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                  >
                    <option value="Notion Template">Notion Template</option>
                    <option value="Ebook">Ebook / PDF</option>
                    <option value="Prompt Pack">AI Prompt Pack</option>
                    <option value="Video Course">Video Course</option>
                    <option value="Canva Template">Canva Template</option>
                    <option value="ZIP Asset">ZIP Asset</option>
                    <option value="Membership">Membership</option>
                    <option value="Preset">Lightroom Preset</option>
                    <option value="Freebie">Freebie Lead Magnet</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Selling Price (₹ INR)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
              </div>

              {/* AI Auto Description Generator Button */}
              <div className="p-3.5 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <div>
                    <p className="text-xs font-bold text-purple-200">AI Description & Copywriter</p>
                    <p className="text-[10px] text-slate-400">Generate high-converting Indian sales copy with Gemini</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAIGenerateProductDetails}
                  disabled={isAiGenerating}
                  className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition flex items-center gap-1"
                >
                  {isAiGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>Generate Copy</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description & Bullet Points</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your digital asset..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Cover Image URL</label>
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                />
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
                  Save & Publish Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
