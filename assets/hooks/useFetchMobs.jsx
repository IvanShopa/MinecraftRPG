import { useState, useEffect } from "react"
import { Mob } from "../classes/Mob.js"

function useFetchMobs() {
  const [mobs, setMobs] = useState([])
  
  useEffect(() => {
    fetch("http://localhost:5001/api/mobs?id=1")
    // fetch("http://localhost:5001/api/mobs?id=1,2,3")
    .then(response => response.json())
    .then(data =>
      setMobs(
        data.map(mob =>
          new Mob(
            mob.id,
            mob.name,
            mob.icon,
            mob.healthCurrent,
            mob.healthMax,
            mob.damage
          )
        )
      )
    )
  }, [])

  return {
    mobs
  }
}

export default useFetchMobs