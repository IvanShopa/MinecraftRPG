import "../styles/ComponentWin.css"

function ComponentWin({
  setScreen
}) {
  return (
    <div className="componentWin0">
      <div className="componentWin1">
        Перемога!
      </div>
      <div className="componentWin2">
        <button
          className="componentWin3"
          onClick={() => {
            setScreen("Home")
          }}
        >
          Головна
        </button>
      </div>
    </div>
  )
}

export default ComponentWin