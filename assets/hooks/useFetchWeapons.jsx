import { useState, useEffect } from "react"
import { Weapon } from "../classes/Weapon.js"

function useFetchWeapons() {
  const [weapons, setWeapons] = useState([])
  
  useEffect(() => {
    fetch("http://localhost:5001/api/weapons?id=1,2,3,4,5,6,7,8,9,10,11,12,13,14")
    .then(response => response.json())
    .then(data =>
      setWeapons(
        data.map(weapon =>
          new Weapon(
            weapon.id,
            weapon.name,
            weapon.icon,
            weapon.damage
          )
        )
      )
    )
  }, [])

  return {
    weapons
  }
}

export default useFetchWeapons