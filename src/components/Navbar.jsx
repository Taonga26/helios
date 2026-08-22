import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const links = [
        { name: "Work", href: "#work" },
        { name: "Studio", href: "#studio" },
        { name: "Services", href: "#services" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50">
            <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 md:px-10">

                <a
                    href="#"
                    className="text-xl font-semibold tracking-[0.2em]"
                >
                    HELIOS
                </a>

                {/* Desktop */}
                <div className="hidden items-center gap-10 md:flex">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm transition-opacity hover:opacity-50"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        className="rounded-full border border-black px-5 py-2.5 text-sm transition-all hover:bg-black hover:text-white"
                    >
                        Start a project
                    </a>
                </div>

                {/* Mobile */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden"
                    aria-label="Toggle menu"
                >
                    {open ? <X size={25} /> : <Menu size={25} />}
                </button>
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute left-0 right-0 top-full bg-[#f4f2ed] px-6 pb-8 md:hidden"
                    >
                        <div className="flex flex-col gap-6 pt-4">
                            {links.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="text-2xl font-serif"
                                >
                                    {link.name}
                                </a>
                            ))}

                            <a
                                href="#contact"
                                onClick={() => setOpen(false)}
                                className="mt-2 w-fit rounded-full bg-black px-6 py-3 text-sm text-white"
                            >
                                Start a project
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}