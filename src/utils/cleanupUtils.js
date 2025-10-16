import { getCurrentMap } from "../services/mapService.js";
import { deletePolyanet } from "../services/polyanetService.js";
import { sleep } from "./retryUtils.js";

export const clearPolyanets = async () => {

    const currentMap = await getCurrentMap();

    const mapGrid =
        currentMap?.goal

    if (!mapGrid || !Array.isArray(mapGrid)) {
        console.error("Unexpected map structure:", JSON.stringify(currentMap, null, 2).slice(0, 400));
        throw new Error("Map format invalid — cannot parse content grid.");
    }

    const polyanetCoords = [];
    for (let row = 0; row < mapGrid.length; row++) {
        for (let column = 0; column < mapGrid[row].length; column++) {
            const cell = mapGrid[row][column];
            if (cell && typeof cell === "string" && cell.includes("POLYANET")) {
                polyanetCoords.push({ row, column });
            }
        }
    }

    if (polyanetCoords.length === 0) {
        console.log("No existing POLYANETs found, nothing to delete.");
        return;
    }

    for (const { row, column } of polyanetCoords) {
        try {
            await deletePolyanet(row, column);
            console.log(`Deleted POLYanet at (${row}, ${column})`);
            await sleep(250);
        } catch (error) {
            const msg = error?.response?.data?.error || error?.message || "Unknown error";
            console.warn(`Failed to delete POLYanet at (${row}, ${column}): ${msg}`);
        }
    }
};
