import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy Google GenAI Client
let aiClient: GoogleGenAI | null = null;
function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY || "dummy-key-for-dev";
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// ------------------------------------------------------------------
// AI Endpoints
// ------------------------------------------------------------------

// 1. AI Product Description & SEO
app.post("/api/ai/generate-product", async (req, res) => {
  try {
    const { title, category, targetAudience, priceInINR, keyFeatures } = req.body;
    const ai = getAIClient();
    
    const prompt = `You are a world-class Indian Creator Economy copywriting expert.
Generate a high-converting digital product description & SEO metadata for CreatorKart.

Product Details:
Title: ${title}
Category: ${category}
Target Audience: ${targetAudience || 'Indian creators, freelancers, and professionals'}
Price: ₹${priceInINR}
Key Features: ${keyFeatures || 'Instant access, high quality template/guide'}

Return a valid JSON object with EXACTLY these fields:
{
  "tagline": "Short punchy catchphrase (max 10 words)",
  "description": "2-paragraph persuasive sales narrative styled for Indian creators with emojis",
  "bulletPoints": ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
  "seoTitle": "SEO optimized headline (max 60 chars)",
  "seoMetaDescription": "Compelling meta description with keywords",
  "suggestedTags": ["tag1", "tag2", "tag3", "tag4"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("AI Generation Error:", error);
    res.status(500).json({ error: error?.message || "Failed to generate AI content" });
  }
});

// 2. AI Sales Page & Email Copywriter
app.post("/api/ai/sales-copy", async (req, res) => {
  try {
    const { productName, offerType, discountPercent, creatorName } = req.body;
    const ai = getAIClient();

    const prompt = `Write high-converting Indian creator sales & broadcast copy.
Product Name: ${productName}
Offer Type: ${offerType} (e.g. Flash Sale, Launch Discount, Bundle)
Discount: ${discountPercent || '20'}% OFF
Creator: ${creatorName || 'Alex Dev'}

Return a JSON object with:
{
  "headline": "Hero title",
  "subheadline": "Subheadline",
  "whatsappBroadcast": "150-word direct, high-urgency WhatsApp broadcast message with emojis, call to action and GST/UPI payment link placeholder",
  "emailSubject": "Catchy email subject line",
  "emailBody": "HTML formatted email content tailored for newsletter subscribers",
  "instagramCaption": "Viral Instagram caption with trending Indian creator hashtags (#CreatorEconomy #DesignIndia #SideHustleIndia)"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("AI Copy Error:", error);
    res.status(500).json({ error: error?.message || "Failed to generate sales copy" });
  }
});

// 3. AI Pricing Strategy Advisor
app.post("/api/ai/pricing-suggestions", async (req, res) => {
  try {
    const { category, fileType, currentPrice } = req.body;
    const ai = getAIClient();

    const prompt = `Analyze pricing strategy for Indian digital creator market.
Category: ${category}
File/Service Type: ${fileType}
Current Price proposed: ₹${currentPrice}

Provide JSON:
{
  "recommendedPrice": 499,
  "originalPriceTag": 1499,
  "pricingPsychology": "Why this ₹X price point works best for Indian UPI payments (e.g., under ₹500 impulse buys)",
  "upsellSuggestion": "What bundle or order bump to add (e.g. ₹199 extra for 1:1 Q&A audio call)",
  "tierOptions": [
    { "name": "Basic", "price": 299, "includes": "Standard download" },
    { "name": "Pro Bundle", "price": 699, "includes": "Template + 1:1 15-min call + Notion Hub" }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("AI Pricing Error:", error);
    res.status(500).json({ error: error?.message || "Failed to analyze pricing" });
  }
});

// 4. AI FAQ Generator & Store Assistant
app.post("/api/ai/faq-generator", async (req, res) => {
  try {
    const { productTitle, productType } = req.body;
    const ai = getAIClient();

    const prompt = `Generate 5 essential FAQs for Indian buyers purchasing '${productTitle}' (${productType}) on CreatorKart.
Return JSON:
{
  "faqs": [
    { "question": "How will I receive my files after paying via UPI?", "answer": "You will get instant instant download links on screen + WhatsApp confirmation + email invoice." },
    { "question": "Is GST invoice provided?", "answer": "Yes! B2B and GST compliant invoices with HSN code are instantly generated." }
  ]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (error: any) {
    console.error("AI FAQ Error:", error);
    res.status(500).json({ error: error?.message || "Failed to generate FAQs" });
  }
});

// 5. Payment & Invoice Mock Service
app.post("/api/payment/generate-invoice", (req, res) => {
  const { orderId, customerName, customerEmail, amount, gstNumber, itemTitle } = req.body;
  const gstAmount = Math.round(amount * 0.18);
  const baseAmount = amount - gstAmount;

  res.json({
    invoiceNumber: `CK-INV-2026-${Math.floor(10000 + Math.random() * 90000)}`,
    orderId: orderId || `ORD-${Date.now()}`,
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    customerName: customerName || "Ananya Sharma",
    customerEmail: customerEmail || "ananya@example.in",
    itemTitle: itemTitle || "Complete Creator Notion OS Bundle",
    subtotal: baseAmount,
    cgst: Math.round(gstAmount / 2),
    sgst: Math.round(gstAmount / 2),
    totalAmount: amount,
    gstin: gstNumber || "27AABCU9603R1ZN",
    status: "PAID",
    paymentMethod: "UPI (Google Pay / Paytm / PhonePe)",
    downloadToken: `dl_tok_${Math.random().toString(36).substring(2, 10)}`
  });
});

// Vite Integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CreatorKart Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
