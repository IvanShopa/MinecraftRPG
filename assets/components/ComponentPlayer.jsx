import { useState, useEffect } from "react"
import "../styles/ComponentPlayer.css"

function ComponentPlayer({
  entities,
  entityIndexCurrent,
  setComponent
}) {
  const [healthRed, setHealthRed] = useState(0)
  const [healthGreen, setHealthGreen] = useState(0)
  const [healthRatio, setHealthRatio] = useState(0)

  useEffect(() => {
    const resultRatio =
      entities[entityIndexCurrent].getHealthCurrent() /
      entities[entityIndexCurrent].getHealthMax()
    setHealthRed((1 - resultRatio) * 255)
    setHealthGreen(resultRatio * 255)
    setHealthRatio(resultRatio)
  }, [entities, entityIndexCurrent])

  return (
    <div className="componentPlayer0">
      <div className="componentPlayer1">
        <div className="componentPlayer2">
          <div className="componentPlayer3">
            <img
              className="componentPlayer4"
              src={`assets/icons/${entities[entityIndexCurrent].getIcon()}.png`}
            />
          </div>
          <div className="componentPlayer5">
            {entities[entityIndexCurrent].getName()}
          </div>
        </div>
        <div className="componentPlayer6">
          <div className="componentPlayer7">
            {entities[entityIndexCurrent].getHealthCurrent()} / {entities[entityIndexCurrent].getHealthMax()}
          </div>
          <div className="componentPlayer8">
            <div
              className="componentPlayer9"
              style={{
                backgroundColor: `rgb(${healthRed}, ${healthGreen}, 0)`,
                width: `${healthRatio * 100}%`
              }}
            ></div>
          </div>
        </div>
      </div>
      <div className="componentPlayer10">
        <button
          className="componentPlayer11"
          onClick={() => {
            setComponent("Weapon")
          }}
        >
          Зброя
        </button>
        <button
          className="componentPlayer11"
          onClick={() => {
            setComponent("Food")
          }}
        >
          Їжа
        </button>
      </div>
    </div>
  )
}

export default ComponentPlayer