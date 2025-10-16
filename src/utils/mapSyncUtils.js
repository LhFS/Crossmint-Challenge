import { createPolyanet, deletePolyanet } from "../services/polyanetService.js";
import { getCurrentMap, getGoalMap } from "../services/mapService.js";
import { withRetry, sleep } from "./retryUtils.js";

export const createPolyanetsFromGoal = async () => {

    const currentMap = await getCurrentMap();
    const grid = currentMap?.map?.content;
    if (!Array.isArray(grid)) throw new Error("Invalid map structure.");

    const existing = [];
    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            const cell = grid[r][c];
            if (cell && typeof cell === "object" && cell.type === 0) {
                existing.push({ row: r, column: c });
            }
        }
    }

    if (existing.length) {
        for (const { row, column } of existing) {
            try {
                await deletePolyanet(row, column);
                console.log(`Deleted POLYanet at (${row}, ${column})`);
                await sleep(150);
            } catch (err) {
                console.warn(`Failed to delete at (${row}, ${column}): ${err.message}`);
            }
        }
    } else {
        console.log("No existing POLYANETs to delete.");
    }

    const goalData = await getGoalMap();
    const goalGrid = goalData?.goal;
    if (!Array.isArray(goalGrid)) throw new Error("Invalid goal structure.");

    const targets = [];
    for (let r = 0; r < goalGrid.length; r++) {
        for (let c = 0; c < goalGrid[r].length; c++) {
            if (goalGrid[r][c] === "POLYANET") targets.push({ row: r, column: c });
        }
    }

    for (const { row, column } of targets) {
        await createPolyanet(row, column);
        console.log(`Created POLYanet at (${row}, ${column})`);
        await sleep(400);
    }

    const updated = await getCurrentMap();
    const updatedGrid = updated?.map?.content;
    let mismatch = 0;
    for (let r = 0; r < goalGrid.length; r++) {
        for (let c = 0; c < goalGrid[r].length; c++) {
            const goalCell = goalGrid[r][c];
            const updatedCell = updatedGrid[r][c];
            const isPoly = updatedCell && updatedCell.type === 0;
            if ((goalCell === "POLYANET" && !isPoly) || (goalCell !== "POLYANET" && isPoly)) {
                mismatch++;
            }
        }
    }

    if (mismatch === 0) console.log("Map perfectly matches the goal!");
    else console.warn(`${mismatch} mismatches detected.`);

};
