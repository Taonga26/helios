import { motion } from "framer-motion";

export default function Introduction() {
    return (
        <section className="px-6 py-32 md:px-10 md:py-48">
            <div className="mx-auto grid max-w-[1600px] gap-16 md:grid-cols-12">

                <div className="md:col-span-3">
                    <p className="text-xs uppercase tracking-[0.3em] text-black/50">
                        Our approach
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="md:col-span-8"
                >
                    <h2 className="font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
                        We believe good design
                        <span className="italic text-black/40">
                            {" "}should feel effortless.
                        </span>
                    </h2>

                    <p className="mt-12 max-w-xl text-base leading-7 text-black/60">
                        From the first sketch to the final detail,
                        we create environments that respond to their
                        surroundings and the people who inhabit them.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}