import { useState, useEffect } from "react"
import { Player } from "../classes/Player.js"
import "../styles/ComponentFood.css"

function ComponentFood({
  foods,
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
  
  const foodsPage = 4

  const [food, setFood] = useState(null)

  useEffect(() => {
    if (
      entityIndexClick != -1 &&
      entities[entityIndexClick] instanceof Player
    ) {
      entities[entityIndexClick].setHealthCurrent(food.getHeal())
      
      fetch("http://localhost:5001/api/updateHealthCurrentPlayer", {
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
      <div className="componentFood0">   
        <div className="componentFood9">
          Оберіть гравця
        </div>
        <div className="componentFood10">
          <button
            className="componentFood11"
            onClick={() => {
              setFood(null)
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
    <div className="componentFood0">
      {tooltip.visible &&
        <div className="componentFood1">{tooltip.text}</div>
      }
      <div className="componentFood2">
        <div className="componentFood3">
          {currentPage > 0 &&
            <button
              className="componentFood4"
              onClick={() => {
                setCurrentPage(currentPage - 1)
              }}
            >
              &lt;
            </button>
          }
          <div className="componentFood5">
            {foods
            .slice(currentPage * foodsPage, (currentPage + 1) * foodsPage)
            .map((food, index) =>
              <button
                key={index}
                className="componentFood6"
                onMouseEnter={() => {
                  setTooltip({
                    visible: true,
                    text: `Відновлює +${food.getHeal()} здоров’я гравцю`
                  })
                }}
                onMouseLeave={() => {
                  setTooltip({
                    visible: false,
                    text: ``
                  })
                }}
                onClick={() => {
                  setFood(food)
                  setComponentTarget(true)
                }}
              >
                <img
                  className="componentFood7"
                  src={`/assets/icons/${food.getIcon()}.png`}
                />
                <div className="componentFood8">
                  {food.getName()}
                </div>
              </button>
            )}
          </div>
          {(currentPage + 1) * foodsPage < foods.length &&
            <button
              className="componentFood4"
              onClick={() => {
                setCurrentPage(currentPage + 1)
              }}
            >
              &gt;
            </button>
          }
        </div>
        <button
          className="componentFood4"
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

export default ComponentFood