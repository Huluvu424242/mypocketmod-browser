export function getPocketmodLayout(pageWidth, pageHeight) {
    const halfWidth = pageWidth / 2;
    const rowHeight = pageHeight / 4;

    const leftPages = [2, 3, 4, 5];
    const rightPages = [1, 8, 7, 6];

    const placements = [];

    leftPages.forEach((pageNumber, index) => {
        placements.push({
            pageNumber,
            x: 0,
            y: rowHeight * index,
            width: halfWidth,
            height: rowHeight,
            rotationDeg: 90,
            column: "left",
            row: index,
        });
    });

    rightPages.forEach((pageNumber, index) => {
        placements.push({
            pageNumber,
            x: halfWidth,
            y: rowHeight * index,
            width: halfWidth,
            height: rowHeight,
            rotationDeg: -90,
            column: "right",
            row: index,
        });
    });

    return placements;
}