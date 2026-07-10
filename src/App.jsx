import { useState } from "react"
import { BrowserRouter } from "react-router-dom"
import { ApplicationViews } from "./views/ApplicationViews"
import { NavBar } from "./components/nav/navbar"


function App() {
  const [token, setTokenState] = useState(localStorage.getItem("auth_token") || null)
  
  const setToken = (newToken) => {
    if (newToken) {
      localStorage.setItem("auth_token", newToken)
    } else {
      localStorage.removeItem("auth_token")
      localStorage.removeItem("user_id")
    }
    setTokenState(newToken)
  }
  return (
    <BrowserRouter>
      <NavBar token={token} setToken={setToken} />
      <div className="main-content-wrapper pt-5 mt-3">
        <ApplicationViews token={token} setToken={setToken} />
      </div>
    </BrowserRouter>
  )
}

export default App