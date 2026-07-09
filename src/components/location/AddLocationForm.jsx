import { useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Alert, Button, Card, CardBody, Col, Container, Form, FormGroup, Input, Label, Row } from "reactstrap"
import { createLocation } from "../../managers/LocationManager"

export const AddLocationForm = () => {
    const name = useRef()
    const navigate = useNavigate()
    const [isUnsuccessful, setIsUnsuccessful] = useState(false)

    const handleSave = (e) => {
        e.preventDefault()

        const newLocation = {
            name: name.current.value
        }

        createLocation(newLocation).then(res => {
            if (res && !res.error) {
                navigate("/manage_locations")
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
                        <CardBody className="p-4 p-md-5">
                            <h1 className="text-center fw-bold mb-1">Add Location</h1>
                            <p className="text-center text-muted small mb-4">Expand your workspaces</p>

                            {isUnsuccessful && (
                                <Alert color="danger" className="py-2 text-center small">
                                    Failed to create location. Please check your input.
                                </Alert>
                            )}

                            <Form onSubmit={handleSave}>
                                <FormGroup className="mb-4">
                                    <Label for="locationName" className="small fw-semibold text-secondary">
                                        Location Name / HQ
                                    </Label>
                                    <Input 
                                        id="locationName" 
                                        type="text" 
                                        placeholder="e.g., Atlanta HQ, New York Warehouse, Remote" 
                                        innerRef={name} 
                                        className="rounded-pill px-3 py-3 form-control-lg fs-5 text-center" 
                                        required 
                                    />
                                </FormGroup>

                                <div className="d-grid gap-2 mt-5">
                                    <Button type="submit" color="success" className="rounded-pill fw-semibold text-white py-2 fs-5">
                                        Add Location
                                    </Button>
                                    <Link 
                                        to="/manage_locations" 
                                        className="btn btn-outline-secondary rounded-pill fw-semibold py-2 small mt-2"
                                    >
                                        Cancel & Go Back
                                    </Link>
                                </div>
                            </Form>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}


