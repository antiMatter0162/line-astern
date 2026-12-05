// USS South Dakota (BB-57), fitted as a division flagship.

registerShipType({
  id: "south-dakota",
  nation: "us",
  label: "USS South Dakota (BB-57)",
  shipNames: ["South Dakota"],
  shipClass: 0,

  textures: {
    hullStationary: "south-dakota-hull-stationary",
    wakeMoving: "south-dakota-wake",
    wakeAcceleration: "south-dakota-acceleration",
    turretA: "south-dakota-turret-a",
    turretB: "south-dakota-turret-b",
    turretC: "south-dakota-turret-c",
  },
  assetPaths: {
    hullStationary: "assets/South Dakota.png",
    wakeMoving: "assets/South Dakota-Wake.png",
    wakeAcceleration: "assets/South Dakota-Acceleration.png",
    turretA: "assets/South Dakota Turret A.png",
    turretB: "assets/South Dakota Turret B.png",
    turretC: "assets/South Dakota Turret C.png",
  },

  hullFrameWidth: 960,
  hullFrameHeight: 2400,
  // Stepped outline of the octagonal forward housing in hull texture pixels.
  superstructureOverhang: [
    [405, 1200], [555, 1200], [555, 1230], [570, 1230],
    [570, 1260], [585, 1260], [585, 1290], [600, 1290],
    [600, 1335], [585, 1335], [585, 1380], [570, 1380],
    [570, 1410], [540, 1410], [540, 1425], [420, 1425],
    [420, 1410], [390, 1410], [390, 1380], [375, 1380],
    [375, 1335], [360, 1335], [360, 1290], [375, 1290],
    [375, 1260], [390, 1260], [390, 1230], [405, 1230],
  ],
  wakeFrameWidth: 960,
  wakeFrameHeight: 2220,
  wakeMovingFrames: 7,
  wakeAccelerationFrames: 41,

  displayWidth: 56,
  displayHeight: 140,
  turretDisplaySize: 22,
  turretNativeSize: 420,
  barrelNativeMuzzleDy: 266.4,

  maxHealth: 74000,
  shellAlpha: 3500,
  maxSpeed: 53.2,
  topSpeedKnots: 27.8,
  acceleration: 44,
  deceleration: 43,
  turnRate: Phaser.Math.DegToRad(10),
  rudderRampTimeSeconds: 8,
  collisionRadius: 29,

  turretMounts: [
    { type: "B", dx: 0, dy: -22, baseRotation: Math.PI, arc: "front" },
    { type: "A", dx: 0, dy: -6, baseRotation: Math.PI, arc: "front" },
    { type: "C", dx: 0, dy: 46, baseRotation: 0, arc: "back" },
  ],
  turretTraverse: Phaser.Math.DegToRad(18),
  turretReloadSeconds: 22,
  frontFiringArc: Phaser.Math.DegToRad(265),
  backFiringArc: Phaser.Math.DegToRad(270),

  minFiringDistance: 120,
  maxFiringDistance: 3000,
  historicalRangeKm: 33.7,
  secondaryBatteryLabel: "8 TWIN 5-IN MOUNTS",
});
