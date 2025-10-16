export const getPolyanetCrossCoords = () => {
    const coords = [];

    const start = 2;
    const end = 8;

    for (let row = start; row <= end; row++) {
        const colLeft = start + (row - start);
        const colRight = end - (row - start);

        coords.push({ row, column: colLeft });
        if (colLeft !== colRight) {
            coords.push({ row, column: colRight });
        }
    }

    return coords;
};
