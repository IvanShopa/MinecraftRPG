class Entity {
  id
  name
  icon
  healthCurrent
  healthMax

  constructor(
    id,
    name,
    icon,
    healthCurrent,
    healthMax
  ) {
    this.id = id
    this.name = name
    this.icon = icon
    this.healthCurrent = healthCurrent
    this.healthMax = healthMax
  }

  getId() { return this.id }
  getName() { return this.name }
  getIcon() { return this.icon }
  getHealthCurrent() { return this.healthCurrent }
  getHealthMax() { return this.healthMax }

  setHealthCurrent(value) {
    this.healthCurrent += value
    if (this.healthCurrent < 0) {
      this.healthCurrent = 0
    }
    if (this.healthCurrent > this.healthMax) {
      this.healthCurrent = this.healthMax
    }
  }
}

export {
  Entity
}