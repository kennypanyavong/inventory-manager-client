import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getTeamById } from "../../managers/TeamManager"
import { Button, Container, Spinner, Card, CardBody, Col, Row} from "reactstrap"

export const ViewTeam = () => {
    const { teamId } = useParams()
    const [team, setTeam] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        getTeamById(teamId).then(data => {
            setTeam(data)
            setIsLoading(false)
        })
        .catch(err => {
            console.error("Error fetching team details." , err)
            setIsLoading(false)
        })
    }, [teamId])

    if (isLoading) {
        return (
            <Container className="d-flex justify-content-center align-items-center min-vh-100">
                <Spinner color="primary" />
            </Container>
        )
    }

    if (!team) {
        return (
            <Container className="my-5 text-center">
                <h3>Team not found.</h3>
                <Button color="primary" onClick={() => navigate("/")} className="mt-3 rounded-pill">
                    Return Home
                </Button>
            </Container>
        )
    }

    return (
        <Container className="my-5 pt-4">
            <Row className="justify-content-center">
                <Col md="8" lg="6">
                    <Card className="shadow border border-light-subtle rounded-4 p-4 text-center">
                        <CardBody>
                            <div className="d-flex justify-content-center align-items-center gap-2 mb-4">
                                <h1 className="fw-bold m-0">{team.team_name}</h1>
                                <Button 
                                    color="link" 
                                    className="p-0 text-muted fs-4 text-decoration-none hover-primary"
                                    onClick={() => navigate(`/edit_team/${team.id}`)}
                                    aria-label="Edit team configurations"
                                >
                                    Edit
                                </Button>
                            </div>

                            <div className="mb-5">
                                <div className="d-flex flex-column gap-3 mx-auto" style={{ maxWidth: "400px" }}>
                                    {team.members?.map(member => (
                                        <Card key={member.id} className="border border-light-subtle rounded-3 shadow-sm bg-body">
                                            <CardBody className="py-3 px-4 d-flex justify-content-between align-items-center">
                                                <span className="fw-semibold text-dark">
                                                    {member.first_name} {member.last_name}
                                                </span>
                                                <Button 
                                                    color="link" 
                                                    className="p-0 text-primary text-decoration-none fw-bold"
                                                    onClick={() => navigate(`/employees/${member.id}`)}
                                                >
                                                    View
                                                </Button>
                                            </CardBody>
                                        </Card>
                                    ))}

                                    {(!team.members || team.members.length === 0) && (
                                        <p className="text-muted small italic my-2">No team members assigned to this team.</p>
                                    )}
                                </div>
                            </div>

                            <div className="border-top pt-4 mt-2">
                                <h5 className="fw-bold text-secondary text-uppercase tracking-wider mb-3">Locations:</h5>
                                <div className="d-flex flex-column gap-2 mx-auto" style={{ maxWidth: "400px" }}>
                                    {team && (
                                        <>
                                            {team.assigned_locations?.map(loc => (
                                                <div 
                                                    key={loc.id} 
                                                    className="py-3 px-4 border border-secondary-subtle rounded-3 text-dark fw-medium bg-light-subtle"
                                                >
                                                    {loc.name}
                                                </div>
                                            ))}

                                            {(!team.assigned_locations || team.assigned_locations.length === 0) && (
                                                <p className="text-muted small italic">No locations attached.</p>
                                            )}
                                        </>
                                    )} 
                                </div>
                            </div>

                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}