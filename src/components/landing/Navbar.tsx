import { Layers3 } from "lucide-react";

export default function Navbar() {

    return (
        <header className="border-b border-white/10
                           bg-black/10 backdrop-blur-md">

            <nav className="mx-auto flex h-18 max-w-7xl
                            items-center justify-between px-6">

                {/* Brand */}
                <a
                    href="/"
                    className="flex items-center gap-3"
                >

                    <div className="flex size-9 items-center
                                    justify-center rounded-xl
                                    bg-violet-600
                                    shadow-lg shadow-violet-600/20">

                        <Layers3 className="size-5 text-white" />

                    </div>

                    <span className="text-lg font-semibold
                                     tracking-tight">

                        SpecForge

                        <span className="ml-1 text-violet-400">
                            AI
                        </span>

                    </span>

                </a>


                {/* Navigation */}
                <div className="hidden items-center
                                gap-6 sm:flex">

                    <a
                        href="#features"
                        className="text-sm text-zinc-400
                                   transition-colors
                                   hover:text-white"
                    >
                        Features
                    </a>

                    <span className="rounded-full border
                                     border-white/10 px-3 py-1
                                     text-xs text-zinc-400">
                        MVP
                    </span>

                </div>

            </nav>

        </header>
    );
}