import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Zap,
  Truck,
  CreditCard,
  Building,
  Phone,
  User,
  ShieldCheck,
  Package,
  Calendar,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem } from '../types';
import { UAE_AREAS } from '../data/mockData';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderCompleted: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderCompleted,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    fullName: 'Ahmed Al Mansoori',
    phone: '+971 50 123 4567',
    email: 'ahmed.m@example.ae',
    area: UAE_AREAS[0],
    address: 'Apartment 2402, Burj Crown Tower, Downtown Dubai',
    deliveryType: 'express', // express or standard
    paymentMethod: 'apple-pay', // apple-pay, card, cod, tabby
    notes: 'Please call before arrival for gate pass',
  });

  const [orderNumber, setOrderNumber] = useState<string>('');

  const subtotalAED = items.reduce(
    (sum, item) => sum + item.product.priceAED * item.quantity,
    0
  );
  const shippingAED = formData.deliveryType === 'express' ? 25 : subtotalAED >= 300 ? 0 : 20;
  const totalAED = subtotalAED + shippingAED;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedOrderNo = `SIM-DXB-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(generatedOrderNo);
    setStep('success');

    // Fire joyful celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0066FF', '#00D2FF', '#10B981', '#F59E0B']
      });
    } catch (e) {
      // safe fallback
    }

    onOrderCompleted();
  };

  return (
    <div
      id="checkout-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200"
    >
      <div
        className="relative bg-white text-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600/30 text-blue-400 border border-blue-500/30">
              <Zap className="w-5 h-5 fill-blue-400" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold">
                {step === 'form' ? 'Simsim! Dubai Express Checkout' : 'Order Confirmed!'}
              </h2>
              <p className="text-xs text-slate-400">
                {step === 'form'
                  ? 'Simulated checkout with 2-hour courier dispatch'
                  : `Order Reference: ${orderNumber}`}
              </p>
            </div>
          </div>

          <button
            id="close-checkout-modal-btn"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmitOrder} className="p-6 sm:p-8 space-y-6">
            
            {/* Delivery Details */}
            <div className="space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-600 flex items-center gap-1.5">
                <Truck className="w-4 h-4" />
                <span>1. UAE Delivery Information</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <User className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">UAE Phone (WhatsApp Ready)</label>
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                    <Phone className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Emirate / Area</label>
                  <select
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full p-2 text-xs font-medium rounded-xl border border-slate-300 bg-slate-50 focus:outline-none"
                  >
                    {UAE_AREAS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2 text-xs rounded-xl border border-slate-300 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Street Address / Tower / Villa</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none"
                  />
                  <Building className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                </div>
              </div>
            </div>

            {/* Delivery Speed Selector */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-600 flex items-center gap-1.5">
                <Zap className="w-4 h-4" />
                <span>2. Delivery Speed Option</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`p-3 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
                    formData.deliveryType === 'express'
                      ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/20'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value="express"
                    checked={formData.deliveryType === 'express'}
                    onChange={() => setFormData({ ...formData, deliveryType: 'express' })}
                    className="mt-1 accent-blue-600"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900">⚡ 2-Hour Dubai Express</span>
                      <span className="text-[10px] bg-blue-600 text-white font-bold px-1.5 py-0.2 rounded">AED 25</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">Dedicated VIP motorcycle courier direct to your door</p>
                  </div>
                </label>

                <label
                  className={`p-3 rounded-2xl border flex items-start gap-3 cursor-pointer transition-all ${
                    formData.deliveryType === 'standard'
                      ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-500/20'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value="standard"
                    checked={formData.deliveryType === 'standard'}
                    onChange={() => setFormData({ ...formData, deliveryType: 'standard' })}
                    className="mt-1 accent-blue-600"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900">Standard Next-Day UAE</span>
                      <span className="text-[10px] bg-emerald-600 text-white font-bold px-1.5 py-0.2 rounded">FREE</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">Delivered tomorrow anywhere in the UAE</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-blue-600 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4" />
                <span>3. Payment Method</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'apple-pay', label: 'Apple Pay', icon: '' },
                  { id: 'card', label: 'Card Online', icon: '💳' },
                  { id: 'tabby', label: 'Tabby (4x)', icon: '🛍️' },
                  { id: 'cod', label: 'Card on Delivery', icon: '🚚' },
                ].map((pm) => (
                  <button
                    type="button"
                    key={pm.id}
                    onClick={() => setFormData({ ...formData, paymentMethod: pm.id })}
                    className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                      formData.paymentMethod === pm.id
                        ? 'border-blue-600 bg-blue-50 text-blue-950 font-bold ring-2 ring-blue-500/20'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-base mb-1">{pm.icon}</div>
                    <span className="text-xs font-semibold">{pm.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Order Total Summary */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400">Total Payable Amount</span>
                <p className="text-xl font-extrabold text-white">AED {totalAED.toLocaleString()}</p>
              </div>
              <button
                type="submit"
                id="place-order-confirm-btn"
                className="py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 flex items-center gap-2 cursor-pointer"
              >
                <span>Confirm & Place Order</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>

          </form>
        ) : (
          /* Success Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-4 border-emerald-100 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">
                Simsim! Dubai Express Activated
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-2">
                Thank You, {formData.fullName.split(' ')[0]}!
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                Your order <strong className="text-slate-900 font-mono">#{orderNumber}</strong> has been logged. Our dispatch hub at Dubai Mall is packing your electronics right now.
              </p>
            </div>

            {/* Live Status Tracker Box */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left space-y-3 max-w-md mx-auto">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Delivery Address:</span>
                <span className="font-semibold text-slate-800 truncate max-w-[200px]">{formData.address}</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Estimated Arrival:</span>
                <span className="font-bold text-emerald-700">Today within 2 Hours (by 2:30 PM GST)</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Payment:</span>
                <span className="font-semibold text-slate-800">
                  {formData.paymentMethod === 'apple-pay'
                    ? 'Apple Pay Verified'
                    : formData.paymentMethod === 'tabby'
                    ? 'Tabby 4 Installments'
                    : 'Card on Delivery'}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                id="done-shopping-btn"
                onClick={onClose}
                className="py-3 px-8 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
              >
                Continue Browsing Simsim! Tech
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
