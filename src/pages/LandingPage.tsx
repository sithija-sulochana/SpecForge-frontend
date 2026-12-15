import { Sparkles } from "lucide-react";

import DarkVeil from "@/components/DarkVeil";
import Navbar from "@/components/landing/Navbar";
import FeatureStrip from "@/components/landing/FeatureStrip";
import ProjectInputForm from
    "@/features/workflow/components/ProjectInputForm";

export default function LandingPage() {
    return (
        <div className="relative isolate min-h-screen
                        overflow-hidden bg-[#120f17] text-white">

            {/* Animated background */}
            <div
                aria-hidden="true"
                className="fixed inset-0 z-0
                           motion-reduce:hidden"
            >
                <DarkVeil
                    color="#6b12ff"
                    speed={0.35}
                    scale={1}
                    rotation={0}
                    flow={1}
                    warp={0}
                    variation={0}
                    sheen={0}
                    glow={0.4}
                    brightness={1}
                    grain={0.03}
                    quality={0.5}
                    fade={0}
                    opacity={1}
                    mouseInteraction
                    mouseStrength={0.5}
                    intro
                    lightMode={false}
                />
            </div>

            {/* Dark overlay for text readability */}
            <div className="pointer-events-none absolute
                            inset-0 z-[1] bg-black/25" />

            {/* Foreground */}
            <div className="relative z-10">

                <Navbar />

                <main className="mx-auto flex min-h-[80vh]
                                 max-w-6xl flex-col items-center
                                 justify-center px-5 py-20">

                    {/* Product badge */}
                    <div className="mb-6 inline-flex items-center
                                    gap-2 rounded-full border
                                    border-violet-400/20
                                    bg-violet-500/10 px-4 py-2
                                    text-xs text-violet-200">

                        <Sparkles className="size-3.5" />

                        Multi-agent requirements engineering

                    </div>

                    {/* Hero heading */}
                    <h1 className="max-w-4xl text-center
                                   text-5xl font-semibold
                                   tracking-tight sm:text-6xl
                                   lg:text-7xl">

                        Your ideas.

                        <span className="mt-2 block
                                         bg-gradient-to-r
                                         from-violet-200
                                         via-purple-300
                                         to-indigo-400
                                         bg-clip-text
                                         text-transparent">

                            Engineered into clarity.

                        </span>

                    </h1>

                    {/* Description */}
                    <p className="mt-6 max-w-xl text-center
                                  text-base leading-relaxed
                                  text-zinc-300 sm:text-lg">

                        Transform unstructured software ideas
                        into evidence-grounded requirements
                        and professional SRS documents.

                    </p>

                    {/* Main project input */}
                    <div className="mt-10 w-full max-w-2xl">

                        <ProjectInputForm />

                    </div>

                    {/* Feature overview */}
                    <FeatureStrip />

                </main>

                <footer className="border-t border-white/10
                                   px-6 py-5 text-center
                                   text-xs text-zinc-500">

                    Built for software engineers,
                    analysts and product teams.

                </footer>

            </div>

        </div>
    );
}