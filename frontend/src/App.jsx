import Navbar from "./components/Navbar"
import Card from "./components/Card"
function App() {

  return (
    <>
    {/* Ici, ajoutez tous vos components utile à la page principale */}
      <div>

        <Navbar />
        <Card />
        <h1 className="text-center text-3xl">JobBoard - Epitech</h1>
      </div>
    </>
  )
}

export default App
