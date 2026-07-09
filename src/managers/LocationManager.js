const API_URL = "http://localhost:8000"

export const createLocation = (newLocation) => {
    return fetch(`${API_URL}/locations`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        },
        body: JSON.stringify(newLocation)
    }).then(res => res.json())
}

export const getLocations = () => {
    return fetch(`${API_URL}/locations`, {
        headers: {
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        }
    }).then(res => res.json())
}

export const deleteLocation = (locationId) => {
    return fetch(`${API_URL}/locations/${locationId}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        }
    }).then(res => res)
}