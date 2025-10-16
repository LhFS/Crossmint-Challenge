import dotenv from "dotenv";
dotenv.config();

export const BASE_URL = process.env.BASE_URL;
export const CANDIDATE_ID = process.env.CANDIDATE_ID;

export const ENDPOINTS = {
    POLYANETS: "/polyanets",
    MAP_GOAL: (candidateId) => `/map/${candidateId}/goal`,
};