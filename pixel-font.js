// Small reusable 5x7 bitmap font for crisp pixel-style UI labels.
window.PixelFont = (() => {
  const glyphs = {
    A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
    B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
    C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
    D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
    E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
    F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
    G: ["01111", "10000", "10000", "10111", "10001", "10001", "01111"],
    H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
    I: ["11111", "00100", "00100", "00100", "00100", "00100", "11111"],
    J: ["00111", "00010", "00010", "00010", "00010", "10010", "01100"],
    K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
    L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
    M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
    N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
    O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
    P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
    Q: ["01110", "10001", "10001", "10001", "10101", "10010", "01101"],
    R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
    S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
    T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
    U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
    V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
    W: ["10001", "10001", "10001", "10101", "10101", "10101", "01010"],
    X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
    Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
    Z: ["11111", "00001", "00010", "00100", "01000", "10000", "11111"],
    0: ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
    1: ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
    2: ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
    3: ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
    4: ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
    5: ["11111", "10000", "10000", "11110", "00001", "00001", "11110"],
    6: ["01110", "10000", "10000", "11110", "10001", "10001", "01110"],
    7: ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
    8: ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
    9: ["01110", "10001", "10001", "01111", "00001", "00001", "01110"],
    ">": ["10000", "01000", "00100", "00010", "00100", "01000", "10000"],
    "<": ["00001", "00010", "00100", "01000", "00100", "00010", "00001"],
    "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
    "_": ["00000", "00000", "00000", "00000", "00000", "00000", "11111"],
    "/": ["00001", "00010", "00010", "00100", "01000", "01000", "10000"],
    ":": ["00000", "00100", "00100", "00000", "00100", "00100", "00000"],
    ".": ["00000", "00000", "00000", "00000", "00000", "00110", "00110"],
    ",": ["00000", "00000", "00000", "00000", "00110", "00100", "01000"],
    "!": ["00100", "00100", "00100", "00100", "00100", "00000", "00100"],
    "'": ["00100", "00100", "00010", "00000", "00000", "00000", "00000"],
    "?": ["01110", "10001", "00001", "00010", "00100", "00000", "00100"],
    "%": ["11001", "11010", "00100", "01000", "10110", "00110", "00000"],
    "·": ["00000", "00000", "00000", "00100", "00000", "00000", "00000"],
    "—": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
  };

  function measureLine(text, pixelSize) {
    if (text.length === 0) return 0;
    return ((text.length - 1) * 6 + 5) * pixelSize;
  }

  function create(scene, text, options = {}) {
    let currentText = text;
    let currentColor = options.color ?? 0xffffff;
    const pixelSize = options.pixelSize ?? 2;
    const align = options.align ?? "left";
    let anchorX = options.x ?? 0;
    let anchorY = options.y ?? 0;
    const graphics = scene.add.graphics().setDepth(options.depth ?? 0);

    function redraw() {
      const lines = String(currentText).toUpperCase().split("\n");
      const maximumWidth = Math.max(0, ...lines.map((line) => measureLine(line, pixelSize)));
      const left = align === "center" ? anchorX - maximumWidth / 2
        : align === "right" ? anchorX - maximumWidth : anchorX;
      graphics.setPosition(left, anchorY).clear().fillStyle(currentColor, 1);
      lines.forEach((line, lineIndex) => {
        const lineWidth = measureLine(line, pixelSize);
        const lineOffset = align === "center" ? (maximumWidth - lineWidth) / 2
          : align === "right" ? maximumWidth - lineWidth : 0;
        [...line].forEach((character, characterIndex) => {
          const glyph = glyphs[character];
          if (!glyph) return;
          glyph.forEach((row, glyphY) => {
            [...row].forEach((pixel, glyphX) => {
              if (pixel !== "1") return;
              graphics.fillRect(
                lineOffset + (characterIndex * 6 + glyphX) * pixelSize,
                (lineIndex * 9 + glyphY) * pixelSize,
                pixelSize,
                pixelSize,
              );
            });
          });
        });
      });
    }

    graphics.setPixelText = (nextText) => {
      currentText = nextText;
      redraw();
      return graphics;
    };
    graphics.setPixelColor = (nextColor) => {
      currentColor = nextColor;
      redraw();
      return graphics;
    };
    graphics.setPixelPosition = (nextX, nextY) => {
      anchorX = nextX;
      anchorY = nextY;
      redraw();
      return graphics;
    };
    redraw();
    return graphics;
  }

  // Use the same glyphs for HTML editor controls and canvas diagrams.
  function draw(context, text, { x = 0, y = 0, pixelSize = 2, color = "#e8f4f5", align = "left" } = {}) {
    const lines = String(text).toUpperCase().split("\n");
    context.fillStyle = color;
    lines.forEach((line, lineIndex) => {
      const width = measureLine(line, pixelSize);
      const left = align === "center" ? x - width / 2 : align === "right" ? x - width : x;
      [...line].forEach((character, index) => {
        glyphs[character]?.forEach((row, glyphY) => {
          [...row].forEach((pixel, glyphX) => {
            if (pixel === "1") context.fillRect(
              Math.round(left + (index * 6 + glyphX) * pixelSize),
              y + (lineIndex * 9 + glyphY) * pixelSize, pixelSize, pixelSize,
            );
          });
        });
      });
    });
  }

  function createCanvas(text, options = {}) {
    const pixelSize = options.pixelSize ?? 2;
    const lines = String(text).split("\n");
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, ...lines.map((line) => measureLine(line, pixelSize)));
    canvas.height = Math.max(1, (lines.length * 9 - 2) * pixelSize);
    canvas.style.cssText = "image-rendering:pixelated;vertical-align:middle;max-width:100%";
    canvas.setAttribute("aria-label", text);
    canvas.setAttribute("role", "img");
    draw(canvas.getContext("2d"), text, { ...options, pixelSize });
    return canvas;
  }

  return { create, measureLine, draw, createCanvas };
})();
