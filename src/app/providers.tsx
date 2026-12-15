import {  type ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { BrowserRouter } from "react-router";

import { queryClient } from "@/lib/queryClient";
import { Toaster } from "@/components/ui/sonner";



interface props {
    children: ReactNode;
}
export function AppProviders({children}: props){
    return (
        <QueryClientProvider client={queryClient}>

            <BrowserRouter>

                {children}

                <Toaster />

            </BrowserRouter>

            {import.meta.env.DEV && (
                <ReactQueryDevtools initialIsOpen={false} />
            )}

        </QueryClientProvider>
        
    );
}