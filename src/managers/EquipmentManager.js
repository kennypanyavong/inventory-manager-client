const API_URL = "http://localhost:8000"

export const getEquipmentById = (equipmentId) => {
    return fetch(`${API_URL}/equipment/${equipmentId}`, {
        headers: {
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        }
    }).then(res => res.json())
}
export const createEquipment = (newEquipment) => {
    return fetch(`${API_URL}/equipment`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        },
        body: JSON.stringify(newEquipment)
    }).then(res => res.json())
}
export const updateEquipment = (equipmentId, updatedEquipment) => {
    return fetch(`${API_URL}/equipment/${equipmentId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        },
        body: JSON.stringify(updatedEquipment)
    }).then(res => res.json())
}
export const getEquipmentTypes = () => {
    return fetch(`${API_URL}/equipmenttypes`, {
        headers: {
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        }
    }).then(res => res.json())
}
export const deleteEquipment = (equipmentId) => {
    return fetch(`${API_URL}/equipment/${equipmentId}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        }
    })
}
