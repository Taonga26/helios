import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
    {
        number: "01",
        title: "Architecture",
        description:
            "From early concepts to completed structures, we design buildings that respond to their environment, purpose and people.",
    },
    {
        number: "02",
        title: "Interior Design",
        description:
            "Material, light, texture and proportion come together to create interiors that feel considered and timeless.",
    },
    {
        number: "03",
        title: "Hospitality",
        description:
            "We create distinctive environments for hotels, restaurants and destinations designed around memorable experiences.",
    },
    {
        number: "04",
        title: "Consulting",
        description:
            "Creative direction, spatial strategy and design guidance for clients who want to make better decisions about their spaces.",
    },
];

export default function Services() {
    return (
        <section
            id="services"
            className="px-6 py-32 md:px-10 md:py-48"
        >
            <div className="mx-auto max-w-[1600px]">

                <div className="mb-20 grid gap-10 md:grid-cols-12">

                    <div className="md:col-span-3">
                        <p className="text-xs uppercase tracking-[0.3em] text-black/50">
                            What we do
                        </p>
                    </div>

                    <div className="md:col-span-7">
                        <h2 className="font-serif text-5xl leading-[1.05] md:text-7xl">
                            Spaces with
                            <br />
                            <span className="italic text-black/40">
                                purpose.
                            </span>
                        </h2>
                    </div>
                </div>

                <div className="border-t border-black/15">

                    {services.map((service, index) => (
                        <motion.div
                            key={service.number}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.08,
                            }}
                            className="group grid border-b border-black/15 py-10 transition-all duration-500 hover:px-4 md:grid-cols-12 md:py-14"
                        >
                            <div className="text-xs text-black/40 md:col-span-2">
                                {service.number}
                            </div>

                            <div className="mt-5 md:col-span-4 md:mt-0">
                                <h3 className="font-serif text-4xl md:text-5xl">
                                    {service.title}
                                </h3>
                            </div>

                            <div className="mt-6 md:col-span-4 md:mt-0">
                                <p className="max-w-md text-sm leading-6 text-black/55">
                                    {service.description}
                                </p>
                            </div>

                            <div className="mt-6 flex justify-start md:col-span-2 md:mt-0 md:justify-end">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/20 transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-black group-hover:text-white">
                                    <ArrowUpRight size={17} />
                                </div>
                            </div>
                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    );
}