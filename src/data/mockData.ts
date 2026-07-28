import { CreatorProfile, DigitalProduct, ServiceBooking, RecentCustomer, AnalyticsMetric, StateSales, MarketingCampaign, AffiliatePartner } from '../types';

export const initialProfile: CreatorProfile = {
  name: "Ishaan Sharma",
  handle: "ishaanbuilds",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
  bio: "Building AI workflows & digital assets for 150K+ Indian creators 🚀 | Ex-Design Lead",
  verified: true,
  category: "AI Creator",
  customDomain: "store.ishaanbuilds.in",
  themeColor: "#6C4CF5",
  fontFamily: "Syne",
  buttonStyle: "rounded-full",
  aboutMe: "Namaste! I help creators and indie hackers scale their digital income using AI tools, Notion systems, and 1:1 strategy calls. Over ₹25 Lakhs generated for Indian solopreneurs.",
  upiId: "ishaan@okicici",
  gstin: "27AABCU9603R1ZN",
  socialLinks: [
    { platform: "Instagram", url: "https://instagram.com/ishaanbuilds", followers: "142K" },
    { platform: "YouTube", url: "https://youtube.com/@ishaanbuilds", followers: "88K" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/ishaanbuilds", followers: "35K" },
    { platform: "Telegram", url: "https://t.me/ishaancreators", followers: "18K" },
    { platform: "WhatsApp", url: "https://wa.me/919876543210" },
  ],
  testimonials: [
    {
      id: "t1",
      authorName: "Aarav Mehta",
      authorRole: "Tech Content Creator (85K on Insta)",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
      content: "Ishaan's Notion OS template literally doubled my sponsorship productivity. The instant UPI checkout on CreatorKart made buying effortless!",
      rating: 5,
    },
    {
      id: "t2",
      authorName: "Priya Sundaram",
      authorRole: "UI/UX Freelancer & Educator",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
      content: "Booked a 1:1 portfolio review call. Got 3 high-paying client leads within 10 days after implementing his feedback. Best ₹1,499 spent!",
      rating: 5,
    }
  ],
  faqs: [
    {
      id: "f1",
      question: "How do I download my digital files after paying?",
      answer: "Immediately after paying via UPI (GPay, PhonePe, Paytm) or card, you will get an instant download button on screen + an automated WhatsApp link + PDF GST invoice via email."
    },
    {
      id: "f2",
      question: "Will I get GST tax credit invoice for my business?",
      answer: "Yes! All purchases include instant 18% GST invoice generation with HSN codes suitable for Indian business tax filing."
    },
    {
      id: "f3",
      question: "How do 1:1 calls work?",
      answer: "You select a convenient time slot during checkout. A Google Meet / Zoom link is automatically emailed and sent to your WhatsApp calendar."
    }
  ]
};

export const initialProducts: DigitalProduct[] = [
  {
    id: "p1",
    title: "Ultimate Creator Notion OS 2.0",
    type: "Notion Template",
    price: 499,
    originalPrice: 1499,
    description: "All-in-one Notion workspace to manage Instagram reels, YouTube scripts, sponsorships, invoicing, and tax tracking built specifically for Indian creators.",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600",
    fileSize: "12.4 MB",
    downloadsCount: 842,
    salesCount: 842,
    revenue: 420158,
    rating: 4.9,
    isFeatured: true,
    gstRate: 18,
    hsnCode: "998314",
    unlimitedDownloads: true,
    licenseType: "Single User Commercial License"
  },
  {
    id: "p2",
    title: "500+ Midjourney & Gemini AI Prompt Pack for Photographers",
    type: "Prompt Pack",
    price: 299,
    originalPrice: 999,
    description: "Copy-paste photorealistic AI prompts for Indian festive campaigns, wedding portraits, brand aesthetic shots, and viral thumbnail backgrounds.",
    coverImage: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=600",
    fileSize: "4.8 MB",
    downloadsCount: 1250,
    salesCount: 1250,
    revenue: 373750,
    rating: 4.8,
    isFeatured: true,
    gstRate: 18,
    hsnCode: "998314",
    unlimitedDownloads: true,
    licenseType: "Royalty-Free Personal & Commercial"
  },
  {
    id: "p3",
    title: "Instagram Reels Viral Blueprint Video Masterclass",
    type: "Video Course",
    price: 999,
    originalPrice: 2999,
    description: "3-hour video masterclass breaking down the algorithm, hook frameworks, lighting, CapCut editing tricks, and brand deal pitch emails.",
    coverImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600",
    fileSize: "1.2 GB (HD Stream + Zip)",
    downloadsCount: 410,
    salesCount: 410,
    revenue: 409590,
    rating: 5.0,
    isFeatured: false,
    gstRate: 18,
    hsnCode: "998313",
    unlimitedDownloads: true,
    licenseType: "Lifetime Masterclass Access"
  },
  {
    id: "p4",
    title: "Indian Freelancer Rate Card & GST Agreement Templates",
    type: "Ebook",
    price: 199,
    originalPrice: 599,
    description: "Legal agreement contract templates drafted for Indian freelancers + Rate calculator sheet to charge ₹50,000+ per client project.",
    coverImage: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=600",
    fileSize: "2.1 MB PDF",
    downloadsCount: 680,
    salesCount: 680,
    revenue: 135320,
    rating: 4.7,
    isFeatured: false,
    gstRate: 18,
    hsnCode: "998314",
    unlimitedDownloads: true,
    licenseType: "Editable PDF & Docx License"
  }
];

export const initialServices: ServiceBooking[] = [
  {
    id: "s1",
    title: "1:1 Creator Strategy & Monetization Audit Call",
    type: "1:1 Call",
    durationMinutes: 45,
    price: 1499,
    description: "Deep-dive 45-minute live 1:1 call with Ishaan. We audit your Instagram/YouTube content, optimize your bio funnel, and craft a ₹1L/month digital product roadmap.",
    platform: "Google Meet",
    availableDays: ["Tue", "Thu", "Sat"],
    totalBookings: 84,
    nextSlot: "Tomorrow, 4:00 PM IST"
  },
  {
    id: "s2",
    title: "Portfolio & Resume Review for Designers / Developers",
    type: "Portfolio Review",
    durationMinutes: 30,
    price: 799,
    description: "Loom video critique + 30 min live Q&A session reviewing your Behance, GitHub, or Figma portfolio to land global remote freelance clients.",
    platform: "Zoom",
    availableDays: ["Mon", "Wed", "Fri"],
    totalBookings: 126,
    nextSlot: "Friday, 6:30 PM IST"
  }
];

export const initialCustomers: RecentCustomer[] = [
  {
    id: "ord_101",
    name: "Vikramaditya Roy",
    email: "vikram.roy@gmail.com",
    phone: "+91 98201 44112",
    state: "Maharashtra",
    productTitle: "Ultimate Creator Notion OS 2.0",
    amount: 499,
    paymentMethod: "UPI (GPay)",
    status: "Completed",
    timeAgo: "12 mins ago",
    gstInvoiceNo: "CK-INV-2026-88192"
  },
  {
    id: "ord_102",
    name: "Ananya Deshmukh",
    email: "ananya.d@outlook.com",
    phone: "+91 97112 00984",
    state: "Karnataka",
    productTitle: "1:1 Creator Strategy & Monetization Audit Call",
    amount: 1499,
    paymentMethod: "UPI (PhonePe)",
    status: "Completed",
    timeAgo: "45 mins ago",
    gstInvoiceNo: "CK-INV-2026-88193"
  },
  {
    id: "ord_103",
    name: "Rohan Kulkarni",
    email: "rohan.uiux@yahoo.in",
    phone: "+91 99887 11223",
    state: "Delhi NCR",
    productTitle: "500+ Midjourney & Gemini AI Prompt Pack",
    amount: 299,
    paymentMethod: "UPI (Paytm)",
    status: "Completed",
    timeAgo: "2 hours ago",
    gstInvoiceNo: "CK-INV-2026-88194"
  },
  {
    id: "ord_104",
    name: "Kavya Menon",
    email: "kavya.m@techstudio.io",
    phone: "+91 94470 33210",
    state: "Kerala",
    productTitle: "Instagram Reels Viral Blueprint Video Masterclass",
    amount: 999,
    paymentMethod: "Razorpay Credit Card",
    status: "Completed",
    timeAgo: "3 hours ago",
    gstInvoiceNo: "CK-INV-2026-88195"
  },
  {
    id: "ord_105",
    name: "Sameer Verma",
    email: "sameer.v@gmail.com",
    phone: "+91 98102 99887",
    state: "Telangana",
    productTitle: "Indian Freelancer Rate Card & Agreement",
    amount: 199,
    paymentMethod: "UPI (GPay)",
    status: "Completed",
    timeAgo: "5 hours ago",
    gstInvoiceNo: "CK-INV-2026-88196"
  }
];

export const weeklyMetrics: AnalyticsMetric[] = [
  { date: "Mon", sales: 18, revenue: 12400, visitors: 420 },
  { date: "Tue", sales: 26, revenue: 18900, visitors: 680 },
  { date: "Wed", sales: 32, revenue: 24500, visitors: 890 },
  { date: "Thu", sales: 29, revenue: 21100, visitors: 740 },
  { date: "Fri", sales: 45, revenue: 38200, visitors: 1250 },
  { date: "Sat", sales: 58, revenue: 49800, visitors: 1840 },
  { date: "Sun", sales: 64, revenue: 54600, visitors: 2100 },
];

export const monthlyMetrics: AnalyticsMetric[] = [
  { date: "Week 1", sales: 140, revenue: 112000, visitors: 4200 },
  { date: "Week 2", sales: 185, revenue: 148000, visitors: 5800 },
  { date: "Week 3", sales: 220, revenue: 194000, visitors: 7100 },
  { date: "Week 4", sales: 272, revenue: 219500, visitors: 8900 },
];

export const stateBreakdown: StateSales[] = [
  { state: "Maharashtra (Mumbai/Pune)", salesCount: 310, revenue: 245000 },
  { state: "Karnataka (Bengaluru)", salesCount: 240, revenue: 198000 },
  { state: "Delhi NCR (Gurugram/Noida)", salesCount: 195, revenue: 162000 },
  { state: "Telangana (Hyderabad)", salesCount: 140, revenue: 115000 },
  { state: "Tamil Nadu (Chennai)", salesCount: 110, revenue: 89000 },
  { state: "Gujarat (Ahmedabad/Surat)", salesCount: 85, revenue: 68000 },
  { state: "West Bengal (Kolkata)", salesCount: 65, revenue: 52000 },
];

export const initialCampaigns: MarketingCampaign[] = [
  {
    id: "camp_1",
    title: "Diwali Special Offer - 30% OFF All Prompt Packs",
    channel: "WhatsApp",
    sentCount: 2450,
    openRate: "94.2%",
    convertedOrders: 182,
    revenueGenerated: 54418,
    status: "Completed",
    date: "Jul 20, 2026"
  },
  {
    id: "camp_2",
    title: "Weekly Creator Newsletter #42: How I hit ₹2L on CreatorKart",
    channel: "Email",
    sentCount: 5120,
    openRate: "48.6%",
    convertedOrders: 64,
    revenueGenerated: 31936,
    status: "Completed",
    date: "Jul 24, 2026"
  }
];

export const initialAffiliates: AffiliatePartner[] = [
  {
    id: "aff_1",
    name: "TechBurner Community Lead",
    code: "BURNER20",
    commissionPercent: 20,
    totalSales: 48,
    earnedAmount: 4790
  },
  {
    id: "aff_2",
    name: "DesignTalks India",
    code: "DESIGN15",
    commissionPercent: 15,
    totalSales: 32,
    earnedAmount: 2390
  }
];
