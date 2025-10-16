import axios from "axios";
import { BASE_URL, CANDIDATE_ID } from "../constants/api.js";
import { withRetry } from "../utils/retryUtils.js";


const api = axios.create({
    baseURL: BASE_URL,
    headers: { "Content-Type": "application/json" },
});

export const createPolyanet = (row, column) =>
    withRetry(() =>
        api.post("/polyanets", { candidateId: CANDIDATE_ID, row, column })
    );

export const deletePolyanet = (row, column) =>
    withRetry(() =>
        api.delete("/polyanets", { data: { candidateId: CANDIDATE_ID, row, column } })
    );