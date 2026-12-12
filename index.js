// @ts-check


const COLOR = {
    LG: 	"#D3D3D3",
};


/**
 * @param {HTMLCanvasElement} canvas
 * @returns {any}
 */
const main = (canvas) => {
    const ctx = canvas.getContext("2d");
    if (ctx) {
        ctx.fillStyle = COLOR.LG;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    requestAnimationFrame(() => main(canvas));
};


/**
 * @type {HTMLCanvasElement | null}
 */
const canvas = document.querySelector("#screen");
!canvas ? console.error("CANVAS: error canvas not found line, code 0") : requestAnimationFrame(() => main(canvas));

