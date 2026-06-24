import { Entity } from "./Entity.js"

class Mob extends Entity {
  damage

  constructor(
    id,
    name,
    icon,
    healthCurrent,
    healthMax,
    damage
  ) {
    super(
      id,
      name,
      icon,
      healthCurrent,
      healthMax
    )
    this.damage = damage
  }

  getDamage() { return this.damage }
}

export {
  Mob
}