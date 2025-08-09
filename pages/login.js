// pages/login.js
import { useState } from 'react';
import { useRouter } from 'next/router';
import { authenticateUser } from '@/lib/authenticate';
import { useAtom } from 'jotai';
import { favouritesAtom, searchHistoryAtom } from '@/store';
import { getFavourites, getHistory } from '@/lib/userData';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';

export default function Login(){
  const router = useRouter();
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [, setFav] = useAtom(favouritesAtom);
  const [, setHist] = useAtom(searchHistoryAtom);

  async function updateAtoms(){
    setFav(await getFavourites());
    setHist(await getHistory());
  }

  async function onSubmit(e){
    e.preventDefault();
    setError('');
    try{
      await authenticateUser(user, password);
      await updateAtoms();
      router.push('/favourites'); // success redirect
    }catch(err){
      setError(String(err));
    }
  }

  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
          <Card className="p-3 shadow-sm rounded-3">
            <Card.Title className="mb-2">Login</Card.Title>
            <Card.Body>
              {error && <Alert variant="danger" className="mb-3">{error}</Alert>}
              <Form onSubmit={onSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control value={user} onChange={(e)=>setUser(e.target.value)} />
                </Form.Group>
                <Form.Group className="mb-4">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
                </Form.Group>
                <div className="d-grid">
                  <Button type="submit">Login</Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
