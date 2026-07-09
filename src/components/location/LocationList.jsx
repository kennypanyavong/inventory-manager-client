import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Alert, Button, Card, CardBody, Col, Container, Modal, ModalBody, ModalFooter, ModalHeader, Row } from "reactstrap"
import { deleteLocation, getLocations } from "../../managers/LocationManager"

export const LocationList = () => {
    const [locations, setLocations] = useState([])
    const [errorMessage, setErrorMessage] = useState("")
    const navigate = useNavigate()

    const [modalOpen, setModalOpen] = useState(false)
    const [locationToDelete, setLocationToDelete] = useState(null)

    const fetchLocations = () => {
        getLocations().then(data => {
            if (Array.isArray(data)) {
                setLocations(data)
            } else {
                setLocations([])
            }
        })
        .catch(err => {
            console.error("Error fetching locations:", err)
            setErrorMessage("Failed to load locations.")
        })
    }
    
    useEffect(() => {
        fetchLocations()
    }, [])

    const triggerDeleteModal = (location) => {
        setLocationToDelete(location)
        setModalOpen(true)
    }

    const toggleModal = () => {
        setModalOpen(!modalOpen)
        if (modalOpen) setLocationToDelete(null)
    }

    const handleConfirmDelete = () => {
        if (!locationToDelete) return
        
        deleteLocation(locationToDelete.id).then(res => {
            if (res && res.ok) {
                toggleModal()
                fetchLocations()
            } else {
                toggleModal()
                setErrorMessage(`Could not delete "${locationToDelete.name}".`)
            }
        })
        .catch(() => {
            toggleModal()
            setErrorMessage("An error occurred while deleting.")
        })
    }

    return (
        <Container className="my-5 pt-4">
            <Row className="justify-content-center text-center mb-5">
                <Col md="8">
                    <h1 className="fw-bold display-5 mb-2">Locations:</h1>
                    <p className="text-muted">Manage your workspaces</p>
                </Col>
            </Row>

            {errorMessage && (
                <Row className="justify-content-center mb-4">
                    <Col md="6">
                        <Alert color="danger" className="py-2 text-center small" toggle={() => setErrorMessage("")}>
                            {errorMessage}
                        </Alert>
                    </Col>
                </Row>
            )}

            <Row className="justify-content-center">
                <Col md="8" lg="6">
                    <div className="d-flex flex-column gap-4">
                        {locations.map(loc => (
                            <Card key={loc.id} className="shadow-sm border border-light-subtle rounded-4 position-relative overflow-hidden">
                                <CardBody className="p-4 d-flex justify-content-center align-items-center position-relative">
                                    <h3 className="fw-semibold m-0 text-dark py-2">
                                        {loc.name}
                                    </h3>
                                    <Button 
                                        color="link" 
                                        className="position-absolute top-0 end-0 text-muted text-decoration-none fw-bold fs-4 p-2 me-2 mt-1"
                                        onClick={() => triggerDeleteModal(loc)}
                                        aria-label="Delete location"
                                    >
                                        &times;
                                    </Button>
                                </CardBody>
                            </Card>
                        ))}

                        {locations.length === 0 && (
                            <p className="text-center text-muted my-4 italic">No locations added yet.</p>
                        )}

                        <div className="text-center mt-4">
                            <Button 
                                color="primary" 
                                className="px-5 py-3 rounded-pill fw-bold fs-5 shadow"
                                onClick={() => navigate("/manage_locations/add")}
                            >
                                Add Location
                            </Button>
                        </div>
                    </div>
                </Col>
            </Row>

            <Modal isOpen={modalOpen} toggle={toggleModal} centered className="border-0">
                <ModalHeader toggle={toggleModal} className="border-0 pb-0 fw-bold fs-4 text-center d-block w-100">
                    Confirm Removal
                </ModalHeader>
                <ModalBody className="text-center py-4 text-secondary">
                    Are you sure you want to permanently remove <strong className="text-dark">"{locationToDelete?.name}"</strong>?<br/>
                    <small className="text-danger d-block mt-2 fw-semibold">This action cannot be undone.</small>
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
                        Yes, Delete Location
                    </Button>
                </ModalFooter>
            </Modal>
        

        </Container>
    )
}