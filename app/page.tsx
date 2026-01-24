'use client';
import { Plus } from "lucide-react";
import ImessagePreview from "../components/imessage-preview/imessage-preview";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MusicPreview from "@/components/music-preview.tsx/music-preview";
import PhotosPreview from "@/components/photos-preview/photos-preview";


export default function Home() {
  const [activeItemId, setActiveItemId] = useState<number | null>(null);

  const handleItemClick = (itemId: number) => {
    setActiveItemId(activeItemId === itemId ? null : itemId);
  };

  return (
    <div className="flex min-h-screen items-center justify-center font-sans px-20">
      <main className="flex min-h-screen w-full flex-col items-center justify-end py-32 px-16">
        <div className="dockWrapper px-4 py-4 rounded-4xl bg-white/5 shadow-2xl border-[0.5px] border-slate-500">
          <ul className="flex gap-6 relative">
            {dockContent.map((item) => (
              <motion.li
                key={item.id}
                layout
                className="group relative hover:cursor-pointer"
                onClick={() => handleItemClick(item.id)}
              >
                <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/10 via-accent/10 to-primary/5" />

                <motion.div
                  layout
                  className={`relative flex items-center h-full gap-5 ${activeItemId === item.id && item.itemComp
                    ? 'rounded-3xl bg-glass-bg backdrop-blur-[2px] bg-black/40 order-glass-border shadow-2xl border border-black/20 px-4'
                    : ''
                    }`}
                  initial={false}
                  animate={{
                    width: activeItemId === item.id && item.itemComp ? "auto" : "56px"
                  }}
                  transition={{
                    duration: 1,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                >
                  <div className="relative flex w-12 h-20 shrink-0">
                    {item.indicator && (
                      <Plus className="absolute w-4 h-4 p-[2px] bg-white rounded-full text-slate-500 bottom-[75%] -right-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible hover:scale-125 z-50 transition-all duration-200 pointer-events-none" />
                    )}
                    <img src={item.itemIcon} alt={item.itemName} className="w-full h-full transition-all duration-200 hover:scale-125" />
                  </div>

                  {/* <AnimatePresence>
                    {activeItemId === item.id && item.itemComp && (
                      <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{
                          duration: 2,
                          ease: [0.4, 0, 0.2, 1],
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {item.itemComp}
                      </motion.div>
                    )}
                  </AnimatePresence> */}
                  <AnimatePresence>
                    {activeItemId === item.id && item.itemComp && (
                      <motion.div
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{
                          opacity: 0,
                          width: 0,
                          transition: {
                            duration: 0.1,
                            ease: "easeIn",
                          },
                        }}
                        transition={{
                          duration: 0.8,
                          ease: [0.4, 0, 0.2, 1],
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {item.itemComp}
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              </motion.li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

const dockContent = [
  { id: 1, itemName: 'Finder', itemIcon: '/icons/finder-icon.svg', indicator: true },
  { id: 2, itemName: 'App Store', itemIcon: '/icons/app-store-icon.svg', indicator: true },
  { id: 3, itemName: 'Imessage', itemIcon: '/icons/imessage-icon.svg', indicator: false, itemComp: <ImessagePreview /> },
  { id: 4, itemName: 'Books', itemIcon: '/icons/books-icon.svg', indicator: true },
  { id: 5, itemName: 'Apple Music', itemIcon: '/icons/music-icon.svg', indicator: false, itemComp: <MusicPreview /> },
  { id: 6, itemName: 'Safari', itemIcon: '/icons/safari-icon.svg', indicator: true },
  { id: 7, itemName: 'Photos App', itemIcon: '/icons/photos-app-icon.svg', indicator: false, itemComp: <PhotosPreview /> },
  { id: 8, itemName: 'Email', itemIcon: '/icons/email-icon.svg', indicator: true },
  { id: 9, itemName: 'Contacts', itemIcon: '/icons/contact-icon.svg', indicator: true },
  { id: 10, itemName: 'Calendar', itemIcon: '/icons/calendar-icon.svg', indicator: true },
  { id: 11, itemName: 'Face Time', itemIcon: '/icons/facetime-icon.svg', indicator: true },

]