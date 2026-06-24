import { useState, useEffect } from "react"
import { Food } from "../classes/Food.js"

function useFetchFoods() {
  const [foods, setFoods] = useState([])
  
  useEffect(() => {
    fetch("http://localhost:5001/api/foods?id=1,2,3,4,5,6,7,8,9,10,11,12,13")
    .then(response => response.json())
    .then(data =>
      setFoods(
        data.map(food =>
          new Food(
            food.id,
            food.name,
            food.icon,
            food.heal
          )
        )
      )
    )
  }, [])

  return {
    foods
  }
}

export default useFetchFoods