// Launch menu renderer with main-menu, levels, boot camp, and Ship-pedia pages.
window.createStartScreen = function createStartScreen(scene, onSelectMode, onExitGame) {
  console.log("levels:", window.LEVEL_DATA.levels.map((l) => l.id));
  const width = 1280;
  const height = 800;
  const leftWidth = 430;
  const depth = 100;
  const objects = [];
  const mainPageObjects = [];
  const levelsPageObjects = [];
  const bootCampPageObjects = [];
  const subPageObjects = [];
  const shipPediaObjects = [];
  const shipTypes = Object.values(SHIP_TYPES);
  const shipsPerPage = 6;
  let shipPage = 0;
  let inspectedShip = null;
  let previewArcs = null;
  let showPreviewArcs = false;
  let currentPage = "main";
  let chapterExpanded = false;
  let hoveredLevelId = null;

  function bindLevelHover(button, levelId, enabled) {
    button.setInteractive({ useHandCursor: enabled })
      .on("pointerover", () => {
        if (enabled) button.setFillStyle(0x187568);
        hoveredLevelId = levelId;
        refreshLevelDescription();
      })
      .on("pointerout", () => {
        button.setFillStyle(enabled ? 0x12584f : 0x263943);
        if (hoveredLevelId === levelId) {
          hoveredLevelId = null;
          refreshLevelDescription();
        }
      });
    if (enabled) button.on("pointerdown", () => onSelectMode(levelId));
  }

  const background = scene.add.rectangle(width / 2, height / 2, width, height, 0x071824)
    .setDepth(depth);
  const leftColumn = scene.add.rectangle(leftWidth / 2, height / 2, leftWidth, height, 0x0a202d)
    .setDepth(depth + 1);
  const separator = scene.add.rectangle(leftWidth, height / 2, 3, height, 0x1abc9c)
    .setDepth(depth + 2);
  objects.push(background, leftColumn, separator);

  objects.push(addPixelText(scene, "LINE OF\nBATTLE", 60, 104, 6, 0xe8f4f5, depth + 3));
  const mainSubtitle = addPixelText(scene, "COMMAND THE FLEET", 62, 258, 2, 0x56d8c3, depth + 3);
  const levelsSubtitle = addPixelText(scene, "SELECT A CHAPTER", 62, 258, 2, 0x56d8c3, depth + 3);
  const bootCampSubtitle = addPixelText(scene, "SELECT A TUTORIAL", 62, 258, 2, 0x56d8c3, depth + 3);
  objects.push(mainSubtitle, levelsSubtitle, bootCampSubtitle);
  const divider = scene.add.rectangle(60, 302, 300, 2, 0x315260)
    .setOrigin(0, 0.5).setDepth(depth + 3);
  objects.push(divider);
  const mainHeading = addPixelText(scene, "MODES", 62, 337, 2, 0x8baab4, depth + 3);
  const levelsHeading = addPixelText(scene, "LEVELS", 62, 337, 2, 0x8baab4, depth + 3);
  const bootCampHeading = addPixelText(scene, "BOOT CAMP", 62, 337, 2, 0x8baab4, depth + 3);
  objects.push(mainHeading, levelsHeading, bootCampHeading);
  mainPageObjects.push(mainSubtitle, mainHeading);
  levelsPageObjects.push(levelsSubtitle, levelsHeading);
  bootCampPageObjects.push(bootCampSubtitle, bootCampHeading);

  const menuLeft = 60;
  const menuCenterX = menuLeft + 150;
  const levelsButton = scene.add.rectangle(menuCenterX, 399, 300, 58, 0x12584f)
    .setDepth(depth + 3)
    .setInteractive({ useHandCursor: true });
  const levelsLabel = window.PixelFont.create(scene, "> LEVELS", {
    x: menuCenterX,
    y: 399 - 7 * 4 / 2,
    pixelSize: 4,
    color: 0xe8f4f5,
    depth: depth + 4,
    align: "center",
  });
  levelsButton
    .on("pointerover", () => levelsButton.setFillStyle(0x187568))
    .on("pointerout", () => levelsButton.setFillStyle(0x12584f))
    .on("pointerdown", () => {
      currentPage = "levels";
      chapterExpanded = false;
      refreshPage();
    });
  objects.push(levelsButton, levelsLabel);
  mainPageObjects.push(levelsButton, levelsLabel);

  const bootCampButton = scene.add.rectangle(menuCenterX, 469, 300, 58, 0x12584f)
    .setDepth(depth + 3)
    .setInteractive({ useHandCursor: true });
  const bootCampLabel = window.PixelFont.create(scene, "> BOOT CAMP", {
    x: menuCenterX,
    y: 469 - 7 * 4 / 2,
    pixelSize: 4,
    color: 0xe8f4f5,
    depth: depth + 4,
    align: "center",
  });
  bootCampButton
    .on("pointerover", () => bootCampButton.setFillStyle(0x187568))
    .on("pointerout", () => bootCampButton.setFillStyle(0x12584f))
    .on("pointerdown", () => {
      currentPage = "boot-camp";
      refreshPage();
    });
  objects.push(bootCampButton, bootCampLabel);
  mainPageObjects.push(bootCampButton, bootCampLabel);

  const shipPediaButton = scene.add.rectangle(menuCenterX, 539, 300, 58, 0x12584f)
    .setDepth(depth + 3)
    .setInteractive({ useHandCursor: true })
    .on("pointerover", () => shipPediaButton.setFillStyle(0x187568))
    .on("pointerout", () => shipPediaButton.setFillStyle(0x12584f))
    .on("pointerdown", () => {
      currentPage = "ship-pedia";
      shipPage = 0;
      inspectedShip = null;
      refreshPage();
    });
  const shipPediaLabel = window.PixelFont.create(scene, "> SHIP-PEDIA", {
    x: menuCenterX, y: 525, pixelSize: 4, color: 0xe8f4f5, depth: depth + 4, align: "center",
  });
  objects.push(shipPediaButton, shipPediaLabel);
  mainPageObjects.push(shipPediaButton, shipPediaLabel);

  // Placeholder tutorials stay disabled until their level data is available.
  Array.from({ length: 5 }, (_, index) => {
    const levelId = `tutorial_${index + 1}`;
    const y = 399 + index * 40;
    const enabled = window.LEVEL_DATA.levels.some((level) => level.id === levelId);
    const button = scene.add.rectangle(menuCenterX, y, 300, 32,
      enabled ? 0x12584f : 0x263943).setDepth(depth + 3);
    bindLevelHover(button, levelId, enabled);
    const label = window.PixelFont.create(scene, levelId, {
      x: menuCenterX,
      y: y - 7 * 2 / 2,
      pixelSize: 2,
      color: enabled ? 0xe8f4f5 : 0x71818a,
      depth: depth + 4,
      align: "center",
    });
    objects.push(button, label);
    bootCampPageObjects.push(button, label);
  });

  const chapterButton = scene.add.rectangle(menuCenterX, 399, 300, 58, 0x103746)
    .setDepth(depth + 3)
    .setInteractive({ useHandCursor: true });
  const chapterLabel = window.PixelFont.create(scene, "> CHAPTER 1: PACIFIC SKIRMISH", {
    x: menuCenterX,
    y: 399 - 7 * 1.5 / 2,
    pixelSize: 1.5,
    color: 0xc3d9df,
    depth: depth + 4,
    align: "center",
  });
  chapterButton
    .on("pointerover", () => chapterButton.setFillStyle(0x174b5d))
    .on("pointerout", () => chapterButton.setFillStyle(0x103746))
    .on("pointerdown", () => {
      chapterExpanded = !chapterExpanded;
      refreshPage();
    });
  objects.push(chapterButton, chapterLabel);
  levelsPageObjects.push(chapterButton, chapterLabel);

  const levelRows = Array.from({ length: 5 }, (_, index) => {
    const levelNumber = index + 1;
    const levelId = `1-${levelNumber}`;                                   // NEW
    const y = 434 + index * 30;
    const enabled = window.LEVEL_DATA.levels.some((l) => l.id === levelId); // CHANGED
    const button = scene.add.rectangle(
      menuCenterX + 10,
      y + 14,
      280,
      28,
      enabled ? 0x12584f : 0x263943,
    ).setDepth(depth + 3);
    bindLevelHover(button, levelId, enabled);
    const label = window.PixelFont.create(scene, `LEVEL ${levelId}`, {    // CHANGED (optional, same output)
      x: menuCenterX + 10,
      y: y + 7,
      pixelSize: 2,
      color: enabled ? 0xe8f4f5 : 0x71818a,
      depth: depth + 4,
      align: "center",
    });
    objects.push(button, label);
    levelsPageObjects.push(button, label);
    return { button, label };
  });

  const backButton = scene.add.rectangle(menuCenterX, 620, 300, 38, 0x103746)
    .setDepth(depth + 3)
    .setInteractive({ useHandCursor: true })
    .on("pointerover", () => backButton.setFillStyle(0x174b5d))
    .on("pointerout", () => backButton.setFillStyle(0x103746))
    .on("pointerdown", () => {
      currentPage = "main";
      refreshPage();
    });
  const backLabel = window.PixelFont.create(scene, "< BACK TO MENU", {
    x: menuCenterX,
    y: 620 - 7 * 2 / 2,
    pixelSize: 2,
    color: 0xe8f4f5,
    depth: depth + 4,
    align: "center",
  });
  objects.push(backButton, backLabel);
  subPageObjects.push(backButton, backLabel);

  function refreshPage() {
    clearShipPedia();
    const onShipPedia = currentPage === "ship-pedia";
    objects.forEach((object) => object.setVisible(!onShipPedia));
    if (onShipPedia) {
      drawShipPedia();
      return;
    }
    hoveredLevelId = null;
    refreshLevelDescription();
    const onMainPage = currentPage === "main";
    mainPageObjects.forEach((object) => object.setVisible(onMainPage));
    const onLevelsPage = currentPage === "levels";
    levelsPageObjects.forEach((object) => object.setVisible(onLevelsPage));
    bootCampPageObjects.forEach((object) => object.setVisible(currentPage === "boot-camp"));
    subPageObjects.forEach((object) => object.setVisible(!onMainPage));
    chapterLabel.setPixelText(`${chapterExpanded ? "v" : ">"} CHAPTER 1: PACIFIC SKIRMISH`);
    levelRows.forEach(({ button, label }) => {
      button.setVisible(onLevelsPage && chapterExpanded);
      label.setVisible(onLevelsPage && chapterExpanded);
    });
  }

  const exitY = 653;
  const exitButtonWidth = 300;
  const exitButtonHeight = 58;
  const exitButtonCenterX = 210;
  const exitButton = scene.add.rectangle(
    exitButtonCenterX,
    exitY + exitButtonHeight / 2,
    exitButtonWidth,
    exitButtonHeight,
    0x7a2828,
  )
    .setDepth(depth + 3)
    .setInteractive({ useHandCursor: true })
    .on("pointerover", () => exitButton.setFillStyle(0x9a3434))
    .on("pointerout", () => exitButton.setFillStyle(0x7a2828))
    .on("pointerdown", () => onExitGame?.());
  const exitLabel = window.PixelFont.create(scene, "> EXIT GAME", {
    x: exitButtonCenterX,
    y: exitY + (exitButtonHeight - 7 * 4) / 2,
    pixelSize: 4,
    color: 0xe8f4f5,
    depth: depth + 4,
    align: "center",
  });
  objects.push(exitButton, exitLabel);

  objects.push(addPixelText(scene, "FAIR WINDS AND FOLLOWING SEAS", 62, 747, 1, 0x54727d, depth + 3));

  // Keep the right-side art area as a simple placeholder until artwork is ready.
  const portraitPanel = scene.add.rectangle(855, 400, 790, 800, 0x0b2a3a)
    .setStrokeStyle(2, 0x1c4859)
    .setDepth(depth + 1);
  const sign = scene.add.rectangle(855, 400, 590, 250, 0x0a202d)
    .setStrokeStyle(4, 0x315260)
    .setDepth(depth + 2);
  const signTop = addPixelText(scene, "ARTWORK AREA", 784, 350, 2, 0x71909b, depth + 3);
  const signTitle = addPixelText(scene, "PLACEHOLDER", 725, 399, 4, 0xe8f4f5, depth + 3);
  const signRule = scene.add.rectangle(855, 458, 300, 2, 0x1abc9c)
    .setDepth(depth + 3);
  objects.push(portraitPanel, sign, signTop, signTitle, signRule);

  const descriptionTitle = addPixelText(scene, "", 600, 305, 3, 0xe8f4f5, depth + 3);
  const descriptionBody = addPixelText(scene, "", 600, 370, 2, 0xc3d9df, depth + 3);
  objects.push(descriptionTitle, descriptionBody);

  function wrapDescription(text, maxCharacters) {
    return String(text).split("\n").map((paragraph) => {
      const words = paragraph.match(new RegExp(`\\S{1,${maxCharacters}}`, "g")) || [];
      const lines = [""];
      words.forEach((word) => {
        const index = lines.length - 1;
        if (lines[index] && lines[index].length + word.length + 1 > maxCharacters) {
          lines.push(word);
        } else {
          lines[index] += `${lines[index] ? " " : ""}${word}`;
        }
      });
      return lines.join("\n");
    }).join("\n");
  }

  function refreshLevelDescription() {
    if (currentPage === "ship-pedia") return;
    const hasHover = hoveredLevelId != null;
    signTop.setVisible(!hasHover);
    signTitle.setVisible(!hasHover);
    signRule.setVisible(!hasHover);
    descriptionTitle.setVisible(hasHover);
    descriptionBody.setVisible(hasHover);
    if (!hasHover) return;
    const level = window.LEVEL_DATA.levels.find((candidate) => candidate.id === hoveredLevelId);
    descriptionTitle.setPixelText(wrapDescription(level?.name || hoveredLevelId, 28));
    descriptionBody.setPixelText(wrapDescription(
      level?.description || "Description coming soon.", 42,
    ));
  }
  function clearShipPedia() {
    shipPediaObjects.forEach((object) => object.destroy());
    shipPediaObjects.length = 0;
    previewArcs = null;
  }

  function drawShipPreview(stats, x, y, scale, panel) {
    const hull = scene.add.image(x, y, stats.textures.hullStationary)
      .setDisplaySize(stats.displayWidth * scale, stats.displayHeight * scale)
      .setDepth(depth + 2);
    shipPediaObjects.push(hull);
    const turrets = createTurrets(scene, x, y, stats, null);
    for (const { sprite, dx, dy } of turrets) {
      sprite.setPosition(x + dx * scale, y + dy * scale)
        .setDisplaySize(stats.turretDisplaySize * scale, stats.turretDisplaySize * scale)
        .setDepth(depth + sprite.depth);
      shipPediaObjects.push(sprite);
    }
    const overhang = createSuperstructureOverhang(scene, hull, stats);
    if (overhang) shipPediaObjects.push(overhang);
    if (!panel) return;

    const clip = scene.make.graphics({ add: false });
    const bounds = panel.getBounds();
    // Extend the arcs past the farthest corner so the mask hides their curved edges.
    const arcRadius = Math.hypot(bounds.width, bounds.height) + 2;
    // Keep the arc strokes inside the panel's two-pixel border.
    clip.fillRect(bounds.x + 1, bounds.y + 1, bounds.width - 2, bounds.height - 2);
    const mask = clip.createGeometryMask();
    previewArcs = scene.add.graphics().setDepth(depth + 3)
      .setMask(mask)
      .setVisible(showPreviewArcs);
    previewArcs.once("destroy", () => {
      mask.destroy();
      clip.destroy();
    });
    shipPediaObjects.push(previewArcs);

    for (const { sprite, arc, rotationOffset } of turrets) {
      const rear = arc === "back";
      const angle = rotationOffset + stats.turretForwardAngle;
      const halfArc = (rear ? stats.backFiringArc : stats.frontFiringArc) / 2;
      const color = rear ? 0x00aaff : 0xffaa00;
      previewArcs.fillStyle(color, 0.07);
      previewArcs.lineStyle(2, color, 0.5);
      previewArcs.beginPath();
      previewArcs.moveTo(sprite.x, sprite.y);
      previewArcs.arc(sprite.x, sprite.y, arcRadius, angle - halfArc, angle + halfArc);
      previewArcs.closePath();
      previewArcs.fillPath();
      previewArcs.strokePath();
    }
  }

  function drawShipPedia() {
    const flag = (stats, x, y) => {
      if (!stats.nation) return;
      const image = scene.add.image(x, y, `flag-${stats.nation}`)
        .setOrigin(0, 0)
        .setDisplaySize(33, 22)
        .setDepth(depth + 4);
      shipPediaObjects.push(image);
    };
    const rect = (x, y, w, h, color, layer = 1) => {
      const object = scene.add.rectangle(x, y, w, h, color).setDepth(depth + layer);
      shipPediaObjects.push(object);
      return object;
    };
    const label = (text, x, y, pixelSize, color = 0xe8f4f5, align = "left") => {
      const object = window.PixelFont.create(scene, text, {
        x, y, pixelSize, color, depth: depth + 4, align,
      });
      shipPediaObjects.push(object);
      return object;
    };
    const select = (object, action, border = 0x315260, reveal = []) => {
      object.setStrokeStyle(2, border)
        .setInteractive({ useHandCursor: true })
        .on("pointerover", () => {
          object.setStrokeStyle(2, 0x56d8c3);
          reveal.forEach((item) => item.setVisible(true));
        })
        .on("pointerout", () => {
          object.setStrokeStyle(2, border);
          reveal.forEach((item) => item.setVisible(false));
        })
        .on("pointerdown", action);
    };
    const button = (text, x, y, action, buttonWidth = 230, pixelSize = 2) => {
      select(rect(x, y, buttonWidth, 42, 0x103746), action);
      label(text, x, y - 7 * pixelSize / 2, pixelSize, 0xe8f4f5, "center");
    };

    rect(width / 2, height / 2, width, height, 0x071824, 0);
    rect(width / 2, 106, 1160, 2, 0x1abc9c);
    label("SHIP-PEDIA", 60, 49, 4, 0x56d8c3);
    button(inspectedShip ? "< BACK TO SHIPS" : "< BACK TO MENU", 1105, 63, closeShipPediaPage);

    if (inspectedShip) {
      const stats = inspectedShip;
      const previewPanel = rect(348, 415, 576, 554, 0x0b2a3a).setStrokeStyle(2, 0x315260);
      for (let x = 84; x <= 612; x += 24) rect(x, 415, 1, 550, x === 348 ? 0x315260 : 0x153747);
      for (let y = 151; y <= 679; y += 24) rect(348, y, 572, 1, 0x153747);
      drawShipPreview(stats, 348, 415, Math.min(494 / stats.displayHeight, 500 / stats.displayWidth), previewPanel);
      flag(stats, 76, 154);

      rect(940, 415, 560, 554, 0x0a202d).setStrokeStyle(2, 0x315260);
      label(wrapDescription(stats.label, 21), 692, 167, 4);
      rect(940, 251, 496, 2, 0x1abc9c);
      const accelerationRating = stats.acceleration > 47 ? "FAST"
        : stats.acceleration >= 40 ? "MEDIUM" : "SLOW";
      const sections = [
        ["SHIP PERFORMANCE", [
          ["HEALTH", stats.maxHealth],
          ["TOP SPEED", stats.topSpeedKnots == null ? "UNKNOWN" : `${stats.topSpeedKnots} KN`],
          ["ACCELERATION", accelerationRating],
        ]],
        ["MAIN BATTERY", [
          ["RELOAD", `${stats.turretReloadSeconds} S`],
          ["MAX RANGE", stats.historicalRangeKm == null ? "UNKNOWN" : `${stats.historicalRangeKm} KM`],
        ]],
      ];
      sections.forEach(([heading, rows], section) => {
        const top = 278 + section * 198;
        label(heading, 692, top, 2, 0x56d8c3);
        rows.forEach(([name, value], index) => {
          const y = top + 42 + index * 34;
          rect(940, y, 496, 30, index % 2 === 0 ? 0x103040 : 0x0c2735);
          label(name, 704, y - 7, 2, 0x9ebec8);
          label(String(value), 1176, y - 7, 2, 0xe8f4f5, "right");
        });
      });

      const shipIndex = shipTypes.indexOf(stats);
      if (shipTypes.length > 1) {
        const browse = (direction) => {
          const next = (shipIndex + direction + shipTypes.length) % shipTypes.length;
          inspectedShip = shipTypes[next];
          shipPage = Math.floor(next / shipsPerPage);
          refreshPage();
        };
        button("<", 548, 741, () => browse(-1), 54, 4);
        label(`${shipIndex + 1} / ${shipTypes.length}`, 640, 734, 2, 0xc3d9df, "center");
        button(">", 732, 741, () => browse(1), 54, 4);
      }
    } else {
      const pageCount = Math.ceil(shipTypes.length / shipsPerPage);
      const cards = shipTypes.slice(shipPage * shipsPerPage, (shipPage + 1) * shipsPerPage);
      cards.forEach((stats, index) => {
        const rowSize = Math.min(3, cards.length - Math.floor(index / 3) * 3);
        const x = width / 2 + (index % 3 - (rowSize - 1) / 2) * 242;
        const y = cards.length <= 3 ? 400 : 265 + Math.floor(index / 3) * 278;
        const cardHeight = cards.length <= 3 ? 334 : 244;
        const cardTop = y - cardHeight / 2;
        const cardBottom = y + cardHeight / 2;
        const firstCardObject = shipPediaObjects.length;
        rect(x + 5, y + 7, 192, cardHeight, 0x040e16);
        const card = rect(x, y, 192, cardHeight, 0x153341);
        rect(x, y, 174, cardHeight - 18, 0x0b2737).setStrokeStyle(1, 0x547480);
        for (const side of [-1, 1]) {
          rect(x + side * 76, cardTop + 20, 8, 2, 0xa9bcb4);
          rect(x + side * 76, cardBottom - 20, 8, 2, 0xa9bcb4);
        }
        drawShipPreview(stats, x, y - 11, Math.min((cardHeight - 70) / stats.displayHeight, 138 / stats.displayWidth));
        flag(stats, x - 76, cardTop + 28);
        const nameplate = rect(x, cardBottom - 23, 174, 28, 0x12584f, 3).setVisible(false);
        const name = stats.shipNames[0] || stats.label;
        const nameLabel = label(name, x, cardBottom - 30, 2, 0xe8f4f5, "center").setVisible(false);
        const cardObjects = shipPediaObjects.splice(firstCardObject);
        cardObjects.sort((a, b) => a.depth - b.depth);
        cardObjects.forEach((item) => item.setPosition(item.x - x, item.y - y));
        const cardGroup = scene.add.container(x, y, cardObjects).setDepth(depth + 1);
        shipPediaObjects.push(cardGroup);
        select(card, () => {
          inspectedShip = stats;
          refreshPage();
        }, 0x9bb3af, [nameplate, nameLabel]);
        card.on("pointerover", () => cardGroup.setScale(1.04))
          .on("pointerout", () => cardGroup.setScale(1));
      });
      if (pageCount > 1) {
        label(`PAGE ${shipPage + 1} / ${pageCount}`, width / 2, 735, 2, 0xc3d9df, "center");
        if (shipPage > 0) button("< PREVIOUS", 397, 742, () => { shipPage--; refreshPage(); });
        if (shipPage + 1 < pageCount) button("NEXT >", 883, 742, () => { shipPage++; refreshPage(); });
      }
    }
    scene.cameras.main.ignore(shipPediaObjects);
  }

  function closeShipPediaPage() {
    if (inspectedShip) inspectedShip = null;
    else currentPage = "main";
    showPreviewArcs = false;
    refreshPage();
  }

  refreshPage();

  scene.cameras.main.ignore(objects);
  return {
    hide() {
      hoveredLevelId = null;
      showPreviewArcs = false;
      clearShipPedia();
      objects.forEach((object) => object.setVisible(false));
    },
    back() {
      if (currentPage === "ship-pedia") closeShipPediaPage();
    },
    togglePreviewArcs() {
      if (!previewArcs) return;
      showPreviewArcs = !showPreviewArcs;
      previewArcs.setVisible(showPreviewArcs);
    },
    show(page) {
      if (page) currentPage = page;
      if (page === "levels") chapterExpanded = true;
      refreshPage();
    },
  };
};

function addPixelText(scene, text, x, y, pixelSize, color, depth) {
  return window.PixelFont.create(scene, text, { x, y, pixelSize, color, depth });
}
