import React, { useEffect } from 'react';
import { 
  User, 
  CreditCard, 
  Bell, 
  LogOut, 
  ChevronRight, 
  Coffee, 
  Sparkles 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CustomerBottomNav from '../../components/CustomerBottomNav';

interface User {
  name: string;
  email: string;
  password: string;
}

export default function CustomerProfile() {
  const navigate = useNavigate();
  const [user] = React.useState<User | null>(() => {
    const stored = localStorage.getItem('currentUser');
    return stored ? (JSON.parse(stored) as User) : null;
  });

  useEffect(() => {
    if (!user) navigate('/login');
  }, [navigate, user]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  if (!user) return null; // or a loading spinner

  return (
    <div className="min-h-screen bg-[#FAF4EB] text-[#4A3C31] pb-28 md:pb-10 md:ml-60 font-sans">
      
      <main className="px-6 md:px-10 max-w-md md:max-w-2xl mx-auto space-y-8 pt-6">
        
        {/* Hero Section */}
        <section className="text-center pt-2 pb-4">
          <div className="w-[100px] h-[100px] mx-auto rounded-full flex items-center justify-center font-serif text-[40px] font-medium border-2 border-white shadow-md bg-[#EBD8C8] text-[#7A583E] mb-4">
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <h1 className="font-serif text-[26px] text-stone-900 mb-1.5">
            Welcome back, {user.name ? user.name.split(' ')[0] : 'Guest'}
          </h1>
          <p className="text-[13px] text-stone-500 italic">
            Savoring the quiet moments since June 2023
          </p>
        </section>

        {/* Loyalty Points */}
        <section className="bg-[#FAF0E6] rounded-2xl p-6 relative overflow-hidden border border-[#F0E6D8]">
          {/* Background decorative graphic */}
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
            <svg width="140" height="140" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C12 22 4 16 4 10C4 5.58172 7.58172 2 12 2C16.4183 2 20 5.58172 20 10C20 16 12 22 12 22Z" />
            </svg>
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C12 22 4 16 4 10C4 5.58172 7.58172 2 12 2C16.4183 2 20 5.58172 20 10C20 16 12 22 12 22Z" stroke="#7A583E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h2 className="font-serif text-[16px] text-[#7A583E] font-medium">
                  Loyalty Points
                </h2>
              </div>
            </div>
            
            <div className="flex items-baseline gap-2 mb-3">
              <span className="font-serif text-[36px] text-stone-900 leading-none">840</span>
              <span className="text-[13px] text-stone-600">points</span>
              <span className="text-[9px] font-bold text-[#A58872] tracking-[0.1em] ml-auto uppercase pt-2">
                160 TO NEXT REWARD
              </span>
            </div>

            {/* Progress Bar */}
            <div className="h-2 w-full bg-[#E8DCCB] rounded-full mb-5 overflow-hidden">
              <div className="h-full bg-[#7A583E] rounded-full" style={{ width: '84%' }}></div>
            </div>

            <button className="w-full bg-[#7A583E] text-white rounded-full py-3.5 text-[13px] font-medium mb-5 hover:bg-[#684931] transition-colors shadow-sm">
              Redeem Reward
            </button>

            <p className="text-[12px] text-stone-600 leading-relaxed pr-8">
              You're just a few cups away from a complimentary <strong className="font-medium text-stone-800">Botanical Cold Brew</strong>.
            </p>
          </div>
        </section>

        {/* Memories Created */}
        <section className="bg-[#FAF0E6] rounded-2xl p-6 text-center border border-[#F0E6D8]">
          <div className="flex justify-center mb-3">
            <Sparkles size={20} className="text-[#7A583E]" strokeWidth={1.5} />
          </div>
          <h3 className="text-[10px] font-bold text-[#A58872] tracking-[0.15em] mb-2.5 uppercase">
            Memories Created
          </h3>
          <div className="font-serif text-[36px] text-stone-900 leading-none mb-2">
            42
          </div>
          <p className="text-[12px] text-stone-500">
            Visits to Dasnae Caffe
          </p>
        </section>

        {/* My Favorite Scents */}
        <section>
          <div className="flex justify-between items-baseline mb-5">
            <h2 className="font-serif text-[22px] text-stone-900">
              My Favorite Scents
            </h2>
            <button className="text-[11px] font-medium text-[#A58872] hover:text-[#7A583E] transition-colors">
              View All History
            </button>
          </div>
          
          <div className="space-y-3">
            {/* Item 1 */}
            <div className="bg-white rounded-xl p-5 border border-[#E8DCCB] relative">
              <span className="absolute top-5 right-5 text-[9px] font-bold text-[#A58872] uppercase tracking-wider bg-[#FAF0E6] px-2 py-1 rounded-sm">
                Last Week
              </span>
              <div className="w-10 h-10 rounded-lg bg-[#FAF0E6] flex items-center justify-center mb-4 text-[#7A583E]">
                <Coffee size={18} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-[17px] text-stone-900 mb-1">Velvet Oat Latte</h3>
              <p className="text-[12px] text-stone-500 mb-4">Notes of hazelnut and raw honey</p>
              <div className="flex gap-2">
                <span className="text-[9px] font-medium text-[#7A583E] bg-[#FAF0E6] px-2.5 py-1 rounded uppercase tracking-wider">Creamy</span>
                <span className="text-[9px] font-medium text-[#7A583E] bg-[#FAF0E6] px-2.5 py-1 rounded uppercase tracking-wider">Warm</span>
              </div>
            </div>

            {/* Item 2 */}
            <div className="bg-white rounded-xl p-5 border border-[#E8DCCB] relative">
              <span className="absolute top-5 right-5 text-[9px] font-bold text-[#A58872] uppercase tracking-wider">
                July 12
              </span>
              <div className="w-10 h-10 rounded-lg bg-[#FAF0E6] flex items-center justify-center mb-4 text-[#7A583E]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L14.4 7.6L20 8.4L16 12.4L17.2 18L12 15L6.8 18L8 12.4L4 8.4L9.6 7.6L12 2Z" />
                </svg>
              </div>
              <h3 className="font-serif text-[17px] text-stone-900 mb-1">Lavender Haze Tea</h3>
              <p className="text-[12px] text-stone-500 mb-4">Infused with wild petals and citrus peel</p>
              <div className="flex gap-2">
                <span className="text-[9px] font-medium text-[#7A583E] bg-[#FAF0E6] px-2.5 py-1 rounded uppercase tracking-wider">Floral</span>
                <span className="text-[9px] font-medium text-[#7A583E] bg-[#FAF0E6] px-2.5 py-1 rounded uppercase tracking-wider">Calm</span>
              </div>
            </div>

            {/* Item 3 */}
            <div className="bg-white rounded-xl p-5 border border-[#E8DCCB] relative">
              <span className="absolute top-5 right-5 text-[9px] font-bold text-[#A58872] uppercase tracking-wider">
                June 28
              </span>
              <div className="w-10 h-10 rounded-lg bg-[#FAF0E6] flex items-center justify-center mb-4 text-[#7A583E]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 12C12 12 16 12 18 10C20 8 20 4 20 4C20 4 16 4 14 6C12 8 12 12 12 12Z"/>
                  <path d="M12 12C12 12 8 12 6 10C4 8 4 4 4 4C4 4 8 4 10 6C12 8 12 12 12 12Z"/>
                  <path d="M12 12V20"/>
                  <path d="M8 20H16"/>
                </svg>
              </div>
              <h3 className="font-serif text-[17px] text-stone-900 mb-1">Pistachio Rose Tart</h3>
              <p className="text-[12px] text-stone-500 mb-4">Buttery crust with crushed nuts</p>
              <div className="flex gap-2">
                <span className="text-[9px] font-medium text-[#7A583E] bg-[#FAF0E6] px-2.5 py-1 rounded uppercase tracking-wider">Sweet</span>
                <span className="text-[9px] font-medium text-[#7A583E] bg-[#FAF0E6] px-2.5 py-1 rounded uppercase tracking-wider">Earthy</span>
              </div>
            </div>
          </div>
        </section>

        {/* Account Settings */}
        <section className="bg-white rounded-3xl p-6 border border-[#E8DCCB] shadow-sm">
          <h2 className="font-serif text-[19px] text-stone-900 mb-5 px-1">
            Account Settings
          </h2>
          
          <div className="space-y-2">
            <button className="w-full flex items-center p-3 hover:bg-[#FAF4EB] rounded-xl transition-colors text-left group">
              <User size={18} className="text-stone-400 group-hover:text-[#7A583E] mr-4" strokeWidth={1.5} />
              <div className="flex-1">
                <h3 className="text-[14px] font-medium text-stone-800">Personal Information</h3>
                <p className="text-[12px] text-stone-500 mt-0.5">Name, email, and phone number</p>
              </div>
              <ChevronRight size={16} className="text-stone-300" />
            </button>
            
            <button className="w-full flex items-center p-3 hover:bg-[#FAF4EB] rounded-xl transition-colors text-left group">
              <CreditCard size={18} className="text-stone-400 group-hover:text-[#7A583E] mr-4" strokeWidth={1.5} />
              <div className="flex-1">
                <h3 className="text-[14px] font-medium text-stone-800">Payment Methods</h3>
                <p className="text-[12px] text-stone-500 mt-0.5">Manage cards and digital wallets</p>
              </div>
              <ChevronRight size={16} className="text-stone-300" />
            </button>
            
            <button className="w-full flex items-center p-3 hover:bg-[#FAF4EB] rounded-xl transition-colors text-left group">
              <Bell size={18} className="text-stone-400 group-hover:text-[#7A583E] mr-4" strokeWidth={1.5} />
              <div className="flex-1">
                <h3 className="text-[14px] font-medium text-stone-800">Preferences</h3>
                <p className="text-[12px] text-stone-500 mt-0.5">Notification and dietary preferences</p>
              </div>
              <ChevronRight size={16} className="text-stone-300" />
            </button>

            <div className="h-px w-full bg-[#F0E6D8] my-3"></div>

            <button 
              onClick={handleLogout}
              className="w-full flex items-center p-3 hover:bg-[#FEF2F2] rounded-xl transition-colors text-left group"
            >
              <LogOut size={18} className="text-[#D94F4F] mr-4" strokeWidth={1.5} />
              <div className="flex-1">
                <h3 className="text-[14px] font-medium text-[#D94F4F]">Sign Out</h3>
              </div>
            </button>
          </div>
        </section>

      </main>

      {/* Bottom Navigation */}
      <CustomerBottomNav activeTab="profile" />

    </div>
  );
}
