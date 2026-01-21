'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

const avatars = [
    { src: '/images/avatar-1.jpeg', alt: "Avatar 1", message: 'Hey! Are we still on for later?' },
    { src: '/images/avatar-2.jpeg', alt: "Avatar 2", message: 'Updated designs shared' },
    { src: '/images/avatar-3.jpeg', alt: "Avatar 3", message: 'Please call me ASAP' },
    { src: '/images/avatar-4.jpeg', alt: "Avatar 4", message: 'Request received' },
    { src: '/images/avatar-5.jpeg', alt: "Avatar 5", message: 'Thank you ❤️' },
    { src: '/images/avatar-6.jpeg', alt: "Avatar 6", message: 'Checking in' },
    { src: '/images/avatar-7.jpeg', alt: "Avatar 7", message: '😂 Still laughing' },
    { src: '/images/avatar-1.jpeg', alt: "Avatar 8", message: '👍🏽' },
    { src: '/images/avatar-2.jpeg', alt: "Avatar 9", message: 'See you tomorrow ❤️' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        }
    }
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 20,
        scale: 0.8
    },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: "spring" as const,
            stiffness: 120,
            damping: 14,
        }
    }
};

const Page = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);


    return (
        <main className="min-h-screen bg-main-gradient flex items-center justify-center">
            <section className="w-full max-w-xl mx-auto p-8">
                <div className="relative overflow-visible rounded-3xl p-8 bg-glass-bg backdrop-blur-[2px] order-glass-border shadow-2xl">
                    {/* Subtle animated background */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5" />

                    <div className="relative z-10">

                        <motion.div
                            className="relative w-full"
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                        >
                            <div className="grid grid-cols-3 gap-8">
                                {avatars.map((avatar, index) => (
                                    <motion.div
                                        key={index}
                                        className="relative flex justify-center"
                                        variants={itemVariants}
                                        style={{ zIndex: hoveredIndex === index ? 50 : 1 }}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        onMouseLeave={() => setHoveredIndex(null)}
                                    >
                                        {/* Avatar container */}
                                        <div className="relative">
                                            {/* Avatar circle */}
                                            <motion.div
                                                className="relative w-24 h-24 rounded-full bg-secondary/50 backdrop-blur-md border-2 border-border overflow-hidden shadow-2xl"
                                                animate={{
                                                    scale: hoveredIndex === index ? 1.08 : 1,
                                                    borderColor: hoveredIndex === index ? "hsl(var(--primary) / 0.5)" : "hsl(var(--border))",
                                                }}

                                            >
                                                <img
                                                    src={avatar.src}
                                                    alt={avatar.alt}
                                                    className="w-full h-full object-cover"
                                                />

                                            </motion.div>

                                            {/* Message badge - positioned ABOVE avatar */}
                                            <motion.div
                                                className="absolute -top-12 left-1/2 bg-message-gradient backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/30 shadow-lg whitespace-nowrap pointer-events-none"
                                                initial={false}
                                                animate={{
                                                    opacity: hoveredIndex === index ? 1 : 0,
                                                    scale: hoveredIndex === index ? 1 : 0.8,
                                                    y: hoveredIndex === index ? 0 : 10,
                                                    x: "-50%"
                                                }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 400,
                                                    damping: 20
                                                }}
                                            >
                                                <span className="text-foreground text-xs font-medium">
                                                    {avatar.message}
                                                </span>
                                                {/* Arrow pointing down */}
                                                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-message-gradient rotate-45 border-r border-b border-white/30" />
                                            </motion.div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>
        </main>



    );
};

export default Page;