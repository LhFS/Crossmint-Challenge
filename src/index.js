import { createMapFromGoal } from "./utils/mapSyncUtils.js";

(async () => {
    try {
        await createMapFromGoal();
    } catch (err) {
        console.error("Rebuild failed:", err.message);
    }
})();
