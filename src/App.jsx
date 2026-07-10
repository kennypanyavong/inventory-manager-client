import { useState } from "react"
import { BrowserRouter } from "react-router-dom"
import { ApplicationViews } from "./views/ApplicationViews"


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
        <ApplicationViews token={token} setToken={setToken} />
    </BrowserRouter>
  )
}

export default App