import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section
            id="contact"
            className="bg-[#1b1b18] px-6 py-32 text-[#f4f2ed] md:px-10 md:py-48"
        >
            <div className="mx-auto max-w-[1600px]">

                <p className="mb-16 text-xs uppercase tracking-[0.3em] text-white/40">
                    Start a conversation
                </p>

                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-6xl font-serif text-[14vw] leading-[0.8] tracking-[-0.06em] md:text-[10vw]"
                >
                    Have a
                    <br />
                    <span className="italic text-white/40">
                        project?
                    </span>
                </motion.h2>

                <div className="mt-20 flex flex-col justify-between gap-12 border-t border-white/10 pt-10 md:flex-row md:items-end">

                    <div>
                        <p className="max-w-sm text-sm leading-6 text-white/50">
                            Tell us a little about your project,
                            your ambitions and where you're building.
                        </p>

                        <a
                            href="mailto:hello@aureliastudio.com"
                            className="mt-8 inline-flex items-center gap-3 border-b border-white/40 pb-2 text-sm transition-colors hover:border-white"
                        >
                            hello@heliosstudio.com
                            <ArrowUpRight size={16} />
                        </a>
                    </div>

                    <a
                        href="mailto:hello@aureliastudio.com"
                        className="flex h-28 w-28 items-center justify-center rounded-full bg-[#f4f2ed] text-center text-xs uppercase tracking-wider text-black transition-transform duration-500 hover:scale-110 md:h-36 md:w-36"
                    >
                        Start
                        <br />
                        a project
                    </a>

                </div>

            </div>
        </section>
    );
}