import { useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { loginUser } from "../../managers/AuthManager"
import { Alert, Button, Card, CardBody, Col, Container, Form, FormGroup, Input, Label, Row } from "reactstrap"



export const Login = ({ setToken }) => {
    const username = useRef()
    const password = useRef()
    const navigate = useNavigate()
    const [isUnsuccessful, setIsUnsuccessful] = useState(false)

    const handleLogin = (e) => {
        e.preventDefault()

        const user = {
            username: username.current.value,
            password: password.current.value
        }
        loginUser(user).then(res => {
            console.log("Login response:", res)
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
        <Container className="d-flex align-items-center min-vh-100">
            <Row className="w-100 justify-content-center">
                <Col md="6" lg="4">
                    <Card className="shadow-lg border-0 rounded-4">
                        <CardBody className="p-4">
                            <h1 className="text-center fw-bold mb-1">Inventory Manager</h1>
                            <p className="text-center text-muted small mb-4">Please sign in</p>

                            {isUnsuccessful && (
                                <Alert color="danger" className="py-2 text-center" small>
                                    Username or password is not valid.
                                </Alert>
                            )}
                            <Form onSubmit={handleLogin}>
                                <FormGroup>
                                    <Label for="usernameInput" className="small fw-semibold text-secondary">Username</Label>
                                    <Input
                                        id="usernameInput"
                                        type="text"
                                        placeholder="Enter your username"
                                        innerRef={username}
                                        className="rounded-pill px-3"
                                        required
                                    />
                                </FormGroup>

                                <FormGroup className="mb-4">
                                    <Label for="passwordInput" className="small fw-semibold text-secondary">Password</Label>
                                    <Input
                                        id="passwordInput"
                                        type="password"
                                        placeholder="Enter your password"
                                        innerRef={password}
                                        className="rounded-pill px-3"
                                        required
                                    />
                                </FormGroup>

                                <div className="d-grid gap-2">
                                    <Button
                                        type="submit"
                                        color="primary"
                                        className="rounded-pill fw-semibold text-white"
                                    >
                                        Log in
                                    </Button>
                                    <Link
                                        to="/register"
                                        className="btn btn-outline-secondary rounded-pill fw-semibold btn-sm mt-1"
                                    >
                                        Need an account? Register here!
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