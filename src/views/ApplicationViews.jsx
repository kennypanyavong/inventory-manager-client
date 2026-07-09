import { Route, Routes } from "react-router-dom"
import { Login } from "../components/auth/Login"
import { Authorized } from "./Authorized"
import { Register } from "../components/auth/Register"
import { AddLocationForm } from "../components/location/AddLocationForm"
import { LocationList } from "../components/location/LocationList"



export const ApplicationViews = ({ token, setToken}) => {
    return (
        <Routes>
            <Route path="/login" element={<Login setToken={setToken} />} />
            <Route path="/register" element={<Register setToken={setToken} />} />

            <Route element={<Authorized token={token} />}>
                <Route path="/manage_locations" element={<LocationList />} />
                <Route path="/manage_locations/add" element={<AddLocationForm />} />
                
            </Route>
        </Routes>
    )
}