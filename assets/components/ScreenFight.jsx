import { useState, useEffect } from "react"
import useFetchPlayers from "../hooks/useFetchPlayers.jsx"
import useFetchMobs from "../hooks/useFetchMobs.jsx"
import useFetchWeapons from "../hooks/useFetchWeapons.jsx"
import useFetchFoods from "../hooks/useFetchFoods.jsx"
import ScreenLoading from "./ScreenLoading.jsx"
import ComponentEntity from "./ComponentEntity.jsx"
import ComponentEntities from "./ComponentEntities.jsx"
import ComponentPlayer from "./ComponentPlayer.jsx"
import ComponentWeapon from "./ComponentWeapon.jsx"
import ComponentFood from "./ComponentFood.jsx"
import ComponentDefeat from "./ComponentDefeat.jsx"
import ComponentWin from "./ComponentWin.jsx"
import { Player } from "../classes/Player.js"
import { Mob } from "../classes/Mob.js"
import "../styles/ScreenFight.css"

function ScreenFight({
  setScreen
}) {
  const { players } = useFetchPlayers()
  const { mobs } = useFetchMobs()
  const { weapons } = useFetchWeapons()
  const { foods } = useFetchFoods()

  const [entities, setEntities] = useState([])
  const [entityIndexEnter, setEntityIndexEnter] = useState(-1)
  const [entityIndexClick, setEntityIndexClick] = useState(-1)
  const [entityIndexCurrent, setEntityIndexCurrent] = useState(-1)

  const [screenLoading, setScreenLoading] = useState(true)
  const [componentEntity, setComponentEntity] = useState(false)
  const [componentTarget, setComponentTarget] = useState(false)
  const [component, setComponent] = useState("DefeatOrWinOrNext")
  
  useEffect(() => {
    if (
      players.length != 0 &&
      mobs.length != 0 &&
      weapons.length != 0 &&
      foods.length != 0
    ) {
      let playersNew = [...players]
      while (playersNew.length < 3) {
        playersNew.push(
          new Player(0, "", "", 0, 0)
        )
      }
      let mobsNew = [...mobs]
      while (mobsNew.length < 3) {
        mobsNew.push(
          new Mob(0, "", "", 0, 0)
        )
      }
      setEntities([...playersNew, ...mobsNew])
      // setScreenLoading(true)
      setScreenLoading(false)
    }
  }, [players, mobs, weapons, foods])

  useEffect(() => {
    if (
      entities.length != 0 &&
      component == "DefeatOrWinOrNext"
    ) {
      if (
        entities
          .filter(entity => entity instanceof Player)
          .every(player => player.getHealthCurrent() == 0)
      ) {
        setComponent("Defeat")
      }
      else if (
        entities
          .filter(entity => entity instanceof Mob)
          .every(mob => mob.getHealthCurrent() == 0)
      ) {
        setComponent("Win")
      }
      else {
        setComponent("Next")
      }
    }
  }, [entities, component])

  useEffect(() => {
    if (
      entities.length != 0 &&
      component == "Next"
    ) {
      let index = entityIndexCurrent

      do {
        index == entities.length - 1 ? index = 0 : index++
      }
      while (
        entities[index].getHealthCurrent() == 0
      )

      setEntityIndexCurrent(index)

      if (entities[index] instanceof Player) {
        setComponent("Player")
      }
      else {
        setComponent("Mob")
      }
    }
  }, [entities, component])

    useEffect(() => {
    if (
      component == "Mob"
    ) {
      const playersArray = entities
      .map((entity, index) => ({ index, entity }))
      .filter(item =>
        item.entity instanceof Player &&
        item.entity.getHealthCurrent() != 0
      )

      const playerTarget = playersArray[
        Math.floor(Math.random() * playersArray.length)
      ]

      entities[playerTarget.index].setHealthCurrent(
        -entities[entityIndexCurrent].getDamage()
      )

      fetch("http://localhost:5001/api/updateHealthCurrentPlayer", {
        headers: { "content-type": "application/json" },
        method: "post",
        body: JSON.stringify({
          id: entities[playerTarget.index].getId(),
          healthCurrent: entities[playerTarget.index].getHealthCurrent()
        })
      })

      setEntities([...entities])

      setComponent("DefeatOrWinOrNext")
    }
  }, [component])

  if (!screenLoading) {
    return (
      <div className="screenFight">
        {componentEntity &&
          <ComponentEntity
            entities={entities}
            entityIndexEnter={entityIndexEnter}
          />
        }
        <ComponentEntities
          entities={entities}
          componentTarget={componentTarget}
          setEntityIndexEnter={setEntityIndexEnter}
          setEntityIndexClick={setEntityIndexClick}
          setComponentEntity={setComponentEntity}
        />
        {component == "Player" &&
          <ComponentPlayer
            entities={entities}
            entityIndexCurrent={entityIndexCurrent}
            setComponent={setComponent}
          />
        }
        {component == "Weapon" &&
          <ComponentWeapon
            weapons={weapons}
            entities={entities}
            setEntities={setEntities}
            entityIndexClick={entityIndexClick}
            setEntityIndexClick={setEntityIndexClick}
            componentTarget={componentTarget}
            setComponentTarget={setComponentTarget}
            setComponent={setComponent}
          />
        }
        {component == "Food" &&
          <ComponentFood
            foods={foods}
            entities={entities}
            setEntities={setEntities}
            entityIndexClick={entityIndexClick}
            setEntityIndexClick={setEntityIndexClick}
            componentTarget={componentTarget}
            setComponentTarget={setComponentTarget}
            setComponent={setComponent}
          />
        }
        {component == "Defeat" &&
          <ComponentDefeat
            setScreen={setScreen}
          />
        }
        {component == "Win" &&
          <ComponentWin
            setScreen={setScreen}
          />
        }
      </div>
    )
  }

  return (
    <ScreenLoading />
  )
}

export default ScreenFight