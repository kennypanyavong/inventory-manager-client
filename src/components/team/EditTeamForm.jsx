import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getTeamById, updateTeam } from "../../managers/TeamManager"
import { getLocations } from "../../managers/LocationManager"
import { Container, Spinner } from "reactstrap"

export const EditTeamForm = () => {
    const { teamId } = useParams()
    const navigate = useNavigate()

    const [teamName, setTeamName] = useState("")
    const [allLocations, setAllLocations] = useState([])
    const [selectedLocationIds, setSelectedLocationIds] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        Promise.all([
            getTeamById(teamId),
            getLocations()
        ]).then(([teamData, locationsData]) => {
            setTeamName(teamData.team_name)
            setAllLocations(locationsData)

            const locationIds = teamData.assigned_locations?.map(loc => loc.id) || []
            setSelectedLocationIds(locationIds)

            setIsLoading(false)
        })
        .catch(err => {
            console.error("Error loading team details." , err)
            setIsLoading(false)
        })
    }, [teamId])

    const handleLocationCheckboxChange = (locationId) => {
        setSelectedLocationIds(prevIds => {
            if (prevIds.includes(locationId)) {
                return prevIds.filter(id => id !== locationId)
            } else {
                return [...prevIds, locationId]
            }
        })
    }

    const handleSave = (e) => {
        e.preventDefault()

        if (!teamName.trim()) {
            alert("Please provide a team name.")
            return
        }
        
        const updatedTeamDetails = {
            team_name: teamName,
            location_ids: selectedLocationIds
        }

        updateTeam(teamId, updatedTeamDetails).then(() => {
            navigate(`/view_team/${teamId}`)
        })
        .catch(err => {
            console.error("Error saving changes." , err)
            setIsLoading(false)
        })
    }
    if (isLoading) {
        return (
            <Container className="d-flex justify-content-center align-items-center min-vh-100">
                <Spinner color="primary" />
            </Container>
        )
    }

    return (
        <div className="container mt-5" style={{ maxWidth: "600px" }}>
            <div className="card shadow border-0 rounded-4 p-4 bg-white">
                <h2 className="fw-bold text-dark border-bottom pb-3 mb-4">Edit Team</h2>
                
                <form onSubmit={handleSave}>
                    <div className="mb-4">
                        <label htmlFor="teamName" className="form-label fw-semibold text-secondary text-uppercase tracking-wide small">
                            Team Name
                        </label>
                        <input
                            type="text"
                            id="teamName"
                            className="form-control form-control-lg border-secondary-subtle focus-ring"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            placeholder="e.g. Diddly Squat Field Crew"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label fw-semibold text-secondary text-uppercase tracking-wide small mb-2">
                            Assigned Locations
                        </label>
                        
                        <div className="border rounded-3 p-3 bg-light-subtle d-flex flex-column gap-2">
                            {allLocations.length > 0 ? (
                                allLocations.map(loc => {
                                    const isChecked = selectedLocationIds.includes(loc.id)
                                    return (
                                        <div key={loc.id} className="form-check d-flex align-items-center gap-2 m-0 py-1">
                                            <input
                                                type="checkbox"
                                                id={`loc-${loc.id}`}
                                                className="form-check-input my-0"
                                                style={{ width: "1.2rem", height: "1.2rem", cursor: "pointer" }}
                                                checked={isChecked}
                                                onChange={() => handleLocationCheckboxChange(loc.id)}
                                            />
                                            <label htmlFor={`loc-${loc.id}`} className="form-check-label text-dark fw-medium" style={{ cursor: "pointer" }}>
                                                {loc.name}
                                            </label>
                                        </div>
                                    )
                                })
                            ) : (
                                <p className="text-muted small italic m-0">No locations added yet.</p>
                            )}
                        </div>
                    </div>

                    <div className="d-flex gap-2 justify-content-end mt-4 border-top pt-3">
                        <button
                            type="button"
                            className="btn btn-outline-secondary px-4 py-2 rounded-3 fw-medium"
                            onClick={() => navigate(`/view_team/${teamId}`)}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary px-4 py-2 rounded-3 fw-medium shadow-sm"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}