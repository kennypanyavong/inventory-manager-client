import { Link, useNavigate } from "react-router-dom"
import { Button, Container, DropdownItem, DropdownMenu, DropdownToggle, Nav, Navbar, NavItem, UncontrolledDropdown } from "reactstrap"

export const NavBar = ({ token, setToken }) => {
    const navigate = useNavigate()
    const isAuthenticated = !!token

    const handleLogout = () => {
        setToken(null)
        navigate("/login", { replace: true})
    }

    return (
        <Navbar color="light" light expand="md" className="shadow-sm fixed-top border-bottom">
            <Container fluid className="px-4 d-flex align-items-center justify-content-between">
                
                <div style={{ flex: 1, display: "flex", justifyContent: "flex-start" }}>
                    <Link to="/" className="navbar-brand fw-bold text-primary tracking-wider m-0">
                        📦 INVENTORY MANAGER
                    </Link>
                </div>

                <div className="d-flex justify-content-center" style={{ flex: 2 }}>
                    <Nav className="d-flex align-items-center gap-4" navbar>
                        
                        <UncontrolledDropdown nav inNavbar>
                            <DropdownToggle nav caret className="fw-medium text-dark">
                                My Teams
                            </DropdownToggle>
                            <DropdownMenu className="shadow-sm border-light-subtle">
                                <DropdownItem tag={Link} to="/">View Teams</DropdownItem>
                                <DropdownItem tag={Link} to="/create_team">Create New Team</DropdownItem>
                            </DropdownMenu>
                        </UncontrolledDropdown>

                        <NavItem>
                            <Link to="/employees" className="nav-link fw-medium text-dark">
                                View Employees
                            </Link>
                        </NavItem>

                        <NavItem>
                            <Link to="/add_equipment" className="nav-link fw-medium text-dark">
                                Add Equipment
                            </Link>
                        </NavItem>

                        <UncontrolledDropdown nav inNavbar>
                            <DropdownToggle nav caret className="fw-medium text-dark">
                                Locations
                            </DropdownToggle>
                            <DropdownMenu className="shadow-sm border-light-subtle">
                                <DropdownItem tag={Link} to="/manage_locations">Manage Locations</DropdownItem>
                                <DropdownItem tag={Link} to="/manage_locations/add">Add Location</DropdownItem>
                            </DropdownMenu>
                        </UncontrolledDropdown>

                    </Nav>
                </div>

                <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
                    <Nav navbar>
                        {isAuthenticated && (
                            <NavItem>
                                <Button 
                                    color="link" 
                                    className="nav-link text-muted text-decoration-none border-0 bg-transparent py-0 pe-0"
                                    onClick={handleLogout}
                                >
                                    Log out
                                </Button>
                            </NavItem>
                        )}
                    </Nav>
                </div>

            </Container>
        </Navbar>
    )
}