import { useState } from 'react';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CustomerBottomNav from '../../components/CustomerBottomNav';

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

export default function CustomerCart() {
  const navigate = useNavigate();
  const [items, setItems] = useState<CartItem[]>(parseCartItems);
  const [notes, setNotes] = useState("");

  const saveCart = (newItems: CartItem[]) => {
    setItems(newItems);
    localStorage.setItem('cartItems', JSON.stringify(newItems));
  };

  const updateQuantity = (id: number, delta: number) => {
    saveCart(items.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    saveCart(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.priceNum * item.quantity), 0);
  const serviceAndTax = items.length > 0 ? 50.00 : 0; 
  const total = subtotal + serviceAndTax;

  return (
    <div className="min-h-screen bg-[#FAF4EB] text-[#4A3C31] pb-28 md:pb-10 md:ml-60 font-sans">
      
      <main className="px-6 md:px-10 max-w-md md:max-w-2xl mx-auto pt-6">
        
        {/* Cart Items */}
        <div className="space-y-8 mb-10">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4">
              {/* Image */}
              <div className="w-[88px] h-[88px] flex-shrink-0 rounded-xl overflow-hidden shadow-sm">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Details */}
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-serif text-[18px] text-stone-800 font-medium leading-tight pr-2 truncate">
                    {item.name}
                  </h3>
                  <span className="font-serif text-[17px] text-[#7A583E] font-medium whitespace-nowrap">
                    ₱{item.priceNum.toFixed(2)}
                  </span>
                </div>
                <p className="text-[13px] leading-snug text-stone-500 mb-3 line-clamp-2">
                  {item.description}
                </p>
                
                {/* Actions */}
                <div className="flex items-center gap-4">
                  {/* Quantity Pill */}
                  <div className="flex items-center gap-4 px-3 py-1.5 rounded-full border border-[#E3D1C0] bg-white/50">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="text-stone-400 hover:text-stone-700 active:scale-95 transition-transform"
                    >
                      <Minus size={14} strokeWidth={2} />
                    </button>
                    <span className="text-[13px] font-medium w-3 text-center text-stone-700">
                      {item.quantity}
                    </span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="text-stone-400 hover:text-stone-700 active:scale-95 transition-transform"
                    >
                      <Plus size={14} strokeWidth={2} />
                    </button>
                  </div>
                  
                  {/* Delete Button */}
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="text-stone-400 hover:text-[#D94F4F] transition-colors p-1"
                  >
                    <Trash2 size={16} strokeWidth={2} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="text-center py-10 text-stone-500 italic">
              Your cart is empty. Let's brew something special.
            </div>
          )}
        </div>

        {/* Notes for Dasnae */}
        <div className="bg-[#FFF8F0] rounded-2xl p-6 mb-8 border border-[#F0E6D8]">
          <div className="flex items-center gap-2 mb-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6h16M4 12h10M4 18h7" stroke="#7A583E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14.5 16.5l2.5-2.5 4 4-2.5 2.5-4-4z" stroke="#7A583E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14.5 16.5L13 21l4.5-1.5" stroke="#7A583E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h2 className="font-serif text-[19px] text-[#7A583E] font-medium">
              Notes for Dasnae
            </h2>
          </div>
          <p className="text-[13px] text-stone-600 mb-4 leading-relaxed pr-4">
            Dasnae personally reviews special requests to ensure your moment is exactly as you imagined.
          </p>
          <textarea 
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share any dietary preferences or special requests here..."
            className="w-full bg-transparent border border-[#E8DCCB] rounded-lg p-3 text-[13px] text-stone-700 placeholder:text-stone-400 focus:outline-none focus:border-[#7A583E] transition-colors resize-none h-24"
          />
        </div>

        {/* Order Summary */}
        <div className="bg-[#EFE8DF] rounded-2xl p-6">
          <div className="space-y-3 mb-6">
            <div className="flex justify-between items-center text-[14px]">
              <span className="text-stone-600">Subtotal</span>
              <span className="font-serif text-[16px] text-stone-800 font-medium">₱{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center text-[14px]">
              <span className="text-stone-600">Service &amp; Tax</span>
              <span className="font-serif text-[16px] text-stone-800 font-medium">₱{serviceAndTax.toFixed(2)}</span>
            </div>
            <div className="pt-3 border-t border-[#DED4C8] flex justify-between items-end">
              <span className="font-serif text-[28px] text-stone-900 leading-none">Total</span>
              <span className="font-serif text-[24px] text-[#7A583E] font-medium">₱{total.toFixed(2)}</span>
            </div>
          </div>

          <button 
            onClick={() => navigate('/checkout')}
            disabled={items.length === 0}
            className="w-full bg-[#7A583E] text-white rounded-full py-4 flex items-center justify-center gap-2 hover:bg-[#684931] transition-colors active:scale-[0.98] shadow-sm mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="font-medium text-[15px]">Proceed to Checkout</span>
            <ArrowRight size={18} strokeWidth={2} />
          </button>

          <p className="text-center text-[11px] text-stone-500 italic tracking-wide">
            Your selection will be prepared with<br/>care upon arrival.
          </p>

          <div className="flex justify-center mt-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-40">
              <path d="M12 22C12 22 4 16 4 10C4 5.58172 7.58172 2 12 2C16.4183 2 20 5.58172 20 10C20 16 12 22 12 22Z" stroke="#7A583E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 22V12" stroke="#7A583E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 12C12 12 9 10 7 12" stroke="#7A583E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

      </main>

      {/* Bottom Navigation */}
      <CustomerBottomNav activeTab="cart" />

    </div>
  );
}
