import { useState, useEffect } from "react"
import ScreenHome from "./ScreenHome.jsx"
import ScreenFight from "./ScreenFight.jsx"

function Screen() {
  const [screen, setScreen] = useState("Home")
  // const [screen, setScreen] = useState("Fight")

  return (
    <>
      {screen == "Home" &&
        <ScreenHome
          setScreen={setScreen}
        />
      }
      {screen == "Fight" &&
        <ScreenFight
          setScreen={setScreen}
        />
      }
    </>
  )
}

export default Screen