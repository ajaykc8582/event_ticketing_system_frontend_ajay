import './App.css'
import Home from './pages/Home.jsx'
import Stats from './pages/Stats.jsx'

function App() {

  return (
    <div>
      <nav className="nav">
        <a href="/home">Home</a>
        <a href="/stats"  style={{marginLeft: 12}}>Stats</a>
      </nav>

      <main style={{padding: 24}}>
        {window.location.pathname === '/stats' ? <Stats /> : <Home />}
      </main>
    </div>
  )
}

export default App
