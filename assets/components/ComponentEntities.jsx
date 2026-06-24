import "../styles/ComponentEntities.css"

function ComponentEntities({
  entities,
  componentTarget,
  setEntityIndexEnter,
  setEntityIndexClick,
  setComponentEntity
}) {
  const entitiesData = [
    { side: "left",  index: 0, left: "35%", top: "35%", zIndex: 3 },
    { side: "left",  index: 1, left: "25%", top: "25%", zIndex: 2 },
    { side: "left",  index: 2, left: "15%", top: "35%", zIndex: 1 },
    { side: "right", index: 3, left: "55%", top: "35%", zIndex: 3 },
    { side: "right", index: 4, left: "65%", top: "25%", zIndex: 2 },
    { side: "right", index: 5, left: "75%", top: "35%", zIndex: 1 }
  ]

  function buttonMouseEnter(index) {
    setEntityIndexEnter(index)
    setComponentEntity(true)
  }

  function buttonMouseLeave() {
    setEntityIndexEnter(-1)
    setComponentEntity(false)
  }

  function buttonClick(index) {
    if (
      componentTarget &&
      entities[index].getHealthCurrent() != 0
    ) {
      setEntityIndexClick(index)
    }
  }

  return (
    <div className="componentEntities0">
      {entitiesData
      .filter(entity => entity.side == "left")
      .map((entity, index) => entities[entity.index].getName() != "" &&
        <button
          key={index}
          className="componentEntities1"
          style={{
            left: entity.left,
            top: entity.top,
            zIndex: entity.zIndex
          }}
          onMouseEnter={() => buttonMouseEnter(entity.index)}
          onMouseLeave={() => buttonMouseLeave()}
          onClick={() => buttonClick(entity.index)}
        >
          <img
            className="componentEntities2"
            style={{
              filter: entities[entity.index].getHealthCurrent() != 0 ? "grayscale(0%)" : "grayscale(100%)"
            }}
            src={`assets/icons/${entities[entity.index].getIcon()}.png`}
          />
        </button>
      )}

      {entitiesData
      .filter(entity => entity.side == "right")
      .map((entity, index) => entities[entity.index].getName() != "" &&
        <button
          key={index}
          className="componentEntities1"
          style={{
            left: entity.left,
            top: entity.top,
            zIndex: entity.zIndex
          }}
          onMouseEnter={() => buttonMouseEnter(entity.index)}
          onMouseLeave={() => buttonMouseLeave()}
          onClick={() => buttonClick(entity.index)}
        >
          <img
            className="componentEntities2"
            style={{
              filter: entities[entity.index].getHealthCurrent() != 0 ? "grayscale(0%)" : "grayscale(100%)",
              transform: "scaleX(-1)"
            }}
            src={`assets/icons/${entities[entity.index].getIcon()}.png`}
          />
        </button>
      )}
    </div>
  )
}

export default ComponentEntities