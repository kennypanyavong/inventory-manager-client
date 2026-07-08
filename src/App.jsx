import React from 'react';
import { Button, Container, Alert } from 'reactstrap';

function App() {
  return (
    <Container className="mt-5 text-center">
      <Alert color="success">
        <i className="bi bi-check-circle-fill me-2"></i>
        Reactstrap and Bootstrap Icons are successfully installed!
      </Alert>
      <Button color="primary" size="lg" className="mt-3">
        Test Reactstrap Button
      </Button>
    </Container>
  );
}

export default App;