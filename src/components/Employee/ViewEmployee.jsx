import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getEmployeeById } from "../../managers/EmployeeManager"
import { Button, Container, Spinner, Col, Row, Alert, Modal, ModalHeader, ModalBody, ModalFooter} from "reactstrap"
import { deleteEquipment } from "../../managers/EquipmentManager"

export const ViewEmployeeDetails = () => {
    const { employeeId } = useParams()
    const [employee, setEmployee] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState("")
    const navigate = useNavigate()

    const [modalOpen, setModalOpen] = useState(false)
    const [equipmentToDelete, setEquipmentToDelete] = useState(null)

    const fetchEmployeeDetails = () => {
        getEmployeeById(employeeId).then(data => {
            setEmployee(data)
            setIsLoading(false)
        })
        .catch(err => {
            console.error("Error fetching employee details.:", err)
            setIsLoading(false)
        })
    }

    useEffect(() => {
        fetchEmployeeDetails()
    }, [employeeId])

    const triggerDeleteModal = (equipment) => {
        setEquipmentToDelete(equipment)
        setModalOpen(true)
    }

    const toggleModal = () => {
        setModalOpen(!modalOpen)
        if (modalOpen) setEquipmentToDelete(null)
    }

    const handleConfirmDelete = () => {
        if (!equipmentToDelete) return

        deleteEquipment(equipmentToDelete.id).then(res => {
            if (res && res.ok) {
                toggleModal()
                fetchEmployeeDetails()
            } else {
                toggleModal()
                setErrorMessage(`Could not delete "${equipmentToDelete.brand_name} ${equipmentToDelete.model} ".`)
            }
        })
        .catch(() => {
            toggleModal()
            setErrorMessage("An error occurred while deleting.")
        })
    }

    if (isLoading) {
        return (
            <Container className="d-flex justify-content-center align-items-center min-vh-100">
                <Spinner color="primary" />
            </Container>
        )
    }

    if (!employee) {
        return (
            <Container className="my-5 text-center">
                <h3>Employee not found.</h3>
                <Button color="primary" onClick={() => navigate(-1)} className="mt-3 rounded-pill">
                    Back
                </Button>
            </Container>
        )
    }

    const currentUserId = parseInt(localStorage.getItem("user_id"))
    const canEdit = employee.manager === currentUserId

    return (
        <Container className="my-5 pt-4">
            <Row className="align-items-center justify-content-center mb-5">
                <Col md="4" className="text-center mb-4 mb-md-0">
                    {employee.profile_image_url ? (
                        <img 
                            src={employee.profile_image_url} 
                            alt={`${employee.first_name}'s avatar`} 
                            className="rounded-circle object-fit-cover border shadow-sm"
                            style={{ width: "240px", height: "240px" }}
                        />
                    ) : (
                        <div 
                            className="rounded-circle bg-secondary-subtle d-flex align-items-center justify-content-center mx-auto shadow-sm text-secondary"
                            style={{ width: "240px", height: "240px", fontSize: "4rem" }}
                        >
                            {employee.first_name?.[0]}{employee.last_name?.[0]}
                        </div>
                    )}
                </Col>

                <Col md="6">
                    <div className="d-flex flex-column gap-3">
                        <div className="p-3 border rounded bg-white text-center shadow-sm fs-4">
                            <strong>Name:</strong> {employee.first_name} {employee.last_name}
                        </div>
                        <div className="p-3 border rounded bg-white text-center shadow-sm fs-5">
                            <strong>Role:</strong> {employee.role_title || "Unassigned"}
                        </div>
                        <div className="p-3 border rounded bg-white text-center shadow-sm fs-5">
                            <strong>Email:</strong> {employee.user?.email || "N/A"}
                        </div>
                        <div className="p-3 border rounded bg-white text-center shadow-sm fs-5">
                            <strong>Phone Number:</strong> {employee.phone_number || "N/A"}
                        </div>
                        <div className="p-3 border rounded bg-white text-center shadow-sm fs-5">
                            <strong>Location(s):</strong> {employee.assigned_locations?.length > 0 ? employee.assigned_locations.join(", ") : "No locations attached to team"}
                        </div>
                        <div className="p-3 border rounded bg-white text-center shadow-sm fs-5">
                            <strong>Team:</strong> {employee.team_name || "No team assigned"}
                        </div>
                    </div>

                    {canEdit && (
                        <div className="text-end mt-4">
                            <Button 
                                color="light" 
                                className="border border-secondary px-4"
                                onClick={() => navigate(`/edit_employee/${employee.id}`)}
                            >
                                Edit Team
                            </Button>
                        </div>
                    )}
                </Col>
            </Row>

            <hr className="my-5" />

            {errorMessage && (
                <Row className="justify-content-center mb-4">
                    <Col md="6">
                        <Alert color="danger" className="py-2 text-center small" toggle={() => setErrorMessage("")}>
                            {errorMessage}
                        </Alert>
                    </Col>
                </Row>
            )}
            {canEdit && (
                <>
                    <Row className="justify-content-center text-center">
                        <Col md="10">
                            <div className="p-3 border rounded bg-white shadow-sm fs-4 mb-4 mx-auto" style={{ maxWidth: '600px' }}>
                                Assigned Equipment
                            </div>
                            <div className="d-flex flex-wrap justify-content-center gap-4 align-items-center my-4">
                                {(employee.assigned_equipment || []).map((equipment) => (
                                    <div key={equipment.id} className="d-flex align-items-center gap-2 fs-5 bg-light p-2 rounded border">
                                        <span>
                                            {equipment.brand || equipment.brand_name || ""} {equipment.model || ""} 
                                            <small className="text-muted ms-1">
                                                ({equipment.equipment_type_name || "Asset"})
                                            </small>
                                        </span>
                                        <Button 
                                            color="link" 
                                            className="p-0 text-danger text-decoration-none fw-bold ms-1"
                                            onClick={() => triggerDeleteModal(equipment)}
                                        >
                                            &times;
                                        </Button>
                                    </div>
                                ))}
                                
                                {(!employee.assigned_equipment || employee.assigned_equipment.length === 0) && (
                                    <div className="text-muted italic">Nothing assigned to this employee.</div>
                                )}
                            </div>

                            <Button 
                                color="light" 
                                className="border border-secondary px-4 mt-2"
                                onClick={() => navigate(`/add_equipment/${employee.id}`)}
                            >
                                Add Equipment
                            </Button>
                        </Col>
                    </Row>

                    <Modal isOpen={modalOpen} toggle={toggleModal} centered className="border-0">
                        <ModalHeader toggle={toggleModal} className="border-0 pb-0 fw-bold fs-4 text-center d-block w-100">
                            Confirm Removal
                        </ModalHeader>
                        <ModalBody className="text-center py-4 text-secondary">
                            Are you sure you want to remove <strong className="text-dark">"{equipmentToDelete?.brand || equipmentToDelete?.brand_name} {equipmentToDelete?.model}"</strong> from this employee?<br/>
                        </ModalBody>
                        <ModalFooter className="border-0 d-flex justify-content-center gap-3 pb-4">
                            <Button 
                                color="outline-secondary" 
                                onClick={toggleModal}
                                className="rounded-pill px-4"
                            >
                                Cancel
                            </Button>
                            <Button 
                                color="danger" 
                                onClick={handleConfirmDelete}
                                className="rounded-pill px-4 text-white"
                            >
                                Yes, Remove Equipment
                            </Button>
                        </ModalFooter>
                    </Modal>
                </>
            )}
        </Container>
    )
}