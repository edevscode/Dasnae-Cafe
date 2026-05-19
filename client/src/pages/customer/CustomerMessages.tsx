import { Search } from 'lucide-react';
import CustomerBottomNav from '../../components/CustomerBottomNav';

const MESSAGES = [
  {
    id: 1,
    sender: 'Dasnae',
    color: 'bg-[#EBD8C8] text-[#7A583E]',
    lastMessage: 'Your Morning Mist blend is perfectly ground and ready for collection.',
    time: '10:42 AM',
    unread: 2,
    isOnline: true,
  },
  {
    id: 2,
    sender: 'Support',
    color: 'bg-[#E3DCD5] text-[#5C4532]',
    lastMessage: 'Thank you for your inquiry about our seasonal beans. They will be back in stock next week.',
    time: 'Yesterday',
    unread: 0,
    isOnline: false,
  }
];

export default function CustomerMessages() {
  return (
    <div className="min-h-screen bg-[#FAF4EB] text-[#4A3C31] pb-28 md:pb-10 md:ml-60 font-sans">
      
      <main className="px-6 md:px-10 max-w-md md:max-w-2xl mx-auto pt-6">
        
        {/* Search Bar */}
        <div className="relative mb-8 mt-2">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-[#A58872]">
            <Search size={18} strokeWidth={2} />
          </div>
          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full bg-[#FFF8F0] border border-[#E8DCCB] rounded-2xl py-3.5 pl-11 pr-4 text-[14px] text-stone-700 placeholder:text-[#C0B4AB] focus:outline-none focus:border-[#7A583E] transition-colors shadow-sm"
          />
        </div>

        {/* Messages List */}
        <div className="space-y-4">
          {MESSAGES.map((msg) => (
            <button 
              key={msg.id} 
              className="w-full bg-white rounded-[20px] p-4 flex items-center gap-4 shadow-sm border border-[#E8DCCB] hover:bg-[#FAF4EB] transition-colors text-left relative group"
            >
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center font-serif text-[22px] font-medium border border-white shadow-sm ${msg.color}`}>
                  {msg.sender.charAt(0)}
                </div>
                {msg.isOnline && (
                  <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-[#4CAF50] rounded-full border-2 border-white"></div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className={`font-serif text-[17px] truncate pr-2 ${msg.unread > 0 ? 'text-stone-900 font-semibold' : 'text-stone-800'}`}>
                    {msg.sender}
                  </h3>
                  <span className={`text-[11px] flex-shrink-0 ${msg.unread > 0 ? 'text-[#7A583E] font-medium' : 'text-stone-500'}`}>
                    {msg.time}
                  </span>
                </div>
                <p className={`text-[13px] truncate pr-6 ${msg.unread > 0 ? 'text-stone-800 font-medium' : 'text-stone-500'}`}>
                  {msg.lastMessage}
                </p>
              </div>

              {/* Unread Badge */}
              {msg.unread > 0 && (
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 bg-[#D94F4F] rounded-full flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
                  {msg.unread}
                </div>
              )}
            </button>
          ))}
        </div>

      </main>

      <CustomerBottomNav activeTab="messages" />
      
    </div>
  );
}
