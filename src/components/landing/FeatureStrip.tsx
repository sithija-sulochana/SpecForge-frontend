import {
    Workflow,
    ShieldCheck,
    MessageSquareText
} from "lucide-react";


const features = [
    {
        icon: Workflow,
        title: "Multi-agent intelligence",
        description:
            "Specialized AI agents extract, analyze " +
            "and refine your software requirements."
    },
    {
        icon: ShieldCheck,
        title: "Evidence grounded",
        description:
            "Trace generated requirements back " +
            "to their original information sources."
    },
    {
        icon: MessageSquareText,
        title: "Human-in-the-loop",
        description:
            "Resolve ambiguities through stakeholder " +
            "clarifications before document generation."
    }
];


export default function FeatureStrip() {

    return (
        <section
            id="features"
            className="mt-16 grid w-full max-w-3xl
                       grid-cols-1 gap-8 sm:grid-cols-3"
        >

            {features.map(feature => {

                const Icon = feature.icon;

                return (
                    <div
                        key={feature.title}
                        className="border-t border-white/10
                                   pt-5 text-center"
                    >

                        <div className="mx-auto mb-4 flex
                                        size-10 items-center
                                        justify-center
                                        rounded-xl border
                                        border-violet-500/20
                                        bg-violet-500/10">

                            <Icon className="size-5
                                             text-violet-300" />

                        </div>

                        <h3 className="text-sm font-semibold
                                       text-zinc-100">

                            {feature.title}

                        </h3>

                        <p className="mt-2 text-xs
                                      leading-relaxed
                                      text-zinc-400">

                            {feature.description}

                        </p>

                    </div>
                );

            })}

        </section>
    );
}