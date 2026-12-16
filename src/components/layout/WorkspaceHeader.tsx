import {
    Layers3,
    ArrowLeft,
    RefreshCw
} from "lucide-react";

import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";


interface Props {

    onRefresh: () => void;

    refreshing: boolean;
}


export default function WorkspaceHeader({

    onRefresh,

    refreshing

}: Props) {

    const navigate = useNavigate();


    return (

        <header className="border-b border-border
                           bg-background/90 backdrop-blur-md">

            <div className="mx-auto flex min-h-16
                            max-w-7xl items-center
                            justify-between gap-4 px-5">

                <div className="flex items-center gap-3">

                    <div className="flex size-9 items-center
                                    justify-center rounded-xl
                                    bg-primary">

                        <Layers3 className="size-5" />

                    </div>

                    <span className="font-semibold">

                        SpecForge

                        <span className="ml-1 text-accent">

                            AI

                        </span>

                    </span>

                </div>


                <div className="flex items-center gap-2">

                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Refresh workflow"
                        disabled={refreshing}
                        onClick={onRefresh}
                    >

                        <RefreshCw
                            className={`size-4 ${
                                refreshing
                                    ? "animate-spin"
                                    : ""
                            }`}
                        />

                    </Button>


                    <Button
                        variant="outline"
                        onClick={() => navigate("/")}
                    >

                        <ArrowLeft className="size-4" />

                        New project

                    </Button>

                </div>

            </div>

        </header>

    );

}