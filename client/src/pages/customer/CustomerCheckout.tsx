import { useState, useEffect } from 'react';
import { ArrowLeft, Truck, Store, Edit3, CreditCard, CheckCircle2, Plus, Lock, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CartItem {
  id: number;
  category: string;
  name: string;
  price: string;
  image: string;
  description: string;
  quantity: number;
  priceNum: number;
}

function parseCartItems(): CartItem[] {
  const cartStr = localStorage.getItem('cartItems');
  if (!cartStr) return [];
  return JSON.parse(cartStr).map((item: Omit<CartItem, 'priceNum'> & { price: string | number }) => ({
    ...item,
    priceNum: typeof item.price === 'string'
      ? parseFloat(item.price.replace('₱', '').replace(',', ''))
      : item.price
  }));
}

export default function CustomerCheckout() {
  const navigate = useNavigate();
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [items] = useState<CartItem[]>(parseCartItems);

  useEffect(() => {
    if (items.length === 0) navigate('/cart');
  }, [navigate, items]);

  const subtotal = items.reduce((sum, item) => sum + (item.priceNum * item.quantity), 0);
  const deliveryFee = fulfillment === 'delivery' ? 50.00 : 0;
  const tax = subtotal * 0.085; // 8.5% tax
  const total = subtotal + deliveryFee + tax;

  const handleConfirmOrder = () => {
    // Clear cart and show success
    localStorage.removeItem('cartItems');
    alert("Order confirmed! Your rituals are being prepared.");
    navigate('/menu');
  };

  return (
    <div className="min-h-screen bg-[#FAF4EB] text-[#4A3C31] pb-10 md:ml-60 font-sans">
      
      {/* Header */}
      <header className="flex items-center px-6 py-6 sticky top-0 bg-[#FAF4EB]/90 backdrop-blur-md z-10">
        <button onClick={() => navigate(-1)} className="text-[#7A583E] hover:text-[#5C4532] transition-colors active:scale-95">
          <ArrowLeft size={24} strokeWidth={1.5} />
        </button>
        <h1 className="font-serif text-[22px] text-[#5C4532] font-medium tracking-wide ml-4">
          Checkout
        </h1>
      </header>

      <main className="px-6 md:px-10 max-w-md md:max-w-2xl mx-auto space-y-10">
        
        {/* Fulfillment */}
        <section>
          <h2 className="font-serif text-[26px] text-stone-900 mb-5">Fulfillment</h2>
          <div className="grid grid-cols-2 gap-4">
            {/* Delivery Option */}
            <button 
              onClick={() => setFulfillment('delivery')}
              className={`p-4 rounded-xl text-left transition-all ${
                fulfillment === 'delivery' 
                  ? 'bg-[#FAF0E6] border border-[#7A583E]' 
                  : 'bg-white border border-[#E8DCCB] opacity-80 hover:border-[#D1C7C0]'
              }`}
            >
              <Truck size={22} className={`${fulfillment === 'delivery' ? 'text-[#7A583E]' : 'text-stone-400'} mb-3`} strokeWidth={1.5} />
              <h3 className="font-medium text-[15px] text-stone-800 mb-1">Delivery</h3>
              <p className="text-[12px] text-stone-500">Estimated 30-45 mins</p>
            </button>
            
            {/* Pickup Option */}
            <button 
              onClick={() => setFulfillment('pickup')}
              className={`p-4 rounded-xl text-left transition-all ${
                fulfillment === 'pickup' 
                  ? 'bg-[#FAF0E6] border border-[#7A583E]' 
                  : 'bg-white border border-[#E8DCCB] opacity-80 hover:border-[#D1C7C0]'
              }`}
            >
              <Store size={22} className={`${fulfillment === 'pickup' ? 'text-[#7A583E]' : 'text-stone-400'} mb-3`} strokeWidth={1.5} />
              <h3 className="font-medium text-[15px] text-stone-800 mb-1">Pickup</h3>
              <p className="text-[12px] text-stone-500">Ready in 15 mins</p>
            </button>
          </div>

          {/* Delivery Address */}
          {fulfillment === 'delivery' && (
            <div className="bg-[#FFF8F0] rounded-xl p-5 mt-4 border border-[#F0E6D8]">
              <label className="block text-[12px] font-medium text-stone-700 mb-2">
                Delivery Address
              </label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Enter your street address"
                  className="w-full bg-transparent border border-[#E8DCCB] rounded-lg py-3 pl-4 pr-10 text-[14px] text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-[#7A583E] transition-colors"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-[#7A583E]">
                  <Edit3 size={18} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Payment Method */}
        <section>
          <h2 className="font-serif text-[26px] text-stone-900 mb-5">Payment Method</h2>
          <div className="bg-[#FFF8F0] rounded-xl p-5 border border-[#F0E6D8] space-y-4">
            
            {/* Saved Card */}
            <div className="flex items-center justify-between p-4 rounded-xl border border-[#E3D1C0] bg-[#FAF0E6] cursor-pointer hover:bg-[#F5E6D8] transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-7 bg-[#2A2421] rounded flex items-center justify-center">
                  <CreditCard size={14} className="text-[#E8DCCB]" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-stone-800 tracking-wider">
                    **** **** **** 4242
                  </p>
                  <p className="text-[11px] text-stone-500 uppercase tracking-widest mt-0.5">
                    EXPIRES 12/26
                  </p>
                </div>
              </div>
              <CheckCircle2 size={20} className="text-[#7A583E]" strokeWidth={1.5} />
            </div>

            {/* Add New */}
            <button className="w-full flex items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-[#DED4C8] hover:bg-[#FAF0E6] transition-colors text-[#5C4532]">
              <Plus size={16} strokeWidth={2} />
              <span className="text-[13px] font-medium">Add New Payment Method</span>
            </button>
          </div>
        </section>

        {/* Order Summary */}
        <section>
          <h2 className="font-serif text-[26px] text-stone-900 mb-5">Order Summary</h2>
          <div className="bg-[#FFF8F0] rounded-2xl p-6 border border-[#F0E6D8]">
            
            {/* Items */}
            <div className="space-y-4 mb-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-12 h-12 rounded-lg object-cover shadow-sm"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="text-[14px] font-medium text-stone-800">
                        {item.quantity > 1 ? `${item.quantity}x ` : ''}{item.name}
                      </h3>
                      <span className="text-[14px] text-stone-800 font-medium">
                        ₱{(item.priceNum * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    <p className="text-[12px] text-stone-500 mt-0.5 truncate">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E8DCCB] pt-5 space-y-3 mb-6">
              <div className="flex justify-between items-center text-[14px]">
                <span className="text-stone-600">Subtotal</span>
                <span className="text-stone-800">₱{subtotal.toFixed(2)}</span>
              </div>
              {fulfillment === 'delivery' && (
                <div className="flex justify-between items-center text-[14px]">
                  <span className="text-stone-600">Delivery Fee</span>
                  <span className="text-stone-800">₱{deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between items-center text-[14px]">
                <span className="text-stone-600">Tax</span>
                <span className="text-stone-800">₱{tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DED4C8] flex justify-between items-end mb-8">
              <span className="font-serif text-[24px] text-stone-900 leading-none">Total</span>
              <span className="font-serif text-[22px] text-[#7A583E] font-medium">₱{total.toFixed(2)}</span>
            </div>

            <button 
              onClick={handleConfirmOrder}
              disabled={items.length === 0}
              className="w-full bg-[#7A583E] text-white rounded-full py-4 flex items-center justify-center gap-2.5 hover:bg-[#684931] transition-colors active:scale-[0.98] shadow-sm mb-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="font-medium text-[12px] tracking-[0.1em]">CONFIRM ORDER</span>
              <Lock size={15} strokeWidth={2} />
            </button>

            <p className="text-center text-[11px] text-stone-500 leading-relaxed px-2">
              By clicking confirm, you agree to our terms of<br/>service and acknowledge that your order is final.<br/>
              <span className="italic font-serif text-[#A58872] mt-2 block text-[13px]">Savor the moment.</span>
            </p>
          </div>
        </section>

        {/* Footer */}
        <div className="pt-8 pb-4 flex items-center justify-center gap-2 text-[#A58872] opacity-80">
          <ShieldCheck size={14} strokeWidth={2} />
          <span className="text-[10px] tracking-[0.1em] font-medium">SECURE ENCRYPTED CHECKOUT</span>
        </div>

      </main>
    </div>
  );
}
