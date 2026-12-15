import { Routes, Route } from "react-router";

import LandingPage from "@/pages/LandingPage";

import WorkflowPage from "@/pages/workflowPage";

import NotFoundPage from "@/pages/NotFoundPage";


export default function AppRouter() {

    return (

        <Routes>

            <Route
                path="/"
                element={<LandingPage />}
            />

            <Route
                path="/workflows/:workflowId"
                element={<WorkflowPage />}
            />

            <Route
                path="*"
                element={<NotFoundPage />}
            />

        </Routes>

    );
}