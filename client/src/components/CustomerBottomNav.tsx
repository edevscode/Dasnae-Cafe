import { Utensils, MessageCircle, Bell, ShoppingBag, User, type LucideIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type Tab = 'menu' | 'messages' | 'notification' | 'cart' | 'profile';

interface CustomerBottomNavProps {
  activeTab: Tab;
}

interface NavItem {
  tab: Tab;
  icon: LucideIcon;
  label: string;
  shortLabel: string;
  path: string;
}

const NAV_ITEMS: NavItem[] = [
  { tab: 'menu',         icon: Utensils,       label: 'Menu',          shortLabel: 'Menu',   path: '/menu'         },
  { tab: 'messages',     icon: MessageCircle,  label: 'Messages',      shortLabel: 'Msg',    path: '/messages'     },
  { tab: 'notification', icon: Bell,           label: 'Notifications', shortLabel: 'Notifs', path: '/notification' },
  { tab: 'cart',         icon: ShoppingBag,    label: 'Cart',          shortLabel: 'Cart',   path: '/cart'         },
  { tab: 'profile',      icon: User,           label: 'Profile',       shortLabel: 'Profile',path: '/profile'      },
];

export default function CustomerBottomNav({ activeTab }: CustomerBottomNavProps) {
  const navigate = useNavigate();

  return (
    <>
      {/* ── Desktop: Left Sidebar ── */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 h-screen w-60 bg-[#FAF4EB] border-r border-[#E3D1C0]/50 z-30 px-5 py-8">

        {/* Brand */}
        <div className="flex items-center gap-2.5 px-2 mb-10">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15 8C15 8 19 8 20 12C21 16 17 21 12 22C7 21 3 16 4 12C5 8 9 8 9 8L12 2Z" stroke="#7A583E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 22V12" stroke="#7A583E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 12C12 12 9 10 7 12" stroke="#7A583E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 12C12 12 15 10 17 12" stroke="#7A583E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="font-serif text-[18px] text-[#7A583E] font-medium tracking-wide">Dasnae Caffe</span>
        </div>

        {/* Nav Items */}
        <nav className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map(({ tab, icon: Icon, label, path }) => (
            <button
              key={tab}
              onClick={() => navigate(path)}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-colors text-left w-full ${
                activeTab === tab
                  ? 'bg-[#EBD8C8]/60 text-[#7A583E]'
                  : 'text-[#B0A49A] hover:text-[#7A583E] hover:bg-[#F0E8DC]/50'
              }`}
            >
              <Icon size={19} strokeWidth={activeTab === tab ? 2 : 1.5} />
              <span className={`text-[14px] ${activeTab === tab ? 'font-semibold' : 'font-medium'}`}>
                {label}
              </span>
              {activeTab === tab && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#7A583E]" />
              )}
            </button>
          ))}
        </nav>

        <p className="text-[10px] tracking-[0.1em] text-[#C0B4AB] uppercase px-2">
          © 2024 Dasnae Caffe
        </p>
      </aside>

      {/* ── Mobile: Bottom Bar ── */}
      <nav className="md:hidden fixed bottom-0 w-full bg-[#FAF4EB]/90 backdrop-blur-lg border-t border-[#E3D1C0]/50 px-6 py-4 z-30">
        <div className="max-w-md mx-auto flex justify-between items-center">
          {NAV_ITEMS.map(({ tab, icon: Icon, shortLabel, path }) => (
            <button
              key={tab}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-1.5 transition-colors ${
                activeTab === tab ? 'text-[#7A583E]' : 'text-[#C0B4AB] hover:text-[#7A583E]'
              }`}
            >
              <div className={activeTab === tab ? 'bg-[#EBD8C8]/50 p-2.5 rounded-full -mt-2' : ''}>
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <span className={`text-[9px] uppercase tracking-wider ${activeTab === tab ? 'font-bold' : 'font-medium'}`}>
                {shortLabel}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
}
