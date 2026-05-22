const COLORS = {
  0: "transparent",
  1: "#000000",
  2: "#ffffff",
  3: "#ffb347",
  4: "#e6953b",
  5: "#ffd08a",
  6: "#ff6b6b",
};

const CAT_HEAD = [
  1,1,1,1,1,0,0,0,0,0,0,0,1,1,1,1,1,
  1,3,3,3,3,1,0,0,0,0,0,1,3,3,3,3,1,
  1,3,5,5,3,3,1,1,1,1,1,3,3,5,5,3,1,
  1,3,5,3,3,3,4,3,4,3,4,3,3,3,5,3,1,
  1,3,3,3,3,3,4,3,4,3,4,3,3,3,3,3,1,
  1,3,3,3,3,3,3,3,4,3,3,3,3,3,3,3,1,
  1,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,1,
  1,3,3,3,1,1,3,3,3,3,3,1,1,3,3,3,1,
  1,3,3,3,1,1,3,3,3,3,3,1,1,3,3,3,1,
  1,4,4,3,3,3,3,3,6,3,3,3,3,3,4,4,1,
  1,3,3,4,4,3,3,1,3,1,3,3,4,4,3,3,1,
  1,4,3,3,3,3,3,3,3,3,3,3,3,3,3,4,1,
  1,3,4,4,4,3,3,3,3,3,3,3,4,4,4,3,1,
  0,1,3,3,3,3,3,3,3,3,3,3,3,3,3,1,0,
  0,0,1,3,3,3,3,3,3,3,3,3,3,3,1,0,0,
  0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,
];

const CAT_BODY= [
    0,1,3,3,3,3,3,3,3,3,3,3,1,0,
    1,3,3,3,3,3,3,5,5,5,5,3,3,1,
    1,3,3,3,3,1,5,5,5,5,5,5,3,1,
    1,3,3,3,3,1,5,5,5,5,5,5,3,1,
    1,3,3,3,3,1,5,5,5,5,5,5,3,1,
    1,3,3,3,3,1,5,5,5,5,5,5,3,1,
    0,1,3,3,1,3,3,5,5,5,5,3,3,1,
    0,1,1,1,3,3,3,3,3,3,3,3,3,1,
    0,1,3,3,3,3,1,1,1,3,3,3,3,1,
    0,1,3,3,3,1,0,0,0,1,3,3,3,1,
    0,1,3,3,3,1,0,0,0,1,3,3,3,1,
    0,1,1,1,1,1,0,0,0,1,1,1,1,1,
];

const CAT_PAWS = [
    1,1,1,1,1,1,1,0,0,
    3,3,3,3,3,3,3,1,0,
    3,3,3,3,3,3,3,3,1,
    3,3,3,3,3,3,3,3,1,
    3,3,3,3,3,3,3,1,0,
    1,1,1,1,1,1,1,0,0,
]


function createPixelArt(container, pixels, cols) {
  const pixel = container.querySelector(".pixel");

  const PIXEL_SIZE = parseInt(
    getComputedStyle(document.documentElement)
      .getPropertyValue("--pixel-size")
  );

  const rows = Math.ceil(pixels.length / cols);

  const boxShadow = pixels
    .map((pixelValue, index) => {
      if (pixelValue === 0) return null;

      const x = PIXEL_SIZE * (index % cols);
      const y = PIXEL_SIZE * Math.floor(index / cols);

      return `${x}px ${y}px ${COLORS[pixelValue]}`;
    })
    .filter(Boolean)
    .join(",");

  pixel.style.boxShadow = boxShadow;

  container.style.width = `${cols * PIXEL_SIZE}px`;
  container.style.height = `${rows * PIXEL_SIZE}px`;
}

const body = document.querySelector(".body");

const paw = document.querySelector(".paw");

createPixelArt(paw, CAT_PAWS, 9);

createPixelArt(body, CAT_BODY, 14);

const head = document.querySelector(".head");

createPixelArt(head, CAT_HEAD, 17);