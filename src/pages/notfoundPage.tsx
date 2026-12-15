import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {

    const navigate = useNavigate();

    return (
        <main className="flex min-h-screen flex-col
                         items-center justify-center gap-5
                         bg-background text-foreground">

            <h1 className="text-7xl font-bold text-primary">
                404
            </h1>

            <h2 className="text-2xl font-semibold">
                Page not found
            </h2>

            <p className="text-muted-foreground">
                The requested page does not exist.
            </p>

            <Button onClick={() => navigate("/")}>
                Return to SpecForge
            </Button>

        </main>
    );
}