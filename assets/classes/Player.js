import { Entity } from "./Entity.js"

class Player extends Entity {
  constructor(
    id,
    name,
    icon,
    healthCurrent,
    healthMax
  ) {
    super(
      id,
      name,
      icon,
      healthCurrent,
      healthMax
    )
  }
}

export {
  Player
}