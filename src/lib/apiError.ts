import axios from "axios";

export function getApiErrorMessage(
    error: unknown
): string {

    if (axios.isAxiosError(error)) {

        const status = error.response?.status;

        if (status === 503) {
            return "The AI workflow queue is full. Try again later.";
        }

        if (status === 404) {
            return "This workflow could not be found.";
        }

        if (status === 409) {
            return "The workflow state has changed. Refresh and try again.";
        }

        if (!error.response) {
            return "Unable to connect to the SpecForge backend.";
        }

        const message = error.response.data?.message;

        if (typeof message === "string") {
            return message;
        }
    }

    if (error instanceof Error) {
        return error.message;
    }

    return "An unexpected error occurred.";
}