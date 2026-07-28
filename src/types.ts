export type ProductType = 
  | 'Ebook' 
  | 'Notion Template' 
  | 'Prompt Pack' 
  | 'Video Course' 
  | 'Canva Template' 
  | 'ZIP Asset' 
  | 'Membership' 
  | 'Preset' 
  | 'Freebie';

export type ServiceType = 
  | '1:1 Call' 
  | 'Coaching' 
  | 'Resume Review' 
  | 'Portfolio Review' 
  | 'Design Service' 
  | 'Mentorship';

export interface DigitalProduct {
  id: string;
  title: string;
  type: ProductType;
  price: number; // in INR
  originalPrice?: number;
  description: string;
  coverImage: string;
  fileSize?: string;
  downloadsCount: number;
  salesCount: number;
  revenue: number;
  rating: number;
  isFeatured?: boolean;
  gstRate: number; // e.g. 18
  hsnCode: string;
  unlimitedDownloads: boolean;
  licenseType: string;
}

export interface ServiceBooking {
  id: string;
  title: string;
  type: ServiceType;
  durationMinutes: number;
  price: number;
  description: string;
  platform: 'Google Meet' | 'Zoom' | 'WhatsApp Call';
  availableDays: string[];
  totalBookings: number;
  nextSlot: string;
}

export interface RecentCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  state: string; // e.g. Maharashtra, Karnataka, Delhi
  productTitle: string;
  amount: number; // in INR
  paymentMethod: 'UPI (GPay)' | 'UPI (PhonePe)' | 'UPI (Paytm)' | 'Razorpay Credit Card' | 'NetBanking';
  status: 'Completed' | 'Pending' | 'Refunded';
  timeAgo: string;
  gstInvoiceNo: string;
}

export interface SocialLink {
  platform: 'Instagram' | 'YouTube' | 'LinkedIn' | 'Telegram' | 'WhatsApp' | 'Website' | 'Twitter';
  url: string;
  followers?: string;
}

export interface Testimonial {
  id: string;
  authorName: string;
  authorRole: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface CreatorProfile {
  name: string;
  handle: string;
  avatar: string;
  coverImage: string;
  bio: string;
  verified: boolean;
  category: 'Instagram Creator' | 'YouTuber' | 'AI Creator' | 'Course Creator' | 'Designer' | 'Coach';
  customDomain?: string;
  themeColor: string; // hex
  fontFamily: string;
  buttonStyle: 'rounded-full' | 'rounded-2xl' | 'rounded-none' | 'glass';
  socialLinks: SocialLink[];
  testimonials: Testimonial[];
  faqs: FAQItem[];
  aboutMe: string;
  upiId: string;
  gstin?: string;
}

export interface AnalyticsMetric {
  date: string;
  sales: number;
  revenue: number;
  visitors: number;
}

export interface StateSales {
  state: string;
  salesCount: number;
  revenue: number;
}

export interface MarketingCampaign {
  id: string;
  title: string;
  channel: 'WhatsApp' | 'Email' | 'Instagram DM';
  sentCount: number;
  openRate: string;
  convertedOrders: number;
  revenueGenerated: number;
  status: 'Active' | 'Scheduled' | 'Completed';
  date: string;
}

export interface AffiliatePartner {
  id: string;
  name: string;
  code: string;
  commissionPercent: number;
  totalSales: number;
  earnedAmount: number;
}
