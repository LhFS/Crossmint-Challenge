import { createPolyanetsFromGoal } from "./utils/mapSyncUtils.js";

(async () => {
    try {
        await createPolyanetsFromGoal();
    } catch (err) {
        console.error("POLYanets rebuild failed:", err.message);
    }
})();
