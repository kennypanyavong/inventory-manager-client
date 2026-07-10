import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getEmployeeById, updateEmployee } from "../../managers/EmployeeManager"
import { Alert, Button, Card, CardBody, Col, Container, Form, FormGroup, Input, Label, Row, Spinner } from "reactstrap"
import { getMyTeams } from "../../managers/TeamManager"

export const EditEmployeeForm = () => {
    const { employeeId } = useParams()
    const navigate = useNavigate()

    const [employee, setEmployee] = useState(null)
    const [teams, setTeams] = useState([])
    const [selectedTeamId, setSelectedTeamId] = useState("")
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState("")

    useEffect(() => {
        Promise.all([getEmployeeById(employeeId), getMyTeams()]).then(([employeeData, teamsData]) => {
            setEmployee(employeeData)
            setTeams(teamsData)
            setSelectedTeamId(employeeData.team || "")
            setIsLoading(false)
        })
        .catch(err => {
            console.error("Error fetching data:", err)
            setIsLoading(false)
        })
    }, [employeeId])

    const handleSave = (e) => {
        e.preventDefault()

        const updatedTeamId = {
            team: selectedTeamId ? parseInt(selectedTeamId) : null
        }

        updateEmployee(employeeId, updatedTeamId).then(res => {
            if (res.ok) {
                navigate(`/employees/${employeeId}`)
            } else {
                setErrorMessage("Failed to update team.")
            }
        })
        .catch(() => setErrorMessage("An unexpected error occurred."))
    }

    if (isLoading) {
        return (
            <Container className="d-flex justify-content-center align-items-center min-vh-100">
                <Spinner color="primary" />
            </Container>
        )
    }

    return (
        <Container className="my-5 pt-4">
            <Row className="justify-content-center">
                <Col md="8" lg="6">
                    <Card className="shadow border-light-subtle rounded-4 p-3">
                        <CardBody>
                            <div className="text-center mb-4">
                                <h2 className="fw-bold">Reassign Employee Team</h2>
                                <p className="text-muted">
                                    Updating team for <strong>{employee?.first_name} {employee?.last_name}</strong>
                                </p>
                            </div>

                            {errorMessage && <Alert color="danger" className="py-2 small text-center">{errorMessage}</Alert>}

                            <Form onSubmit={handleSave}>
                                <FormGroup className="mb-4">
                                    <Label for="teamSelect" className="fw-semibold text-secondary">
                                        Select Assigned Department / Team:
                                    </Label>
                                    <Input 
                                        id="teamSelect"
                                        type="select" 
                                        value={selectedTeamId} 
                                        onChange={(e) => setSelectedTeamId(e.target.value)}
                                        className="py-2"
                                    >
                                        <option value="">-- Unassigned --</option>
                                        {teams.map(t => (
                                            <option key={t.id} value={t.id}>
                                                {t.team_name}
                                            </option>
                                        ))}
                                    </Input>
                                </FormGroup>

                                <div className="d-flex gap-3 justify-content-end border-top pt-3">
                                    <Button 
                                        color="outline-secondary" 
                                        type="button"
                                        className="px-4 rounded-pill"
                                        onClick={() => navigate(`/employees/${employeeId}`)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button 
                                        color="primary" 
                                        type="submit"
                                        className="px-4 rounded-pill"
                                    >
                                        Save Team Assignment
                                    </Button>
                                </div>
                            </Form>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Container>
    )

}