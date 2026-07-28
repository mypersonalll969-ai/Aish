import React, { useState } from 'react';
import { 
  Sparkles, 
  Copy, 
  Check, 
  Send, 
  FileText, 
  ShoppingBag, 
  Mail, 
  Instagram, 
  Tag, 
  HelpCircle, 
  Loader2,
  Zap
} from 'lucide-react';

export const AIToolsStudio: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'product' | 'copy' | 'pricing' | 'faq'>('product');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Notion Template');
  const [price, setPrice] = useState(499);
  const [outputResult, setOutputResult] = useState<any>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunTool = async () => {
    if (!title) return;
    setIsLoading(true);
    setOutputResult(null);

    try {
      let endpoint = '/api/ai/generate-product';
      let payload = {};

      if (activeTool === 'product') {
        endpoint = '/api/ai/generate-product';
        payload = { title, category, priceInINR: price };
      } else if (activeTool === 'copy') {
        endpoint = '/api/ai/sales-copy';
        payload = { productName: title, offerType: 'Flash Sale', discountPercent: 20 };
      } else if (activeTool === 'pricing') {
        endpoint = '/api/ai/pricing-suggestions';
        payload = { category, fileType: category, currentPrice: price };
      } else if (activeTool === 'faq') {
        endpoint = '/api/ai/faq-generator';
        payload = { productTitle: title, productType: category };
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setOutputResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950/90 via-slate-900 to-pink-950/80 border border-purple-500/30 relative overflow-hidden purple-glow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Powered by Gemini 3.6
              </span>
              <span className="text-xs text-slate-300">Built for Indian Creators</span>
            </div>
            <h1 className="text-2xl font-bold text-white mt-1 font-syne">
              Creator AI Studio & Copywriting Suite
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              Generate viral product descriptions, high-converting WhatsApp copy, and pricing models in seconds.
            </p>
          </div>
        </div>
      </div>

      {/* Tool Selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <button
          onClick={() => { setActiveTool('product'); setOutputResult(null); }}
          className={`p-4 rounded-2xl text-xs font-bold border transition text-left flex flex-col justify-between h-28 ${
            activeTool === 'product' ? 'bg-purple-600/30 border-purple-500 text-white shadow-lg' : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <FileText className="w-5 h-5 text-purple-400" />
          <div>
            <p className="font-bold text-white">1. Product Description</p>
            <p className="text-[10px] text-slate-400">SEO & Sales Bullet Points</p>
          </div>
        </button>

        <button
          onClick={() => { setActiveTool('copy'); setOutputResult(null); }}
          className={`p-4 rounded-2xl text-xs font-bold border transition text-left flex flex-col justify-between h-28 ${
            activeTool === 'copy' ? 'bg-purple-600/30 border-purple-500 text-white shadow-lg' : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Send className="w-5 h-5 text-emerald-400" />
          <div>
            <p className="font-bold text-white">2. WhatsApp Broadcast</p>
            <p className="text-[10px] text-slate-400">Viral Indian Creator Copy</p>
          </div>
        </button>

        <button
          onClick={() => { setActiveTool('pricing'); setOutputResult(null); }}
          className={`p-4 rounded-2xl text-xs font-bold border transition text-left flex flex-col justify-between h-28 ${
            activeTool === 'pricing' ? 'bg-purple-600/30 border-purple-500 text-white shadow-lg' : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <Tag className="w-5 h-5 text-amber-400" />
          <div>
            <p className="font-bold text-white">3. Pricing Advisor</p>
            <p className="text-[10px] text-slate-400">UPI Price Psychology</p>
          </div>
        </button>

        <button
          onClick={() => { setActiveTool('faq'); setOutputResult(null); }}
          className={`p-4 rounded-2xl text-xs font-bold border transition text-left flex flex-col justify-between h-28 ${
            activeTool === 'faq' ? 'bg-purple-600/30 border-purple-500 text-white shadow-lg' : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white'
          }`}
        >
          <HelpCircle className="w-5 h-5 text-sky-400" />
          <div>
            <p className="font-bold text-white">4. FAQ Generator</p>
            <p className="text-[10px] text-slate-400">Boost Checkout Trust</p>
          </div>
        </button>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Form (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white font-syne">AI Input Prompts</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Product Title / Concept</label>
              <input
                type="text"
                placeholder="e.g. 500+ Midjourney Prompts for Photographers"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                >
                  <option value="Notion Template">Notion Template</option>
                  <option value="Prompt Pack">Prompt Pack</option>
                  <option value="Video Course">Video Course</option>
                  <option value="1:1 Call">1:1 Call</option>
                  <option value="Ebook">Ebook</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Price (₹ INR)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono"
                />
              </div>
            </div>

            <button
              onClick={handleRunTool}
              disabled={isLoading || !title}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Gemini AI Thinking...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Run Gemini Creator AI
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Area (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white font-syne">Generated AI Results</h3>
            {outputResult && (
              <button
                onClick={() => handleCopy(JSON.stringify(outputResult, null, 2))}
                className="text-xs font-bold text-purple-400 hover:text-purple-300 flex items-center gap-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy All'}</span>
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="h-64 flex flex-col items-center justify-center text-slate-400 space-y-3">
              <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
              <p className="text-xs font-semibold">Generating high-converting Indian creator copy...</p>
            </div>
          ) : outputResult ? (
            <div className="space-y-4 text-xs text-slate-200">
              {/* Product Description Result */}
              {activeTool === 'product' && (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <p className="text-[10px] text-purple-300 font-bold">Tagline:</p>
                    <p className="font-bold text-white">{outputResult.tagline}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <p className="text-[10px] text-purple-300 font-bold">Sales Description:</p>
                    <p className="mt-1 leading-relaxed">{outputResult.description}</p>
                  </div>
                  {outputResult.bulletPoints && (
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <p className="text-[10px] text-purple-300 font-bold">Key Highlights:</p>
                      <ul className="list-disc pl-4 mt-1 space-y-1">
                        {outputResult.bulletPoints.map((bp: string, idx: number) => (
                          <li key={idx}>{bp}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Copy Result */}
              {activeTool === 'copy' && (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
                    <p className="text-[10px] text-emerald-400 font-bold">WhatsApp Broadcast Copy:</p>
                    <p className="mt-1 whitespace-pre-wrap leading-relaxed">{outputResult.whatsappBroadcast}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30">
                    <p className="text-[10px] text-purple-300 font-bold">Instagram Caption:</p>
                    <p className="mt-1 whitespace-pre-wrap leading-relaxed">{outputResult.instagramCaption}</p>
                  </div>
                </div>
              )}

              {/* Pricing Result */}
              {activeTool === 'pricing' && (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/30 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-amber-300 font-bold">Recommended Price</p>
                      <p className="text-xl font-bold text-white font-syne">₹{outputResult.recommendedPrice}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-400 line-through">₹{outputResult.originalPriceTag}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <p className="text-[10px] text-purple-300 font-bold">Pricing Psychology:</p>
                    <p className="mt-1 leading-relaxed">{outputResult.pricingPsychology}</p>
                  </div>
                </div>
              )}

              {/* FAQ Result */}
              {activeTool === 'faq' && outputResult.faqs && (
                <div className="space-y-3">
                  {outputResult.faqs.map((f: any, idx: number) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                      <p className="font-bold text-purple-300">Q: {f.question}</p>
                      <p className="text-slate-300">A: {f.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-slate-500 text-xs">
              <Sparkles className="w-8 h-8 text-purple-500/30 mb-2" />
              <p>Enter your product concept on the left & click 'Run Gemini Creator AI'</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
