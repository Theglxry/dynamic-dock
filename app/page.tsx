'use client';
import { Plus } from "lucide-react";
import ImessagePreview from "./components/imessage-preview/imessage-preview";
import { useState } from "react";


export default function Home() {
  const [activeItemId, setActiveItemId] = useState<number | null>(null);

  const handleItemClick = (itemId: number) => {
    // Toggle: if clicking the same item, close it; otherwise open the new one
    setActiveItemId(activeItemId === itemId ? null : itemId);
  };

  return (
    <div className="flex min-h-screen items-center justify-center font-sans px-20">
      <main className="flex min-h-screen w-full flex-col items-center justify-end py-32 px-16">
        <div className="dockWrapper p-4 rounded-4xl bg-white/25">
          <ul className="flex gap-6 relative">
            {dockContent.map((item) => (
              <li 
                key={item.id} 
                className="group relative w-14 h-14 hover:cursor-pointer transition-transform duration-300 transform hover:scale-125"
                onClick={() => handleItemClick(item.id)}
              >
                {/* Preview component - shows on click, allows interaction */}
                {activeItemId === item.id && (
                  <div 
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 transition-all duration-200"
                    onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the component
                  >
                    {item.itemComp}
                  </div>
                )}

                {/* Icon */}
                <div className="relative">
                  {item.indicator && (
                    <Plus className="absolute w-4 h-4 p-[2px] bg-white rounded-full text-slate-500 bottom-[75%] -right-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none" />
                  )}
                  <img src={item.itemIcon} alt={item.itemName} className="w-full h-full" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

const dockContent = [
  { id: 1, itemName: 'Finder', itemIcon: '/icons/finder-icon.svg', indicator: true, itemComp: <></> },
  { id: 2, itemName: 'App Store', itemIcon: '/icons/app-store-icon.svg', indicator: true, itemComp: <></> },
  { id: 3, itemName: 'Imessage', itemIcon: '/icons/imessage-icon.svg', indicator: false, itemComp: <ImessagePreview /> },
  { id: 4, itemName: 'Photos App', itemIcon: '/icons/photos-app-icon.svg', indicator: false, itemComp: <></> },
  { id: 5, itemName: 'Apple Music', itemIcon: '/icons/music-icon.svg', indicator: false, itemComp: <></> },
  { id: 6, itemName: 'Safari', itemIcon: '/icons/safari-icon.svg', indicator: false, itemComp: <></> },
  { id: 7, itemName: 'Face Time', itemIcon: '/icons/facetime-icon.svg', indicator: true, itemComp: <></> },
  { id: 8, itemName: 'Email', itemIcon: '/icons/email-icon.svg', indicator: true, itemComp: <></> },
  { id: 9, itemName: 'Contacts', itemIcon: '/icons/contact-icon.svg', indicator: true, itemComp: <></> },
  { id: 10, itemName: 'Calendar', itemIcon: '/icons/calendar-icon.svg', indicator: true, itemComp: <></> },
  { id: 11, itemName: 'Books', itemIcon: '/icons/books-icon.svg', indicator: true, itemComp: <></> },
]