import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { useAuth } from './AuthContext.jsx';
import Feed from './pages/Feed.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <>
      <Navbar className="app-navbar" expand="md">
        <Container>
          <Navbar.Brand as={Link} to="/">Social</Navbar.Brand>
          <Nav className="ms-auto align-items-center">
            {user ? (
              <>
                <Navbar.Text className="me-3">Hi, {user.username}</Navbar.Text>
                <Button
                  size="sm"
                  variant="light"
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/signup">Signup</Nav.Link>
              </>
            )}
          </Nav>
        </Container>
      </Navbar>

      <Container className="py-4" style={{ maxWidth: 720 }}>
        <Routes>
          <Route path="/" element={<PrivateRoute><Feed /></PrivateRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </Container>
    </>
  );
}
