import { motion } from "framer-motion";

export default function Philosophy() {
    return (
        <section className="overflow-hidden bg-[#d8d3c8] px-6 py-32 md:px-10 md:py-48">

            <div className="mx-auto max-w-[1600px]">

                <div className="grid gap-16 md:grid-cols-12">

                    <div className="md:col-span-3">
                        <p className="text-xs uppercase tracking-[0.3em] text-black/50">
                            Our philosophy
                        </p>
                    </div>

                    <div className="md:col-span-9">

                        <motion.div
                            initial={{ opacity: 0, x: 80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                        >
                            <p className="font-serif text-[11vw] leading-[0.82] tracking-[-0.06em] md:text-[8vw]">
                                LESS
                            </p>

                            <p className="ml-[15%] font-serif text-[11vw] italic leading-[0.82] tracking-[-0.06em] md:text-[8vw]">
                                BUT
                            </p>

                            <p className="ml-[30%] font-serif text-[11vw] leading-[0.82] tracking-[-0.06em] md:text-[8vw]">
                                BETTER.
                            </p>
                        </motion.div>

                        <p className="mt-16 max-w-xl text-sm leading-7 text-black/60 md:ml-[30%]">
                            We believe restraint creates room for what matters.
                            Our work focuses on proportion, natural materials,
                            light and the relationship between people and place.
                        </p>

                    </div>

                </div>

            </div>
        </section>
    );
}