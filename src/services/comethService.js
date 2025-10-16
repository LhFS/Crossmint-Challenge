import axios from "axios";
import { BASE_URL, CANDIDATE_ID } from "../constants/api.js";
import { withRetry } from "../utils/retryUtils.js";

const api = axios.create({
    baseURL: BASE_URL,
    headers: { "Content-Type": "application/json" },
});

export const createCometh = (row, column, direction) =>
    withRetry(() =>
        api.post("/comeths", { candidateId: CANDIDATE_ID, row, column, direction })
    );

export const deleteCometh = (row, column) =>
    withRetry(() =>
        api.delete("/comeths", { data: { candidateId: CANDIDATE_ID, row, column } })
    );
