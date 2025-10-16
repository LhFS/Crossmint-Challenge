import {
    createPolyanet,
    deletePolyanet,
} from "../services/polyanetService.js";
import { createSoloon, deleteSoloon } from "../services/soloonService.js";
import { createCometh, deleteCometh } from "../services/comethService.js";
import { getCurrentMap, getGoalMap } from "../services/mapService.js";
import { sleep } from "./retryUtils.js";

export const createMapFromGoal = async () => {

    const currentMap = await getCurrentMap();
    const grid = currentMap?.map?.content;
    if (!Array.isArray(grid)) throw new Error("Invalid map structure.");

    console.log("Deleting all existing entities (Polyanets, Soloons, Comeths)...");

    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
            const cell = grid[r][c];
            try {
                if (cell && typeof cell === "object" && cell.type === 0) {
                    await deletePolyanet(r, c);
                    console.log(`Deleted POLYANET at (${r}, ${c})`);
                } else {
                    await deleteSoloon(r, c);
                    await deleteCometh(r, c);
                }
            } catch (err) {
                const msg =
                    err.message;
                if (
                    !msg?.toLowerCase().includes("not in bounds") &&
                    !msg?.toLowerCase().includes("no polyanet")
                ) {
                    console.warn(`Failed to delete at (${r}, ${c}): ${msg}`);
                }
            }
            await sleep(150);
        }
    }


    const goal = await getGoalMap();
    const goalGrid = goal?.goal;
    if (!Array.isArray(goalGrid)) throw new Error("Invalid goal structure.");

    const entities = [];

    for (let row = 0; row < goalGrid.length; row++) {
        for (let column = 0; column < goalGrid[row].length; column++) {
            const value = goalGrid[row][column];

            if (value === "POLYANET") {
                entities.push({ type: "POLYANET", row, column });
            } else if (value.endsWith("SOLOON")) {
                const [color] = value.split("_");
                entities.push({ type: "SOLOON", row, column, color: color.toLowerCase() });
            } else if (value.endsWith("COMETH")) {
                const [direction] = value.split("_");
                entities.push({ type: "COMETH", row, column, direction: direction.toLowerCase() });
            }
        }
    }


    console.log(`Creating ${entities.length} entities from goal...`);

    for (const [index, entity] of entities.entries()) {
        try {
            if (entity.type === "POLYANET") {
                await createPolyanet(entity.row, entity.column);
            } else if (entity.type === "SOLOON") {
                await createSoloon(entity.row, entity.column, entity.color);
            } else if (entity.type === "COMETH") {
                await createCometh(entity.row, entity.column, entity.direction);
            }

            console.log(
                `(${index + 1}/${entities.length}) Created ${entity.type} at (${entity.row}, ${entity.column})`
            );
        } catch (err) {
            const reason =
                err.message;
            console.warn(
                `Failed to create ${entity.type} at (${entity.row}, ${entity.column}): ${reason}`
            );
        }
        await sleep(500);
    }

    const updated = await getCurrentMap();
    const updatedGrid = updated?.map?.content;
    let mismatches = 0;

    for (let r = 0; r < goalGrid.length; r++) {
        for (let c = 0; c < goalGrid[r].length; c++) {
            const goalCell = goalGrid[r][c];
            const updatedCell = updatedGrid[r][c];

            const hasEntity =
                updatedCell && typeof updatedCell === "object" && "type" in updatedCell;

            if (goalCell === "SPACE" && hasEntity) mismatches++;

            if (goalCell === "POLYANET" && (!hasEntity || updatedCell.type !== 0)) mismatches++;

            if (
                (goalCell.endsWith("SOLOON") || goalCell.endsWith("COMETH")) &&
                !hasEntity
            ) {
                mismatches++;
            }
        }
    }

    if (mismatches === 0)
        console.log("The map is identical to the goal! All entities match perfectly.");
    else
        console.warn(`${mismatches} mismatches detected. Check the map for missing entities.`);
};
