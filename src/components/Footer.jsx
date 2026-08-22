import { ArrowUpRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#1b1b18] px-6 pb-8 text-[#f4f2ed] md:px-10">

            <div className="mx-auto max-w-[1600px]">

                <div className="border-t border-white/10 pt-8">

                    <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">

                        <div>
                            <p className="text-2xl font-semibold tracking-[0.2em]">
                                AURELIA
                            </p>

                            <p className="mt-3 text-sm text-white/40">
                                Architecture & Interior Design
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-8 text-xs uppercase tracking-wider text-white/50">
                            <a
                                href="#work"
                                className="transition-colors hover:text-white"
                            >
                                Instagram
                            </a>

                            <a
                                href="mailto:hello@aureliastudio.com"
                                className="transition-colors hover:text-white"
                            >
                                Email
                            </a>

                            <a
                                href="#"
                                className="flex items-center gap-1 transition-colors hover:text-white"
                            >
                                Back to top
                                <ArrowUpRight size={13} />
                            </a>
                        </div>

                    </div>

                    <div className="mt-16 flex flex-col justify-between gap-3 text-xs text-white/30 md:flex-row">

                        <p>
                            © 2026 Aurelia Studio
                        </p>

                        <p>
                            Lusaka · Zambia
                        </p>

                    </div>

                </div>

            </div>
        </footer>
    );
}