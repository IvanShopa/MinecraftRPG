class Food {
  id
  name
  icon
  heal

  constructor(
    id,
    name,
    icon,
    heal
  ) {
    this.id = id
    this.name = name
    this.icon = icon
    this.heal = heal
  }

  getId() { return this.id }
  getName() { return this.name }
  getIcon() { return this.icon }
  getHeal() { return this.heal }
}

export {
  Food
}