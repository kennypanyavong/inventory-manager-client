import { Navigate, Outlet } from "react-router-dom"
import { NavBar } from "../components/nav/navbar"

export const Authorized = ({ token, setToken }) => {
  if (token) {
    return (
      <>
        <NavBar token={token} setToken={setToken}/>
        <div className="main-content-wrapper pt-5 mt-3">
          <Outlet />
        </div>
      </>
    )
  }
  return <Navigate to='/login' replace />
}