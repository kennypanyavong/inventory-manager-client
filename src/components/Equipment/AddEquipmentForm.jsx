import { useEffect, useState } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { createEquipment, getEquipmentTypes } from "../../managers/EquipmentManager"
import { getAllEmployees } from "../../managers/EmployeeManager"
import { Alert, Button, Card, CardBody, Col, Container, Form, FormGroup, Input, Label, Row, Spinner } from "reactstrap"

export const EquipmentForm = () => {
    const [searchParams] = useSearchParams()
    const navigate = useNavigate()

    const urlEmployeeId = searchParams.get("employeeId")

    const [myEmployees, setMyEmployees] = useState([])
    const [types, setTypes] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState("")
    const [formData, setFormData] = useState({
        equipment_type: "",
        brand: "",
        model: "",
        employee: ""
    })

    useEffect(() => {
        Promise.all([getEquipmentTypes(), getAllEmployees()]).then(([typesData, employeesData]) => {
            setTypes(typesData)

            const currentManagerId = parseInt(localStorage.getItem("user_id"))
            const managedStaff = employeesData.filter(emp => emp.manager === currentManagerId)
            setMyEmployees(managedStaff)

            if (urlEmployeeId) {
                setFormData(prev => ({ ...prev, employee: urlEmployeeId }))
            }

            setIsLoading(false)

        })
        .catch(err => {
            console.error("Error with equipment form.", err)
            setIsLoading(false)
        })
    }, [urlEmployeeId])

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSave = (e) => {
        e.preventDefault()

        if (!formData.equipment_type || !formData.brand || !formData.model || !formData.employee) {
            setErrorMessage("Please complete all fields.")
            return
        }

        const newEquipmentData = {
            brand_name: formData.brand,
            model: formData.model,
            equipment_type_id: parseInt(formData.equipment_type),
            assigned_to_id: parseInt(formData.employee)
        }

        createEquipment(newEquipmentData).then(res => {
            if (res && (res.assigned_to || res.brand_name)) {
                navigate(`/employees/${newEquipmentData.assigned_to_id}`)
            } else {
                setErrorMessage("Failed to submit equipment details.")
            }
        })
        .catch(() => setErrorMessage("An unexpected error has occurred."))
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
                    <Card className="shadow-sm border border-light-subtle rounded-4 p-3">
                        <CardBody>
                            <div className="text-center mb-4">
                                <h2 className="fw-bold">Assign New Equipment</h2>
                                <p className="text-muted small">Register and assign equipment</p>
                            </div>

                            {errorMessage && <Alert color="danger" className="py-2 small text-center">{errorMessage}</Alert>}
                            
                            <Form onSubmit={handleSave}>
                                {!urlEmployeeId && (
                                    <FormGroup className="mb-4">
                                        <Label for="employee" className="fw-semibold text-secondary">Assign To:</Label>
                                        <Input
                                            id="employee"
                                            name="employee"
                                            type="select"
                                            value={formData.employee}
                                            onChange={handleInputChange}
                                            className="py-2"
                                        >
                                            <option value="">-- Select Your Employee --</option>
                                            {myEmployees.map(emp => (
                                                <option key={emp.id} value={emp.id}>
                                                    {emp.first_name} {emp.last_name}
                                                </option>
                                            ))}
                                        </Input>
                                    </FormGroup>
                                )}

                                <FormGroup className="mb-4">
                                    <Label for="equipment_type" className="fw-semibold text-secondary">Equipment Type</Label>
                                    <Input
                                        id="equipment_type"
                                        name="equipment_type"
                                        type="select"
                                        value={formData.equipment_type}
                                        onChange={handleInputChange}
                                        className="py-2"
                                    >
                                        <option value="">-- Select Type --</option>
                                        {types.map(t => <option key={t.id} value={t.id}>{t.type_name}</option>)}
                                    </Input>
                                </FormGroup>

                                <FormGroup className="mb-4">
                                    <Label for="brand" className="fw-semibold text-secondary">Brand Name</Label>
                                    <Input
                                        id="brand"
                                        name="brand"
                                        type="text"
                                        placeholder="Enter brand name (e.g., Apple, Dell)"
                                        value={formData.brand}
                                        onChange={handleInputChange}
                                        className="py-2"
                                    />
                                </FormGroup>

                                <FormGroup className="mb-4">
                                    <Label for="model" className="fw-semibold text-secondary">Model</Label>
                                    <Input
                                        id="model"
                                        name="model"
                                        type="text"
                                        placeholder="Enter model version (e.g., MacBook Pro, Latitude)"
                                        value={formData.model}
                                        onChange={handleInputChange}
                                        className="py-2"
                                    />
                                </FormGroup>

                                <div className="d-flex gap-3 justify-content-end border-top pt-3 mt-4">
                                    <Button 
                                        color="outline-secondary" 
                                        type="button"
                                        className="px-4 rounded-pill"
                                        onClick={() => navigate(-1)}
                                    >
                                        Cancel
                                    </Button>
                                    <Button 
                                        color="primary" 
                                        type="submit" 
                                        className="px-4 rounded-pill fw-medium"
                                    >
                                        Add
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