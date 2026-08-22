import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen overflow-hidden px-6 pt-32 md:px-10">

            <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-[1600px] flex-col justify-between">

                {/* Heading */}
                <div className="relative z-10 max-w-5xl">

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="mb-6 text-xs uppercase tracking-[0.3em] text-black/60"
                    >
                        Architecture · Interiors · Spaces
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.1 }}
                        className="font-serif text-[15vw] leading-[0.78] tracking-[-0.06em] md:text-[10vw]"
                    >
                        Designing
                        <br />
                        <span className="ml-[10vw] italic">
                            timeless.
                        </span>
                    </motion.h1>
                </div>

                {/* Bottom content */}
                <div className="relative z-10 flex flex-col gap-8 pb-10 md:flex-row md:items-end md:justify-between">

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="max-w-sm text-sm leading-6 text-black/60"
                    >
                        Helios is an independent architecture and
                        interior design studio creating thoughtful spaces
                        rooted in place, material and light.
                    </motion.p>

                    <motion.a
                        href="#work"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="flex w-fit items-center gap-3 border-b border-black pb-2 text-sm"
                    >
                        Explore our work
                        <ArrowDownRight size={17} />
                    </motion.a>
                </div>

                {/* Image */}
                <motion.div
                    initial={{ scale: 1.05, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.2 }}
                    className="absolute right-[-5%] top-[28%] -z-0 h-[55vh] w-[58vw] overflow-hidden md:right-[4%] md:top-[25%] md:h-[65vh] md:w-[48vw]"
                >
                    <img
                        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85"
                        alt="Modern architectural interior"
                        className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/5" />
                </motion.div>

            </div>
        </section>
    );
}