import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Alert, Button, Card, CardBody, Col, Container, Form, FormGroup, Input, Label, Row } from "reactstrap"
import { getLocations } from "../../managers/LocationManager"
import { createTeam } from "../../managers/TeamManager"

export const CreateTeamForm = () => {
    const teamName = useRef()
    const navigate = useNavigate()

    const [locations, setLocations] = useState([])
    const [selectedLocationIds, setSelectedLocationIds] = useState([])
    const [isUnsuccessful, setIsUnsuccessful] = useState(false)

    useEffect(() => {
        getLocations().then(data => {
            if (Array.isArray(data)) setLocations(data)
        })
    }, [])

    const handleCheckboxChange = (locationId) => {
        if (selectedLocationIds.includes(locationId)) {
            setSelectedLocationIds(selectedLocationIds.filter(id => id !== locationId))
        } else {
            setSelectedLocationIds([...selectedLocationIds, locationId])
        }
    }

    const handleSave = (e) => {
        e.preventDefault()

        const newTeam = {
            team_name: teamName.current.value,
            location_ids: selectedLocationIds
            
        }

        createTeam(newTeam).then(res => {
            if (res && !res.error) {
                navigate("/")
            } else {
                setIsUnsuccessful(true)
            }
        })
        .catch(() => {
            setIsUnsuccessful(true)
        })
    }

    return (
        <Container className="d-flex align-items-center my-5 min-vh-100">
            <Row className="w-100 justify-content-center">
                <Col md="8" lg="6">
                    <Card className="shadow-lg border-0 rounded-4">
                        <CardBody className="p-4 p-md-5 text-center">
                            <h1 className="fw-bold mb-4">Create Team</h1>

                            {isUnsuccessful && (
                                <Alert color="danger" className="py-2 small">
                                    Failed to create team. Please try again.
                                </Alert>
                            )}

                            <Form onSubmit={handleSave}>
                                <FormGroup className="mb-4">
                                    <Input 
                                        id="teamName"
                                        type="text"
                                        placeholder="Enter Team Name"
                                        innerRef={teamName}
                                        className="rounded-pill px-3 py-3 form-control-lg fs-4 text-center"
                                        required
                                    />
                                </FormGroup>

                                <div className="my-4">
                                    <h5 className="fw-semibold text-secondary mb-3">Select Location(s)</h5>
                                    <div className="d-flex justify-content-center gap-4 flex-wrap">
                                        {locations.map(loc => (
                                            <FormGroup check key={loc.id} className="d-flex align-items-center gap-2">
                                                <Input 
                                                    type="checkbox" 
                                                    id={`loc-${loc.id}`}
                                                    checked={selectedLocationIds.includes(loc.id)}
                                                    onChange={() => handleCheckboxChange(loc.id)}
                                                    className="form-check-input m-0"
                                                />
                                                <Label for={`loc-${loc.id}`} className="form-check-label fw-medium text-dark m-0">
                                                    {loc.name}
                                                </Label>
                                            </FormGroup>
                                        ))}
                                    </div>
                                </div>

                                <Button type="submit" color="primary" className="rounded-pill fw-semibold px-5 py-2 mt-3 fs-5 shadow-sm">
                                    Create Team
                                </Button>
                            </Form>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}