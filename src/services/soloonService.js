import axios from "axios";
import { BASE_URL, CANDIDATE_ID } from "../constants/api.js";
import { withRetry } from "../utils/retryUtils.js";

const api = axios.create({
    baseURL: BASE_URL,
    headers: { "Content-Type": "application/json" },
});

export const createSoloon = (row, column, color) =>
    withRetry(() =>
        api.post("/soloons", { candidateId: CANDIDATE_ID, row, column, color })
    );

export const deleteSoloon = (row, column) =>
    withRetry(() =>
        api.delete("/soloons", { data: { candidateId: CANDIDATE_ID, row, column } })
    );
