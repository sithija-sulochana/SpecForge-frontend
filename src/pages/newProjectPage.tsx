import ProjectInputForm from "@/features/workflow/components/ProjectInputForm";

export default function NewProjectPage() {
    return (
        <div className="mx-auto max-w-3xl p-6">
            <h1 className="mb-6 text-3xl font-bold">
                Create New Project
            </h1>

            <ProjectInputForm />
        </div>
    )
}