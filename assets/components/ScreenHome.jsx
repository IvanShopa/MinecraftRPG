import "../styles/ScreenHome.css"

function ScreenHome({
  setScreen
}) {
  return (
    <div className="screenHome0">
      <button
        className="screenHome1"
        onClick={() => {
          setScreen("Fight")
        }}
      >
        Почати гру
      </button>
    </div>
  )
}

export default ScreenHome