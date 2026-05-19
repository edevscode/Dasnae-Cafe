import React from 'react';
import { Gift, Coffee, Leaf, Calendar, Bell, Sprout } from 'lucide-react';
import CustomerBottomNav from '../../components/CustomerBottomNav';

const NOTIFICATIONS = [
  {
    id: 1,
    group: 'TODAY',
    iconType: 'reward',
    title: 'A gift for your loyalty',
    time: '2h ago',
    description: "You've reached your 10th stamp. Your next hand-poured brew is on the house, an intentional moment just for you.",
    tag: 'LOYALTY REWARD'
  },
  {
    id: 2,
    group: 'TODAY',
    iconType: 'product',
    title: 'The Solstice Roast has arrived',
    time: '5h ago',
    description: "Notes of orange blossom and wild honey. This season's limited roast is a delicate reflection of our botanical gardens.",
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80',
    tag: 'SEASONAL BREW'
  },
  {
    id: 3,
    group: 'YESTERDAY',
    iconType: 'order',
    title: 'Your order is simmering',
    time: 'Yesterday',
    description: "The beans for your 'Morning Mist' blend are being expertly ground. We will let you know once they are ready for collection.",
    tag: 'ORDER STATUS'
  },
  {
    id: 4,
    group: 'YESTERDAY',
    iconType: 'event',
    title: 'Workshop: The Art of Silence',
    time: 'Yesterday',
    description: "Join us this Sunday for a mindful brewing session. A few seats remain at the shared ceramic table.",
    tag: 'UPCOMING EVENT'
  }
];

export default function CustomerNotification() {
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'reward': return <Gift size={18} strokeWidth={1.5} />;
      case 'product': return <Coffee size={18} strokeWidth={1.5} />;
      case 'order': return <Leaf size={18} strokeWidth={1.5} />;
      case 'event': return <Calendar size={18} strokeWidth={1.5} />;
      default: return <Bell size={18} strokeWidth={1.5} />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type) {
      case 'reward': return 'bg-[#EBD8C8] text-[#7A583E]';
      case 'product': return 'bg-[#8D6346] text-white';
      case 'order': return 'bg-[#E3DCD5] text-[#5C4532]';
      case 'event': return 'bg-[#F0E1D2] text-[#7A583E]';
      default: return 'bg-[#EBD8C8] text-[#7A583E]';
    }
  };

  // Group notifications
  const grouped = NOTIFICATIONS.reduce((acc, curr) => {
    if (!acc[curr.group]) {
      acc[curr.group] = [];
    }
    acc[curr.group].push(curr);
    return acc;
  }, {} as Record<string, typeof NOTIFICATIONS>);

  return (
    <div className="min-h-screen bg-[#FAF4EB] text-[#4A3C31] pb-28 md:pb-10 md:ml-60 font-sans">
      
      <main className="px-6 md:px-10 max-w-md md:max-w-2xl mx-auto pt-6">
        
        {/* Page Title */}
        <div className="mb-10">
          <h1 className="font-serif text-[34px] text-stone-900 mb-3">
            Gentle Reminders
          </h1>
          <p className="text-[14px] text-stone-600 leading-relaxed pr-4 font-light">
            A quiet space for your updates, rewards, and the whispers of new coffee adventures.
          </p>
        </div>

        {/* Notifications List */}
        <div className="space-y-8">
          {Object.entries(grouped).map(([group, items]) => (
            <div key={group}>
              
              {/* Group Header */}
              <div className="flex items-center mb-6">
                <span className="text-[10px] uppercase tracking-[0.15em] text-stone-500 font-semibold mr-4">
                  {group}
                </span>
                <div className="flex-1 h-px bg-[#E8DCCB]"></div>
              </div>

              {/* Group Items */}
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="bg-[#FFF8F0] rounded-[20px] p-6 shadow-sm border border-[#F3E8DB]">
                    
                    <div className="flex gap-4">
                      {/* Icon */}
                      <div className={`w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center ${getIconBg(item.iconType)}`}>
                        {getIcon(item.iconType)}
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 pt-0.5">
                        <div className="flex justify-between items-start mb-1.5">
                          <h3 className="font-serif text-[18px] text-stone-800 leading-tight pr-4">
                            {item.title}
                          </h3>
                          <span className="text-[11px] text-stone-500 flex-shrink-0 text-right mt-1">
                            {item.time.split(' ').map((word, i) => (
                              <React.Fragment key={i}>
                                {word}<br/>
                              </React.Fragment>
                            ))}
                          </span>
                        </div>
                        
                        <p className="text-[13px] text-stone-600 leading-relaxed mb-4">
                          {item.description}
                        </p>
                        
                        {item.image && (
                          <div className="w-full h-32 rounded-xl overflow-hidden mb-4">
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                          </div>
                        )}
                        
                        <div className="inline-block px-3 py-1 bg-[#EBE0D3] rounded-full">
                          <span className="text-[9px] uppercase tracking-[0.1em] text-[#7A583E] font-bold">
                            {item.tag}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-14 mb-6 flex flex-col items-center opacity-60">
          <div className="text-[#A58872] mb-3">
            <Sprout size={32} strokeWidth={1.5} />
          </div>
          <p className="font-serif text-[17px] text-[#A58872] italic">
            No more whispers for now.
          </p>
        </div>

      </main>

      <CustomerBottomNav activeTab="notification" />
      
    </div>
  );
}
