import axios from "axios";
import { BASE_URL, CANDIDATE_ID } from "../constants/api.js";
import { withRetry } from "../utils/retryUtils.js";

const api = axios.create({
    baseURL: BASE_URL,
    headers: { "Content-Type": "application/json" },
});

export const getCurrentMap = async () => {
    try {
        const response = await api.get(`/map/${CANDIDATE_ID}`);
        return response.data;
    } catch (error) {
        console.error("Failed to get current map:", error.response?.data || error.message);
        throw error;
    }
};

export const getGoalMap = async () =>
    withRetry(async () => {
        const res = await api.get(`/map/${CANDIDATE_ID}/goal`);
        return res.data;
    });
