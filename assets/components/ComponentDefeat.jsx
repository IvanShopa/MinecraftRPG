import "../styles/ComponentDefeat.css"

function ComponentDefeat({
  setScreen
}) {
  return (
    <div className="componentDefeat0">
      <div className="componentDefeat1">
        Поразка!
      </div>
      <div className="componentDefeat2">
        <button
          className="componentDefeat3"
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

export default ComponentDefeat