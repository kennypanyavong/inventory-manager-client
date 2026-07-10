const API_URL = "http://localhost:8000"

export const getMyTeams = () => {
    return fetch(`${API_URL}/teams`, {
        headers: {
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        },
    }).then(res => res.json())
}

export const getTeamById = (teamId) => {
    return fetch(`${API_URL}/teams/${teamId}`, {
        headers: {
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        }
    }).then(res => res.json())
}

export const createTeam = (newTeam) => {
    return fetch(`${API_URL}/teams`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        },
        body: JSON.stringify(newTeam)
    }).then(res => res.json())
}

export const updateTeam = (teamId, updatedTeamDetails) => {
    return fetch(`${API_URL}/teams/${teamId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        },
        body: JSON.stringify(updatedTeamDetails)
    })
}
export const deleteTeam = (teamId) => {
    return fetch(`${API_URL}/teams/${teamId}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Token ${localStorage.getItem("auth_token")}`
        }
    })
}