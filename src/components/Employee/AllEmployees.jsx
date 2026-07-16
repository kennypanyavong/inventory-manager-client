import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getAllEmployees } from "../../managers/EmployeeManager"
import { Button, Card, CardBody, CardSubtitle, CardTitle, Col, Container, Row, Spinner } from "reactstrap"

export const EmployeeList = () => {
    const [employees, setEmployees] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        getAllEmployees().then(data => {
            setEmployees(data)
            setIsLoading(false)
        })
        .catch(err => {
            console.error("Error loading employees.", err)
            setIsLoading(false)
        })
    }, [])

    if (isLoading) {
        return (
            <Container className="d-flex justify-content-center align-items-center min-vh-100">
                <Spinner color="primary" />
            </Container>
        )
    }

    return (
        <Container className="my-5 pt-4">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                    <h1 className="fw-bold m-0">Employee Directory</h1>
            </div>

            <Row>
                {employees.map(employee => {
                    const teamName = employee.team_name || "Unassigned"                  
                    return (
                        <Col key={employee.id} sm="12" md="6" lg="4" className="mb-4">
                            <Card className="h-100 shadow-sm border border-light-subtle rounded-4 text-center p-3">
                                <CardBody className="d-flex flex-column justify-content-between">
                                    <div>

                                        <div className="mb-3">
                                            <img 
                                                src={employee.profile_image_url} 
                                                alt={`${employee.first_name}'s profile avatar`}
                                                className="rounded-circle border shadow-sm object-fit-cover"
                                                style={{ width: "90px", height: "90px" }}
                                                onError={(e) => { e.target.style.display = "none" }}
                                            />
                                        </div>
                                        
                                        <CardTitle tag="h5" className="fw-bold mb-1 text-dark">
                                            {employee.first_name} {employee.last_name}
                                        </CardTitle>
                                        
                                        <CardSubtitle className="mb-3 text-muted small text-uppercase tracking-wide fw-semibold">
                                            {employee.role_title || "Staff Member"}
                                        </CardSubtitle>
                                        {!employee.is_manager ? (
                                            <div className="bg-light-subtle rounded-3 py-2 px-3 mb-4 border border-secondary-subtle">
                                                <span className="text-secondary d-block small fw-bold text-uppercase tracking-wider">Assigned Team</span>
                                                <span className={`fw-semibold ${employee.team ? 'text-primary' : 'text-danger italic'}`}>
                                                    {teamName}
                                                </span>
                                            </div>
                                        ) : (
                                            <div style={{ height: "66px" }} className="mb-4" />
                                        )}
                                    </div>

                                    <Button 
                                        color="primary" 
                                        outline 
                                        className="w-100 rounded-pill fw-medium"
                                        onClick={() => navigate(`/employees/${employee.id}`)}
                                    >
                                        View Full Profile
                                    </Button>
                                </CardBody>
                            </Card>
                        </Col>
                    )
                })}

                {employees.length === 0 && (
                    <Col xs="12" className="text-center my-5 py-5 text-muted">
                        <h3>No employees found.</h3>
                    </Col>
                )}
            </Row>
        </Container>
    )
}