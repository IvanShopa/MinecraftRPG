import { useState, useEffect } from "react"
import "../styles/ComponentEntity.css"

function ComponentEntity({
  entities,
  entityIndexEnter
}) {
  const [healthRed, setHealthRed] = useState(0)
  const [healthGreen, setHealthGreen] = useState(0)
  const [healthRatio, setHealthRatio] = useState(0)

  useEffect(() => {
    const resultRatio =
      entities[entityIndexEnter].getHealthCurrent() /
      entities[entityIndexEnter].getHealthMax()
    setHealthRed((1 - resultRatio) * 255)
    setHealthGreen(resultRatio * 255)
    setHealthRatio(resultRatio)
  }, [entities, entityIndexEnter])

  return (
    <div className="componentEntity0">
      <div className="componentEntity1">
        <div className="componentEntity2">
          <img
            className="componentEntity3"
            src={`assets/icons/${entities[entityIndexEnter].getIcon()}.png`}
          />
        </div>
        <div className="componentEntity4">
          {entities[entityIndexEnter].getName()}
        </div>
      </div>
      <div className="componentEntity5">
        <div className="componentEntity6">
          {entities[entityIndexEnter].getHealthCurrent()} / {entities[entityIndexEnter].getHealthMax()}
        </div>
        <div className="componentEntity7">
          <div
            className="componentEntity8"
            style={{
              backgroundColor: `rgb(${healthRed}, ${healthGreen}, 0)`,
              width: `${healthRatio * 100}%`
            }}
          ></div>
        </div>
      </div>
    </div>
  )
}

export default ComponentEntity