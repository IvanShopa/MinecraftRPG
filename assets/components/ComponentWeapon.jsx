import { useState, useEffect } from "react"
import { Mob } from "../classes/Mob.js"
import "../styles/ComponentWeapon.css"

function ComponentWeapon({
  weapons,
  entities,
  setEntities,
  entityIndexClick,
  setEntityIndexClick,
  componentTarget,
  setComponentTarget,
  setComponent
}) {
  const [tooltip, setTooltip] = useState({
    visible: false,
    text: ""
  })
  
  const [currentPage, setCurrentPage] = useState(0)

  const weaponsPage = 4

  const [weapon, setWeapon] = useState(null)

  useEffect(() => {
    if (
      entityIndexClick != -1 &&
      entities[entityIndexClick] instanceof Mob
    ) {
      entities[entityIndexClick].setHealthCurrent(-weapon.getDamage())

      fetch("http://localhost:5001/api/updateHealthCurrentMob", {
        headers: { "content-type": "application/json" },
        method: "post",
        body: JSON.stringify({
          id: entities[entityIndexClick].getId(),
          healthCurrent: entities[entityIndexClick].getHealthCurrent()
        })
      })

      setEntities([...entities])
      
      setEntityIndexClick(-1)
      setComponentTarget(false)
      setComponent("DefeatOrWinOrNext")
    }
  }, [entityIndexClick])

  if (componentTarget) {
    return (
      <div className="componentWeapon0">   
        <div className="componentWeapon9">
          Оберіть моба
        </div>
        <div className="componentWeapon10">
          <button
            className="componentWeapon11"
            onClick={() => {
              setWeapon(null)
              setComponentTarget(false)
            }}
          >
            Повернутися
          </button>
        </div>
      </div>
    )
  }
  
  return (
    <div className="componentWeapon0">
      {tooltip.visible &&
        <div className="componentWeapon1">{tooltip.text}</div>
      }
      <div className="componentWeapon2">
        <div className="componentWeapon3">
          {currentPage > 0 &&
            <button
              className="componentWeapon4"
              onClick={() => {
                setCurrentPage(currentPage - 1)
              }}
            >
              &lt;
            </button>
          }
          <div className="componentWeapon5">
            {weapons
            .slice(currentPage * weaponsPage, (currentPage + 1) * weaponsPage)
            .map((weapon, index) =>
              <button
                key={index}
                className="componentWeapon6"
                onMouseEnter={() => {
                  setTooltip({
                    visible: true,
                    text: `Завдає -${weapon.getDamage()} здоров’я мобу`
                  })
                }}
                onMouseLeave={() => {
                  setTooltip({
                    visible: false,
                    text: ``
                  })
                }}
                onClick={() => {
                  setWeapon(weapon)
                  setComponentTarget(true)
                }}
              >
                <img
                  className="componentWeapon7"
                  src={`/assets/icons/${weapon.getIcon()}.png`}
                />
                <div className="componentWeapon8">
                  {weapon.getName()}
                </div>
              </button>
            )}
          </div>
          {(currentPage + 1) * weaponsPage < weapons.length &&
            <button
              className="componentWeapon4"
              onClick={() => {
                setCurrentPage(currentPage + 1)
              }}
            >
              &gt;
            </button>
          }
        </div>
        <button
          className="componentWeapon4"
          onClick={() => {
            setComponent("Player")
          }}
        >
          Повернутися
        </button>
      </div>
    </div>
  )
}

export default ComponentWeapon