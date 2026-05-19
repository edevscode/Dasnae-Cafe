import { Search, ListFilter } from 'lucide-react';

interface CustomerHeaderProps {
  title?: string;
  onFilterClick?: () => void;
  onSearchClick?: () => void;
}

export default function CustomerHeader({ title = "Dasnae Caffe", onFilterClick, onSearchClick }: CustomerHeaderProps) {
  return (
    <header className="flex justify-between items-center px-6 md:px-10 py-5 sticky top-0 bg-[#FAF4EB]/90 backdrop-blur-md z-10">
      
      {/* Search Icon */}
      <button 
        onClick={onSearchClick}
        className="text-[#7A583E] hover:text-[#684931] transition-colors"
      >
        <Search size={22} strokeWidth={1.5} />
      </button>

      {/* Title — hidden on desktop since sidebar already shows the brand */}
      <h1 className="font-serif text-[20px] text-[#5C4532] tracking-wide flex-1 text-center md:hidden">
        {title}
      </h1>
      {/* Desktop spacer to keep icons properly positioned */}
      <div className="hidden md:block flex-1" />

      {/* Filter Icon */}
      <button 
        onClick={onFilterClick}
        className="text-[#7A583E] hover:text-[#684931] transition-colors"
      >
        <ListFilter size={22} strokeWidth={1.5} />
      </button>

    </header>
  );
}
