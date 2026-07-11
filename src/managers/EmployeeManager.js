const API_URL = "http://localhost:8000"

export const getEmployeeById = (employeeId) => {
    return fetch(`${API_URL}/employees/${employeeId}`, {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        }
    }).then(res => res.json())
}

export const updateEmployee = (employeeId, updatedTeamId) => {
    return fetch(`${API_URL}/employees/${employeeId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        },
        body: JSON.stringify(updatedTeamId)
    })
}

export const deleteEquipmentFromEmployee = (employeeId, equipmentId) => {
    return fetch(`${API_URL}/employees/${employeeId}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        },
        body: JSON.stringify({ equipment_id: equipmentId })
    })
}

export const getAllEmployees = () => {
    return fetch(`${API_URL}/employees`, {
        headers: {
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        }
    }).then(res => res.json())
}