import { Route, Routes } from "react-router-dom"
import { Login } from "../components/auth/Login"
import { Authorized } from "./Authorized"
import { Register } from "../components/auth/Register"
import { AddLocationForm } from "../components/location/AddLocationForm"
import { LocationList } from "../components/location/LocationList"
import { CreateTeamForm } from "../components/team/AddTeamForm"
import { Home } from "../components/Home"
import { ViewTeam } from "../components/team/ViewTeam"
import { EditTeamForm } from "../components/team/EditTeamForm"
import { ViewEmployeeDetails } from "../components/Employee/ViewEmployee"
import { EditEmployeeForm } from "../components/Employee/EditEmployeeForm"
import { EmployeeList } from "../components/Employee/AllEmployees"
import { EquipmentForm } from "../components/Equipment/AddEquipmentForm"



export const ApplicationViews = ({ token, setToken }) => {
    return (
        <Routes>
            <Route path="/login" element={<Login setToken={setToken} />} />
            <Route path="/register" element={<Register setToken={setToken} />} />

            <Route element={<Authorized token={token} setToken={setToken} />}>
                <Route path="/" element={<Home />} />
                <Route path="/manage_locations" element={<LocationList />} />
                <Route path="/manage_locations/add" element={<AddLocationForm />} />
                <Route path="/create_team" element={<CreateTeamForm />} />
                <Route path="/view_team/:teamId" element={<ViewTeam />} />
                <Route path="/edit_team/:teamId" element={<EditTeamForm />} />
                <Route path="/employees/:employeeId" element={<ViewEmployeeDetails />} />
                <Route path="/edit_employee/:employeeId" element={<EditEmployeeForm />} />
                <Route path="/employees" element={<EmployeeList />} />
                <Route path="/add_equipment" element={<EquipmentForm />} />
                <Route path="/add_equipment/:employeeId" element={<EquipmentForm />} />
                
            </Route>
        </Routes>
    )
}