import { useState, useEffect } from "react"
import { Player } from "../classes/Player.js"

function useFetchPlayers() {
  const [players, setPlayers] = useState([])
  
  useEffect(() => {
    fetch("http://localhost:5001/api/players?id=1")
    // fetch("http://localhost:5001/api/players?id=1,2,3")
    .then(response => response.json())
    .then(data =>
      setPlayers(
        data.map(player =>
          new Player(
            player.id,
            player.name,
            player.icon,
            player.healthCurrent,
            player.healthMax
          )
        )
      )
    )
  }, [])

  return {
    players
  }
}

export default useFetchPlayers