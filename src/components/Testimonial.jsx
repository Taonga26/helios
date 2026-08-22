import { motion } from "framer-motion";

export default function Testimonial() {
    return (
        <section className="px-6 py-32 md:px-10 md:py-48">

            <div className="mx-auto max-w-[1200px] text-center">

                <p className="mb-12 text-xs uppercase tracking-[0.3em] text-black/40">
                    Client perspective
                </p>

                <motion.blockquote
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9 }}
                    className="font-serif text-4xl leading-[1.1] tracking-tight md:text-6xl lg:text-7xl"
                >
                    "Helios didn't simply design a house.
                    They understood how we wanted to live
                    and translated that into a space that
                    feels completely ours."
                </motion.blockquote>

                <div className="mt-12">
                    <p className="text-sm">
                        Daniel & Miriam
                    </p>

                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-black/40">
                        Kafue House · Lusaka
                    </p>
                </div>

            </div>

        </section>
    );
}