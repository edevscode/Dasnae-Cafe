import React, { useState, useEffect, useRef } from 'react';
import { Plus } from 'lucide-react';
import CustomerBottomNav from '../../components/CustomerBottomNav';
import CustomerHeader from '../../components/CustomerHeader';

const ALL_PRODUCTS = [
  // COFFEE
  { id: 1, category: 'Coffee', name: 'Roast Caramel Latte', price: '₱160', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=80', description: 'Notes of toasted sugar.' },
  { id: 2, category: 'Coffee', name: 'Midnight Onyx', price: '₱140', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80', description: 'Dark chocolate and smoke.' },
  { id: 3, category: 'Coffee', name: 'Ethereal Cold Brew', price: '₱170', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80', description: 'Light, floral body.' },
  { id: 4, category: 'Coffee', name: 'Vanilla Macchiato', price: '₱165', image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=500&q=80', description: 'Real vanilla bean syrup.' },
  { id: 5, category: 'Coffee', name: 'Hazelnut Cortado', price: '₱150', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80', description: 'Espresso and steamed milk.' },
  { id: 6, category: 'Coffee', name: 'Mocha Drizzle', price: '₱180', image: 'https://images.unsplash.com/photo-1576686271442-c10befe0b77c?auto=format&fit=crop&w=500&q=80', description: 'Rich cocoa layered espresso.' },
  { id: 7, category: 'Coffee', name: 'Classic Cappuccino', price: '₱140', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=500&q=80', description: 'Traditional Italian style.' },
  { id: 8, category: 'Coffee', name: 'Iced Maple Pecan', price: '₱185', image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=500&q=80', description: 'Sweet maple and nutty pecan.' },
  { id: 9, category: 'Coffee', name: 'Flat White', price: '₱145', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=80', description: 'Micro-foamed milk.' },
  { id: 10, category: 'Coffee', name: 'Espresso Romano', price: '₱120', image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=500&q=80', description: 'Single shot with lemon.' },

  // TEA
  { id: 11, category: 'Tea', name: 'Matcha Haze', price: '₱175', image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=500&q=80', description: 'Ceremonial matcha with oat.' },
  { id: 12, category: 'Tea', name: 'Petal & Stem', price: '₱150', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=500&q=80', description: 'White tea with hibiscus.' },
  { id: 13, category: 'Tea', name: 'Earl Grey Lavender', price: '₱155', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80', description: 'Steeped with lavender.' },
  { id: 14, category: 'Tea', name: 'Citrus Ginger Glow', price: '₱150', image: 'https://images.unsplash.com/photo-1571934811356-5cc50965318a?auto=format&fit=crop&w=500&q=80', description: 'Bright citrus with ginger.' },
  { id: 15, category: 'Tea', name: 'Iced Peach Oolong', price: '₱170', image: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=500&q=80', description: 'Refreshing oolong and peach.' },
  { id: 16, category: 'Tea', name: 'Jasmine Pearl', price: '₱165', image: 'https://images.unsplash.com/photo-1563822249548-9a72b6353cd1?auto=format&fit=crop&w=500&q=80', description: 'Hand-rolled jasmine pearls.' },

  // PASTRIES
  { id: 17, category: 'Pastries', name: 'Golden Croissant', price: '₱120', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80', description: 'Butter-laminated and crisp.' },
  { id: 18, category: 'Pastries', name: 'Berry Tart', price: '₱190', image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=500&q=80', description: 'Market-fresh berries on crumb.' },
  { id: 19, category: 'Pastries', name: 'Almond Biscotti', price: '₱85', image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=500&q=80', description: 'Twice-baked almond perfection.' },
  { id: 20, category: 'Pastries', name: 'Lemon Scone', price: '₱110', image: 'https://images.unsplash.com/photo-1621236378699-8597fa607e15?auto=format&fit=crop&w=500&q=80', description: 'Zesty lemon icing.' },
  { id: 21, category: 'Pastries', name: 'Chocolate Babka', price: '₱145', image: 'https://images.unsplash.com/photo-1609101037320-c7ba8d30e014?auto=format&fit=crop&w=500&q=80', description: 'Rich chocolate in brioche.' },
  { id: 22, category: 'Pastries', name: 'Cardamom Knot', price: '₱130', image: 'https://images.unsplash.com/photo-1624371414361-e670edf4898d?auto=format&fit=crop&w=500&q=80', description: 'Swedish-inspired sweet dough.' }
];

const CATEGORIES = ['All', 'Coffee', 'Tea', 'Pastries'];
const ITEMS_PER_PAGE = 10;

export default function CustomerMenu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = ALL_PRODUCTS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleCategoryClick = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(ITEMS_PER_PAGE); // Reset pagination on category change
    setIsFilterOpen(false); // Close modal on selection
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + ITEMS_PER_PAGE);
  };

  const observerTarget = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore) {
          handleLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [hasMore]);

  const handleAddToCart = (e: React.MouseEvent, product: typeof ALL_PRODUCTS[number]) => {
    e.stopPropagation();
    const cartStr = localStorage.getItem('cartItems');
    const cart: (typeof ALL_PRODUCTS[number] & { quantity: number })[] = cartStr ? JSON.parse(cartStr) : [];

    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cart));
  };

  return (
    <div className="min-h-screen bg-[#FAF4EB] text-[#4A3C31] pb-28 md:pb-10 md:ml-60 relative font-sans">
      
      {/* Top Navigation */}
      <CustomerHeader 
        onFilterClick={() => setIsFilterOpen(true)} 
        onSearchClick={() => {
          setIsSearchOpen(!isSearchOpen);
          if (isSearchOpen) setSearchQuery(''); // Clear search when closing
        }}
      />

      {/* Main Content */}
      <main className="px-6 md:px-10 max-w-md md:max-w-5xl mx-auto">
        
        {/* Search Bar */}
        {isSearchOpen && (
          <div className="mt-4 mb-2 animate-in slide-in-from-top-4 duration-200">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scents and flavors..."
              className="w-full bg-white border border-[#E8DCCB] rounded-full py-3 px-5 text-[14px] text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-[#7A583E] shadow-sm transition-colors"
              autoFocus
            />
          </div>
        )}

        {/* Header Text */}
        <div className="text-center mt-6 mb-8">
          <h1 className="font-serif text-[38px] leading-tight text-stone-900 mb-4">
            Our Scents & <br /> Flavors
          </h1>
          <p className="text-[13px] leading-relaxed text-stone-600 font-medium italic px-4">
            Curated rituals for the intentional soul.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {visibleProducts.map((item) => (
            <div key={item.id} className="group cursor-pointer flex flex-col bg-white rounded-2xl overflow-hidden border border-[#E8DCCB] shadow-sm pb-3">
              
              {/* Image */}
              <div className="relative aspect-square w-full overflow-hidden bg-[#FAF0E6]">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button 
                  onClick={(e) => handleAddToCart(e, item)}
                  className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-[#FAF4EB]/90 backdrop-blur text-[#7A583E] flex items-center justify-center shadow-sm hover:bg-[#7A583E] hover:text-white transition-colors"
                >
                  <Plus size={16} strokeWidth={2.5} />
                </button>
              </div>

              {/* Details */}
              <div className="px-3 pt-3 flex flex-col flex-1">
                <h3 className="font-serif text-[14px] text-stone-800 leading-tight mb-1 truncate">
                  {item.name}
                </h3>
                <p className="text-[11px] text-stone-500 leading-snug line-clamp-2 mb-2 flex-1">
                  {item.description}
                </p>
                <div className="flex justify-between items-center mt-auto pt-2 border-t border-[#F0E6D8]">
                  <span className="text-[13px] text-stone-800 font-semibold">
                    {item.price}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Infinite Scroll Observer Target */}
        <div ref={observerTarget} className="h-4 mt-4 w-full"></div>

        {/* Loading Indicator */}
        {hasMore && (
          <div className="mt-6 text-center">
            <span className="font-serif text-[14px] text-[#A58872] italic opacity-70 animate-pulse">
              brewing more...
            </span>
          </div>
        )}
        
        {!hasMore && visibleProducts.length > 0 && (
          <div className="mt-10 text-center">
             <p className="font-serif text-[14px] text-[#A58872] italic">
               You've seen everything we offer.
             </p>
          </div>
        )}

      </main>

      {/* Bottom Navigation */}
      <CustomerBottomNav activeTab="menu" />

      {/* Filter Dropdown */}
      {isFilterOpen && (
        <>
          {/* Invisible backdrop to close on click outside */}
          <div className="fixed inset-0 z-40" onClick={() => setIsFilterOpen(false)}></div>
          
          <div className="absolute top-[72px] right-6 md:right-10 z-50 w-48 bg-white rounded-2xl shadow-xl border border-[#E8DCCB] animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
            <div className="py-2">
              {CATEGORIES.map(category => (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className="w-full px-5 py-3 flex justify-between items-center hover:bg-[#FAF4EB] transition-colors text-left"
                >
                  <span className={`text-[14px] font-medium transition-colors ${
                    activeCategory === category ? 'text-[#7A583E]' : 'text-stone-600'
                  }`}>
                    {category}
                  </span>
                  {activeCategory === category && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#7A583E]"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

    </div>
  );
}
