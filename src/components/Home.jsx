import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getMyTeams } from "../managers/TeamManager"
import { Container, Spinner, Button, Card, CardBody, Col, Row} from "reactstrap"

export const Home = () => {
    const [teams, setTeams] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        getMyTeams().then(data => {
            if (Array.isArray(data)) {
                setTeams(data)
            } else {
                setTeams([])
            }
            setIsLoading(false)
        })
        .catch(err => {
            console.error("Error loading teams." , err)
            setIsLoading(false)
        })
    },[])

    if (isLoading) {
        return (
            <Container className="d-flex justify-content-center align-items-center min-vh-100">
                <Spinner color="primary" />
            </Container>
        )
    }

    return (
        <Container className="my-5 pt-4">
            <Row className="justify-content-center text-center mb-5">
                <Col md="8">
                    <h1 className="fw-bold display-5 mb-2">My Teams Overview</h1>
                    <p className="text-muted">Monitor and track your teams and workspaces</p>
                </Col>
            </Row>

            <Row className="justify-content-center">
                <Col md="8" lg="6">
                    <div className="d-flex flex-column gap-4">
                        {teams.map(team => (
                            <Card 
                                key={team.id} 
                                className="shadow-sm border border-light-subtle rounded-4 overflow-hidden team-card-hover"
                                style={{ cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s" }}
                                onClick={() => navigate(`/view_team/${team.id}`)}
                            >
                                <CardBody className="p-4 d-flex justify-content-between align-items-center">
                                    <h3 className="fw-semibold m-0 text-dark">
                                        {team.team_name}
                                    </h3>
                                    <Button 
                                        color="link" 
                                        className="text-primary text-decoration-none p-0 fw-semibold fs-5"
                                    >
                                        View
                                    </Button>
                                </CardBody>
                            </Card>
                        ))}

                        {teams.length === 0 && (
                            <div className="text-center py-5 border border-dashed rounded-4 bg-light-subtle">
                                <p className="text-muted m-0 italic">No teams registered under your workspace profile yet.</p>
                            </div>
                        )}

                        <div className="text-center mt-4">
                            <Button 
                                color="success" 
                                className="px-5 py-3 rounded-pill fw-bold fs-5 shadow text-white"
                                onClick={() => navigate("/create_team")}
                            >
                                Create New Team
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>
    )
}