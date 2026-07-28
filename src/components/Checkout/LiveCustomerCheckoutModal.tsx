import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Download, 
  ShieldCheck, 
  QrCode, 
  CreditCard, 
  Building2, 
  Sparkles, 
  FileText, 
  MessageCircle, 
  ArrowRight,
  Loader2
} from 'lucide-react';
import { DigitalProduct, ServiceBooking } from '../../types';

interface LiveCustomerCheckoutModalProps {
  item: DigitalProduct | ServiceBooking | null;
  onClose: () => void;
  onPaymentSuccess: (customerDetails: any) => void;
}

export const LiveCustomerCheckoutModal: React.FC<LiveCustomerCheckoutModalProps> = ({
  item,
  onClose,
  onPaymentSuccess
}) => {
  if (!item) return null;

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [customerName, setCustomerName] = useState('Ananya Sharma');
  const [customerEmail, setCustomerEmail] = useState('ananya@example.in');
  const [customerPhone, setCustomerPhone] = useState('+91 98765 43210');
  const [gstin, setGstin] = useState('27AABCU9603R1ZN');
  const [needsGstInvoice, setNeedsGstInvoice] = useState(true);

  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [invoiceData, setInvoiceData] = useState<any>(null);

  const isProduct = 'type' in item && 'fileSize' in item;

  const handleSimulatePayment = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch('/api/payment/generate-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: `ORD-${Date.now()}`,
          customerName,
          customerEmail,
          amount: item.price,
          gstNumber: needsGstInvoice ? gstin : '',
          itemTitle: item.title
        })
      });
      const data = await res.json();
      setInvoiceData(data);
      setIsPaid(true);

      onPaymentSuccess({
        id: data.orderId,
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        state: 'Maharashtra',
        productTitle: item.title,
        amount: item.price,
        paymentMethod: paymentMethod === 'upi' ? 'UPI (GPay)' : 'Razorpay Credit Card',
        status: 'Completed',
        timeAgo: 'Just now',
        gstInvoiceNo: data.invoiceNumber
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-xl rounded-3xl glass-panel border border-purple-500/30 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="bg-slate-900/90 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs">
              CK
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-syne">CreatorKart Instant Checkout</h3>
              <p className="text-[10px] text-slate-400">100% Encrypted • Instant Delivery</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Paid Confirmation Screen */}
        {isPaid ? (
          <div className="p-6 text-center space-y-5">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500/40 animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Payment Successful via UPI
              </span>
              <h2 className="text-2xl font-bold text-white mt-2 font-syne">
                Thank You, {customerName}! 🎉
              </h2>
              <p className="text-xs text-slate-300 mt-1 max-w-md mx-auto">
                Your order for <span className="text-purple-300 font-bold">{item.title}</span> is complete.
              </p>
            </div>

            {/* Instant Download Box */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-950/60 to-slate-900 border border-purple-500/40 text-left space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{item.title}</p>
                  <p className="text-[10px] text-slate-400">Invoice: {invoiceData?.invoiceNumber}</p>
                </div>
                <span className="text-xs font-bold text-emerald-400">₹{item.price} PAID</span>
              </div>

              {isProduct ? (
                <button
                  onClick={() => alert(`Simulated Instant Download Started!\nFile Token: ${invoiceData?.downloadToken}`)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download Digital File Now
                </button>
              ) : (
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1">
                  <p className="font-bold text-purple-300">🗓️ Google Meet Link Emailed & Sent to WhatsApp!</p>
                  <p className="text-[10px] text-slate-400">Calendar invite sent to {customerEmail}</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1"><MessageCircle className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp Confirmation Sent</span>
              <span>•</span>
              <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5 text-purple-400" /> 18% GST Invoice Emailed</span>
            </div>

            <button
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
            >
              Back to Store
            </button>
          </div>
        ) : (
          /* Checkout Form */
          <div className="p-6 space-y-5">
            {/* Order Item Summary */}
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white">{item.title}</p>
                <p className="text-[10px] text-slate-400">Seller: Ishaan Sharma (@ishaanbuilds)</p>
              </div>
              <div className="text-right">
                <span className="text-base font-bold text-white font-syne">₹{item.price}</span>
                <p className="text-[9px] text-emerald-400 font-medium">18% GST Included</p>
              </div>
            </div>

            {/* Buyer Contact Form */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300">Customer Info (Guest Checkout)</h4>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                />
                <input
                  type="email"
                  placeholder="Email for Instant Delivery"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="WhatsApp Mobile (+91)"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                />

                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800">
                  <input
                    type="checkbox"
                    id="gstCheck"
                    checked={needsGstInvoice}
                    onChange={(e) => setNeedsGstInvoice(e.target.checked)}
                    className="w-4 h-4 accent-purple-600 rounded"
                  />
                  <label htmlFor="gstCheck" className="text-[10px] font-bold text-slate-300 cursor-pointer">
                    I need GST B2B Invoice
                  </label>
                </div>
              </div>

              {needsGstInvoice && (
                <input
                  type="text"
                  placeholder="Enter GSTIN Number (Optional)"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono uppercase"
                />
              )}
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300">Select Payment Method</h4>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3 rounded-xl text-xs font-bold border transition flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'upi'
                      ? 'bg-purple-600/30 text-white border-purple-500 shadow-lg'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <QrCode className="w-5 h-5 text-purple-400" />
                  <span>UPI Apps</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl text-xs font-bold border transition flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'card'
                      ? 'bg-purple-600/30 text-white border-purple-500 shadow-lg'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-indigo-400" />
                  <span>Debit / Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`p-3 rounded-xl text-xs font-bold border transition flex flex-col items-center justify-center gap-1 ${
                    paymentMethod === 'netbanking'
                      ? 'bg-purple-600/30 text-white border-purple-500 shadow-lg'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-sky-400" />
                  <span>NetBanking</span>
                </button>
              </div>
            </div>

            {/* UPI QR Code Container */}
            {paymentMethod === 'upi' && (
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-2">
                <div className="p-3 bg-white rounded-xl inline-block shadow-xl">
                  {/* Styled QR Code Box */}
                  <div className="w-32 h-32 bg-slate-900 rounded-lg flex flex-col items-center justify-center text-white p-2">
                    <QrCode className="w-16 h-16 text-purple-400" />
                    <span className="text-[8px] font-mono mt-1 text-slate-300">Scan via GPay/PhonePe</span>
                  </div>
                </div>
                <p className="text-[11px] font-semibold text-slate-300">UPI ID: <span className="text-purple-300 font-mono">ishaan@okicici</span></p>
                <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-medium">
                  <span className="bg-slate-800 px-2 py-0.5 rounded">GPay</span>
                  <span className="bg-slate-800 px-2 py-0.5 rounded">PhonePe</span>
                  <span className="bg-slate-800 px-2 py-0.5 rounded">Paytm</span>
                  <span className="bg-slate-800 px-2 py-0.5 rounded">BHIM</span>
                </div>
              </div>
            )}

            {/* Submit Action */}
            <button
              onClick={handleSimulatePayment}
              disabled={isProcessing}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold shadow-xl shadow-purple-600/30 transition flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Verifying UPI Payment...
                </>
              ) : (
                <>
                  <span>Pay ₹{item.price} & Instant Download</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
