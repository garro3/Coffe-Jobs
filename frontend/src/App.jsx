import Navbar from "./components/Navbar"
import Card from "./components/Card"
import BigCard from "./components/BigCard"
import Searchbar from "./components/Searchbar"
function App() {

  return (
    <>
      {/* Ici, ajoutez tous vos components utile à la page principale */}
      <div>

        <Navbar />
        <Searchbar />
        <div className="p-4 mx-[8%] mt-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-1 flex flex-col">
              <Card />
              <Card />
              <Card />

            </div>
            <div className="col-span-2">
              <BigCard />
            </div>
          </div>

        </div>

      </div>
    </>
  )
}

export default App
