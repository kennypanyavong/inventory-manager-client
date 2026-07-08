import { useEffect, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { getManagers, registerUser } from "../../managers/AuthManager"
import { Alert, Button, Card, CardBody, Col, Container, Form, FormGroup, Input, Label, Row } from "reactstrap"

export const Register = ({ setToken }) => {
    const firstName = useRef()
    const lastName = useRef()
    const email = useRef()
    const username = useRef()
    const password = useRef()
    const roleTitle = useRef()
    const phoneNumber = useRef()
    const profileImageUrl = useRef()

    const [hasChosenRole, setHasChosenRole] = useState(false)
    const [isManagerSetting, setIsManagerSetting] = useState(false)
    const [managersList, setManagersList] = useState([])
    const [selectedManagerId, setSelectedManagerId] = useState("")

    const navigate = useNavigate()
    const [isUnsuccessful, setIsUnsuccessful] = useState(false)


    useEffect(() => {
        getManagers().then(data => {
            if (Array.isArray(data)) {
                setManagersList(data)
            } else {
                setManagersList([])
            }
        })
    }, [])


    const handleRegister = (e) => {
        e.preventDefault()

        const newUser = {
            username: username.current.value,
            password: password.current.value,
            email: email.current.value,
            first_name: firstName.current.value,
            last_name: lastName.current.value,
            phone_number: phoneNumber.current.value,
            profile_image_url: profileImageUrl.current.value,
            role_title: roleTitle.current.value,
            is_manager: isManagerSetting,
            manager_id: isManagerSetting ? null : (selectedManagerId ? parseInt(selectedManagerId) : null)
        }

        registerUser(newUser).then(res => {
            if (res.token) {
                setToken(res.token)
                localStorage.setItem("auth_token", res.token)
                localStorage.setItem("user_id", res.id)
                navigate("/")
            } else {
                setIsUnsuccessful(true)

            }
        })
    }

    return (
        <Container className="d-flex align-items-center my-5 min-vh-100">
      <Row className="w-100 justify-content-center">
        <Col md="10" lg="8">
          <Card className="shadow-lg border-0 rounded-4">
            <CardBody className="p-4 p-md-5">
              <h1 className="text-center fw-bold mb-1">Create Account</h1>
              <p className="text-center text-muted small mb-4">Join the Inventory Manager system</p>

              {isUnsuccessful && (
                <Alert color="danger" className="py-2 text-center small">
                  Registration failed. Please check your inputs.
                </Alert>
              )}

              {!hasChosenRole ? (
                <div className="text-center py-4">
                  <h4 className="fw-semibold mb-4 text-secondary">Are you creating a Manager account?</h4>
                  <div className="d-flex justify-content-center gap-3">
                    <Button 
                      color="primary" 
                      className="px-5 py-3 rounded-pill fw-bold fs-5"
                      onClick={() => {
                        setIsManagerSetting(true)
                        setHasChosenRole(true)
                      }}
                    >
                      Yes, I am a Manager
                    </Button>
                    <Button 
                      color="outline-secondary" 
                      className="px-5 py-3 rounded-pill fw-bold fs-5"
                      onClick={() => {
                        setIsManagerSetting(false)
                        setHasChosenRole(true)
                      }}
                    >
                      No, I am an Employee
                    </Button>
                  </div>
                  <div className="mt-4">
                    <Link to="/login" className="text-decoration-none small text-muted">
                      Back to Sign In
                    </Link>
                  </div>
                </div>
              ) : (

                <Form onSubmit={handleRegister}>
                  <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
                    <h5 className="text-primary fw-semibold m-0">
                      Registering as: <span className="text-dark">{isManagerSetting ? "Manager" : "Employee"}</span>
                    </h5>
                    <Button 
                      color="link" 
                      className="text-muted text-decoration-none p-0 small" 
                      onClick={() => setHasChosenRole(false)}
                    >
                      Change Account Type
                    </Button>
                  </div>

                  {!isManagerSetting && (
                    <FormGroup className="mb-4 bg-light p-3 rounded-3 border">
                      <Label for="managerSelect" className="small fw-bold text-danger text-uppercase tracking-wider">
                        Who is your Manager?
                      </Label>
                      <Input 
                        type="select" 
                        id="managerSelect" 
                        value={selectedManagerId}
                        onChange={(e) => setSelectedManagerId(e.target.value)}
                        required={!isManagerSetting}
                        className="form-select-lg"
                      >
                        <option value="">-- Click to choose your manager --</option>
                        {managersList.map(m => (
                          <option key={m.id} value={m.id}>
                            {m.first_name} {m.last_name} — {m.role_title}
                          </option>
                        ))}
                      </Input>
                    </FormGroup>
                  )}

                  <h6 className="fw-bold text-secondary mb-3">Personal Details</h6>
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label for="firstName" className="small fw-semibold text-secondary">First Name</Label>
                        <Input id="firstName" type="text" placeholder="John" innerRef={firstName} className="rounded-pill px-3" required />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label for="lastName" className="small fw-semibold text-secondary">Last Name</Label>
                        <Input id="lastName" type="text" placeholder="Doe" innerRef={lastName} className="rounded-pill px-3" required />
                      </FormGroup>
                    </Col>
                  </Row>

                  <FormGroup>
                    <Label for="email" className="small fw-semibold text-secondary">Email Address</Label>
                    <Input id="email" type="email" placeholder="johndoe@example.com" innerRef={email} className="rounded-pill px-3" required />
                  </FormGroup>

                  <h6 className="fw-bold text-secondary mt-4 mb-3">Account Security</h6>
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label for="username" className="small fw-semibold text-secondary">Username</Label>
                        <Input id="username" type="text" placeholder="Create username" innerRef={username} className="rounded-pill px-3" required />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label for="password" className="small fw-semibold text-secondary">Password</Label>
                        <Input id="password" type="password" placeholder="Create password" innerRef={password} className="rounded-pill px-3" required />
                      </FormGroup>
                    </Col>
                  </Row>

                  <h6 className="fw-bold text-secondary mt-4 mb-3">Work Profile</h6>
                  <FormGroup>
                    <Label for="roleTitle" className="small fw-semibold text-secondary">Your Functional Role Title</Label>
                    <Input id="roleTitle" type="text" placeholder="e.g., Shipping Clerk, Inventory Analyst" innerRef={roleTitle} className="rounded-pill px-3" required />
                  </FormGroup>

                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <Label for="phoneNumber" className="small fw-semibold text-secondary">Contact Phone Number</Label>
                        <Input id="phoneNumber" type="tel" placeholder="555-0199" innerRef={phoneNumber} className="rounded-pill px-3" required />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <Label for="profileImageUrl" className="small fw-semibold text-secondary">Profile Picture URL</Label>
                        <Input id="profileImageUrl" type="url" placeholder="https://..." innerRef={profileImageUrl} className="rounded-pill px-3" required />
                      </FormGroup>
                    </Col>
                  </Row>

                  <div className="d-grid gap-2 mt-4">
                    <Button type="submit" color="success" className="rounded-pill fw-semibold text-white py-2">
                      Create Account
                    </Button>
                  </div>
                </Form>
              )}
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
    )
}