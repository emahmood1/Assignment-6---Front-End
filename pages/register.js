// pages/register.js
import { useState } from 'react';
import { useRouter } from 'next/router';
import { registerUser } from '@/lib/authenticate';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';

export default function Register(){
  const router = useRouter();
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(e){
    e.preventDefault();
    setError('');
    try{
      await registerUser(user, password, password2);
      router.push('/login');
    }catch(err){
      setError(String(err));
    }
  }

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card className="p-3 shadow-sm rounded-3">
            <Card.Title className="mb-2">Register</Card.Title>
            <Card.Body>
              {error && <Alert variant="danger" className="mb-3">{error}</Alert>}
              <Form onSubmit={onSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control value={user} onChange={(e)=>setUser(e.target.value)} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control type="password" value={password2} onChange={(e)=>setPassword2(e.target.value)} />
                </Form.Group>
                <div className="d-grid">
                  <Button type="submit">Register</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
