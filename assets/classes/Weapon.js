class Weapon {
  id
  name
  icon
  damage

  constructor(
    id,
    name,
    icon,
    damage
  ) {
    this.id = id
    this.name = name
    this.icon = icon
    this.damage = damage
  }

  getId() { return this.id }
  getName() { return this.name }
  getIcon() { return this.icon }
  getDamage() { return this.damage }
}

export {
  Weapon
}