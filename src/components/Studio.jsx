import { motion } from "framer-motion";

const stats = [
    {
        number: "12+",
        label: "Years of experience",
    },
    {
        number: "48",
        label: "Completed projects",
    },
    {
        number: "14",
        label: "Design awards",
    },
    {
        number: "06",
        label: "Countries reached",
    },
];

export default function Studio() {
    return (
        <section
            id="studio"
            className="bg-[#1b1b18] px-6 py-32 text-[#f4f2ed] md:px-10 md:py-48"
        >
            <div className="mx-auto max-w-[1600px]">

                <div className="grid gap-20 md:grid-cols-12">

                    {/* Label */}
                    <div className="md:col-span-3">
                        <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                            The studio
                        </p>
                    </div>

                    {/* Main text */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:col-span-8"
                    >
                        <h2 className="font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
                            Architecture rooted
                            <br />
                            <span className="italic text-white/40">
                                in place.
                            </span>
                        </h2>

                        <p className="mt-12 max-w-xl text-base leading-7 text-white/50">
                            Helios Studio is an independent architecture
                            and interior design practice based in Lusaka.
                            We work across scales, creating spaces that
                            respond to climate, culture and contemporary
                            ways of living.
                        </p>

                        <a
                            href="#contact"
                            className="mt-10 inline-block border-b border-white/50 pb-2 text-sm transition-colors hover:border-white"
                        >
                            Discover the studio
                        </a>
                    </motion.div>
                </div>

                {/* Stats */}
                <div className="mt-32 grid border-t border-white/10 sm:grid-cols-2 md:grid-cols-4">

                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.1,
                            }}
                            className="border-b border-white/10 px-0 py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
                        >
                            <p className="font-serif text-5xl">
                                {stat.number}
                            </p>

                            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/40">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
}