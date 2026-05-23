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

const CAT_BODY = [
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
];

const root = document.documentElement;

const elements = {
  head: document.querySelector(".head"),
  body: document.querySelector(".body"),
  paw: document.querySelector(".paw"),
};

const inputs = {
  primary: document.querySelector("#cat-primary"),
  shadow: document.querySelector("#cat-shadow"),
  light: document.querySelector("#cat-light"),
  scale: document.querySelector("#cat-scale"),
};

const catParts = [
  {
    element: elements.head,
    pixels: CAT_HEAD,
    cols: 17,
  },
  {
    element: elements.body,
    pixels: CAT_BODY,
    cols: 14,
  },
  {
    element: elements.paw,
    pixels: CAT_PAWS,
    cols: 9,
  },
];

function getPixelSize(element) {
  return parseInt(
    getComputedStyle(element)
      .getPropertyValue("--pixel-size")
  );
}

function createBoxShadow(pixels, cols, pixelSize) {
  return pixels
    .map((pixelValue, index) => {
      if (pixelValue === 0) return null;

      const x = pixelSize * (index % cols);
      const y = pixelSize * Math.floor(index / cols);

      return `${x}px ${y}px ${COLORS[pixelValue]}`;
    })
    .filter(Boolean)
    .join(",");
}

function renderPixelArt(container, pixels, cols) {
  const pixel = container.querySelector(".pixel");

  const pixelSize = getPixelSize(root);

  const rows = Math.ceil(pixels.length / cols);

  pixel.style.boxShadow = createBoxShadow(
    pixels,
    cols,
    pixelSize
  );

  container.style.width = `${cols * pixelSize}px`;
  container.style.height = `${rows * pixelSize}px`;
}

function renderCat() {
  catParts.forEach((part) => {
    renderPixelArt(
      part.element,
      part.pixels,
      part.cols
    );
  });
}

function updateColorVariables() {
  root.style.setProperty(
    "--cat-primary",
    inputs.primary.value
  );

  root.style.setProperty(
    "--cat-shadow",
    inputs.shadow.value
  );

  root.style.setProperty(
    "--cat-light",
    inputs.light.value
  );
}

function syncColorsObject() {
  COLORS[3] = getComputedStyle(root)
    .getPropertyValue("--cat-primary")
    .trim();

  COLORS[4] = getComputedStyle(root)
    .getPropertyValue("--cat-shadow")
    .trim();

  COLORS[5] = getComputedStyle(root)
    .getPropertyValue("--cat-light")
    .trim();
}

function updateColors() {
  updateColorVariables();

  syncColorsObject();

  renderCat();
}

function updateScale() {
  root.style.setProperty(
    "--cat-scale",
    inputs.scale.value
  );
}

function bindColorEvents() {
  inputs.primary.addEventListener(
    "input",
    updateColors
  );

  inputs.shadow.addEventListener(
    "input",
    updateColors
  );

  inputs.light.addEventListener(
    "input",
    updateColors
  );
}

function bindScaleEvents() {
  inputs.scale.addEventListener(
    "input",
    updateScale
  );
}

function bindEvents() {
  bindColorEvents();
  bindScaleEvents();
}

function init() {
  bindEvents();

  updateColors();
  updateScale();

  renderCat();
}

init();