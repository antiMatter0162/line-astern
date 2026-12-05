// Agano-Class Light Cruiser

registerShipType({
  id: "agano",
  nation: "japan",
  label: "Agano-Class Light Cruiser",
  shipNames: ["Agano"],
  shipClass: 2,

  textures: {
    hullStationary: "agano-hull-stationary",
    wakeMoving: "agano-wake",
    wakeAcceleration: "agano-acceleration",
    turretA: "agano-turret-a",
    turretB: "agano-turret-b",
  },
  assetPaths: {
    hullStationary: "assets/Agano.png",
    wakeMoving: "assets/Agano-Wake.png",
    wakeAcceleration: "assets/Agano-Acceleration.png",
    turretA: "assets/Agano Turret A.png",
    turretB: "assets/Agano Turret B.png",
  },

  hullFrameWidth: 960,
  hullFrameHeight: 2220,

  wakeFrameWidth: 960,
  wakeFrameHeight: 2220,
  wakeMovingFrames: 7,
  wakeAccelerationFrames: 61,

  displayWidth: 56,
  displayHeight: 130,
  turretDisplaySize: 15,

  maxHealth: 15500,
  shellAlpha: 600,

  maxSpeed: 67,
  topSpeedKnots: 35,
  acceleration: 49,
  deceleration: 31,
  turnRate: Phaser.Math.DegToRad(19.5),
  rudderRampTimeSeconds: 6,
  collisionRadius: 28,

  turretMounts: [
    { type: "B", dx: 0, dy: -35, baseRotation: Math.PI, arc: "front" },
    { type: "A", dx: 0, dy: -25.5, baseRotation: Math.PI, arc: "front" },
    { type: "B", dx: 0, dy: 44.5, baseRotation: 0, arc: "back" },
  ],
  turretTraverse: Phaser.Math.DegToRad(28),
  turretReloadSeconds: 5.5,

  frontFiringArc: Phaser.Math.DegToRad(285),
  backFiringArc: Phaser.Math.DegToRad(285),

  minFiringDistance: 70,
  maxFiringDistance: 1800,
  historicalRangeKm: 21,

  // Vertical runs across the beam line; horizontal runs perpendicular to it.
  dispersionCurve: {
    vertical: { base: 2.8, coefficient: 0.065, exponent: 0.9 },
    horizontal: { base: 5.0, coefficient: 0.085, exponent: 0.99 },
  },
  dispersionSigma: 1.8,

  turretOriginY: 0.67,
  turretNativeSize: 270,
  barrelCount: 2,
  barrelNativeSpacing: 45,
  barrelNativeMuzzleDy: 59.1,
});
