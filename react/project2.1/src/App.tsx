import './App.css'

function App() {

  return (
    <>
      <header>
        <h1>Harry Potter</h1>
        <p>View all characters from the Harry Potter universe</p>
        <div className="search">
          <p className="text-search">Name</p>
          <p className="text-search">School</p>
        </div>
      </header>
      <main>
        <div className="cart">
          <img src="./assets/assets/Hermione-Granger.jpg" alt="Hermione Granger" />
          <div className="cart-content">
            <p className="header-text-card">Hermione Granger</p>
            <p className="text-card">Actor: Emma Watson</p>
            <p className="text-card">Gender: female</p>
            <p className="text-card">House: Gryffindor</p>
            <p className="text-card">Wand core: dragon heartstring</p>
            <p className="text-card">Alive: yes </p>
          </div>
        </div>
        <div className="cart">
          <img src="./assets/assets/Draco-Malfoy.jpg" alt="Draco Malfoy" />
          <div className="cart-content">
            <p className="header-text-card">Draco Malfoy</p>
            <p className="text-card">Actor: Tom Felton</p>
            <p className="text-card">Gender: male</p>
            <p className="text-card">House: Slytherin</p>
            <p className="text-card">Wand core: unicorn tail-hair</p>
            <p className="text-card">Alive: yes </p>
          </div>
        </div>
        <div className="cart">
          <img src="./assets/assets/Hermione-Granger.jpg" alt="Hermione Granger" />
          <div className="cart-content">
            <p className="header-text-card">Hermione Granger</p>
            <p className="text-card">Actor: Emma Watson</p>
            <p className="text-card">Gender: female</p>
            <p className="text-card">House: Gryffindor</p>
            <p className="text-card">Wand core: dragon heartstring</p>
            <p className="text-card">Alive: yes </p>
          </div>
        </div>
      </main>

    </>
  )
}

export default App
