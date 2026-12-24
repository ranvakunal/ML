import axios from "axios";

const DEFAULT_API_URL = "https://ml-6b5z.onrender.com";

function normalizeApiBaseUrl(rawUrl) {
  if (typeof rawUrl !== "string") {
    return DEFAULT_API_URL;
  }

  // Handle accidental markdown brackets, quotes, or whitespace in env vars
  const urlMatch = rawUrl.trim().match(/https?:\/\/[^\s"'`<>\]\)]+/i);
  const candidate = (urlMatch ? urlMatch[0] : rawUrl.trim()).replace(/\/+$/, "");

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return candidate;
    }
  } catch {
    return DEFAULT_API_URL;
  }

  return DEFAULT_API_URL;
}

export const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_URL);

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 45000,
  headers: {
    "Content-Type": "application/json",
  },
});

function extractErrorMessage(error, context = "request") {
  if (error.code === "ECONNABORTED") {
    return "The backend server took too long to respond. Free-tier Render services can take a few seconds to wake up—please try again.";
  }

  if (error.response) {
    const { status, data } = error.response;

    if (status === 422) {
      const detailMsg = Array.isArray(data?.detail)
        ? data.detail[0]?.msg
        : data?.detail;
      return detailMsg
        ? `Invalid input: ${detailMsg}`
        : "Invalid study hours value submitted to the backend.";
    }

    if (status === 502 || status === 503 || status === 504) {
      return "The Render backend is currently starting up or temporarily unavailable. Please wait a moment and try again.";
    }

    if (status >= 500) {
      return "The prediction server encountered an internal error. Please try again later.";
    }

    return data?.detail || data?.message || `Server responded with status ${status}.`;
  }

  if (error.request) {
    return context === "health"
      ? "Unable to reach the backend server. It may be sleeping, offline, or blocking browser requests due to CORS."
      : "Cannot connect to the ML backend server. Please verify the Render server is running and CORS is enabled for this origin.";
  }

  return error.message || "An unexpected error occurred while communicating with the backend.";
}

/**
 * Checks whether the deployed FastAPI backend is reachable via GET /.
 */
export async function checkBackendStatus() {
  try {
    const response = await apiClient.get("/");
    const data = response.data;

    if (!data || typeof data !== "object") {
      throw new Error("Unexpected response format from backend health check.");
    }

    return {
      online: true,
      message: data.message || "Server is running",
    };
  } catch (error) {
    throw new Error(extractErrorMessage(error, "health"));
  }
}

/**
 * Sends study hours to POST /insert and returns the predicted marks from the ML model.
 * @param {number|string} studyHours
 */
export async function predictMarks(studyHours) {
  const numericHours = Number(studyHours);

  if (!Number.isFinite(numericHours) || numericHours <= 0) {
    throw new Error("Please enter a valid positive number for Study Hours.");
  }

  try {
    const response = await apiClient.post("/insert", {
      StudyHours: numericHours,
    });

    const data = response.data;
    const rawPrediction = data?.["Your marks is"];

    if (
      !data ||
      typeof data !== "object" ||
      typeof rawPrediction !== "number" ||
      !Number.isFinite(rawPrediction)
    ) {
      throw new Error(
        'Backend returned an unexpected response format (missing numeric "Your marks is" field).'
      );
    }

    return {
      predictedMarks: rawPrediction,
      studyHours: numericHours,
      rawResponse: data,
    };
  } catch (error) {
    if (
      error instanceof Error &&
      !axios.isAxiosError(error) &&
      error.message.includes("Backend returned an unexpected response")
    ) {
      throw error;
    }
    throw new Error(extractErrorMessage(error, "predict"));
  }
}
