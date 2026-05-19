import { Utensils, MessageCircle, Bell, ShoppingBag, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type Tab = 'menu' | 'messages' | 'notification' | 'cart' | 'profile';

interface CustomerBottomNavProps {
  activeTab: Tab;
}

export default function CustomerBottomNav({ activeTab }: CustomerBottomNavProps) {
  const navigate = useNavigate();

  const getButtonClass = (tab: Tab) => {
    return `flex flex-col items-center gap-1.5 transition-colors ${
      activeTab === tab ? 'text-[#7A583E]' : 'text-[#C0B4AB] hover:text-[#7A583E]'
    }`;
  };

  const getIconContainerClass = (tab: Tab) => {
    return activeTab === tab ? 'bg-[#EBD8C8]/50 p-2.5 rounded-full -mt-2' : '';
  };

  const getTextClass = (tab: Tab) => {
    return `text-[9px] uppercase tracking-wider ${
      activeTab === tab ? 'font-bold' : 'font-medium'
    }`;
  };

  return (
    <nav className="fixed bottom-0 w-full bg-[#FAF4EB]/90 backdrop-blur-lg border-t border-[#E3D1C0]/50 px-6 py-4 z-30">
      <div className="max-w-md mx-auto flex justify-between items-center">
        
        <button onClick={() => navigate('/menu')} className={getButtonClass('menu')}>
          <div className={getIconContainerClass('menu')}>
            <Utensils size={22} strokeWidth={1.5} />
          </div>
          <span className={getTextClass('menu')}>Menu</span>
        </button>

        <button onClick={() => navigate('/messages')} className={getButtonClass('messages')}>
          <div className={getIconContainerClass('messages')}>
            <MessageCircle size={22} strokeWidth={1.5} />
          </div>
          <span className={getTextClass('messages')}>Msg</span>
        </button>

        <button onClick={() => navigate('/notification')} className={getButtonClass('notification')}>
          <div className={getIconContainerClass('notification')}>
            <Bell size={22} strokeWidth={1.5} />
          </div>
          <span className={getTextClass('notification')}>Notifs</span>
        </button>

        <button onClick={() => navigate('/cart')} className={getButtonClass('cart')}>
          <div className={getIconContainerClass('cart')}>
            <ShoppingBag size={22} strokeWidth={1.5} />
          </div>
          <span className={getTextClass('cart')}>Cart</span>
        </button>

        <button onClick={() => navigate('/profile')} className={getButtonClass('profile')}>
          <div className={getIconContainerClass('profile')}>
            <User size={22} strokeWidth={1.5} />
          </div>
          <span className={getTextClass('profile')}>Profile</span>
        </button>

      </div>
    </nav>
  );
}
