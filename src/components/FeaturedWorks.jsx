import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
    {
        title: "Kafue House",
        location: "Lusaka, Zambia",
        category: "Residential",
        year: "2026",
        image:
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
        size: "large",
    },
    {
        title: "Mosi Studio",
        location: "Livingstone, Zambia",
        category: "Hospitality",
        year: "2025",
        image:
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
        size: "small",
    },
    {
        title: "The Copper Residence",
        location: "Kitwe, Zambia",
        category: "Residential",
        year: "2025",
        image:
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85",
        size: "small",
    },
    {
        title: "Nkwazi House",
        location: "Lusaka, Zambia",
        category: "Residential",
        year: "2024",
        image:
            "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=85",
        size: "large",
    },
];

function ProjectCard({ project }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className={
                project.size === "large"
                    ? "md:col-span-7"
                    : "md:col-span-5 md:mt-32"
            }
        >
            <a href="#" className="group block">

                <div className="relative overflow-hidden">

                    <motion.img
                        src={project.image}
                        alt={project.title}
                        whileHover={{ scale: 1.04 }}
                        transition={{ duration: 0.7 }}
                        className={
                            project.size === "large"
                                ? "aspect-[4/3] w-full object-cover"
                                : "aspect-[4/5] w-full object-cover"
                        }
                    />

                    <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                    <div className="absolute bottom-5 right-5 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight size={18} />
                    </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-5">

                    <div>
                        <h3 className="font-serif text-2xl md:text-3xl">
                            {project.title}
                        </h3>

                        <p className="mt-1 text-sm text-black/50">
                            {project.location}
                        </p>
                    </div>

                    <div className="text-right text-xs uppercase tracking-widest text-black/40">
                        <p>{project.category}</p>
                        <p className="mt-1">{project.year}</p>
                    </div>

                </div>

            </a>
        </motion.article>
    );
}

export default function FeaturedWork() {
    return (
        <section
            id="work"
            className="px-6 py-24 md:px-10 md:py-40"
        >
            <div className="mx-auto max-w-[1600px]">

                {/* Heading */}
                <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">

                    <div>
                        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-black/50">
                            Selected work
                        </p>

                        <h2 className="font-serif text-6xl tracking-tight md:text-8xl">
                            Projects
                        </h2>
                    </div>

                    <p className="max-w-xs text-sm leading-6 text-black/50">
                        A selection of spaces we've designed across
                        residential, hospitality and commercial projects.
                    </p>

                </div>

                {/* Project grid */}
                <div className="grid gap-x-8 gap-y-20 md:grid-cols-12">

                    {projects.map((project) => (
                        <ProjectCard
                            key={project.title}
                            project={project}
                        />
                    ))}

                </div>

                {/* View all */}
                <div className="mt-24 flex justify-center">
                    <a
                        href="#"
                        className="group flex items-center gap-4 border-b border-black pb-2 text-sm"
                    >
                        View all projects

                        <ArrowUpRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </a>
                </div>

            </div>
        </section>
    );
}