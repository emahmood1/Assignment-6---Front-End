/*********************************************************************************
 *  WEB422 – Assignment 6
 * 
 *  I declare that this assignment is my own work in accordance with Seneca's
 *  Academic Integrity Policy:
 *  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
 *  
 *  Name: Ehsan Mahmood     Student ID: 115028227     Date: 08/08/2025
 *
 ********************************************************************************/

import Link from 'next/link';
import { useRouter } from 'next/router';
import { Navbar, Nav, Form, FormControl, Button, NavDropdown } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import jwtDecode from 'jwt-decode';
import { getToken, removeToken } from '@/lib/authenticate';
import { addToHistory } from '@/lib/userData';
import { useAtom } from 'jotai';
import { searchHistoryAtom } from '@/store';

export default function MainNav() {
  const router = useRouter();
  const [searchField, setSearchField] = useState('');
  const [expanded, setExpanded] = useState(false);

  const [rawToken, setRawToken] = useState(null);
  const [userName, setUserName] = useState('');

  const [, setSearchHistory] = useAtom(searchHistoryAtom);

  useEffect(() => {
    const refresh = () => {
      const t = getToken();
      setRawToken(t || null);
      try {
        setUserName(t ? jwtDecode(t).userName || 'User' : '');
      } catch {
        setUserName('');
      }
    };

    refresh();
    router.events.on('routeChangeComplete', refresh);
    window.addEventListener('storage', refresh);

    return () => {
      router.events.off('routeChangeComplete', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [router.events]);

  async function handleSubmit(e) {
    e.preventDefault();
    const q = `title=true&q=${encodeURIComponent(searchField)}`;
    if (rawToken) setSearchHistory(await addToHistory(q));
    setSearchField('');
    setExpanded(false);
    router.push(`/artwork?${q}`);
  }

  function logout() {
    setExpanded(false);
    removeToken();
    setRawToken(null);
    setUserName('');
    router.push('/login');
  }

  const isAuthed = Boolean(rawToken);

  return (
    <>
      <Navbar className="fixed-top navbar-dark bg-primary" expand="lg" expanded={expanded}>
        <Navbar.Brand className="ms-2">Ehsan Mahmood</Navbar.Brand>
        <Navbar.Toggle onClick={() => setExpanded(prev => !prev)} />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Link href="/" passHref legacyBehavior>
              <Nav.Link active={router.pathname === '/'} onClick={() => setExpanded(false)}>Home</Nav.Link>
            </Link>

            {isAuthed && (
              <>
                <Link href="/search" passHref legacyBehavior>
                  <Nav.Link active={router.pathname === '/search'} onClick={() => setExpanded(false)}>
                    Advanced Search
                  </Nav.Link>
                </Link>
                <NavDropdown title={userName || 'User Name'} id="user-menu">
                  <Link href="/favourites" passHref legacyBehavior>
                    <NavDropdown.Item active={router.pathname === '/favourites'} onClick={() => setExpanded(false)}>
                      Favourites
                    </NavDropdown.Item>
                  </Link>
                  <Link href="/history" passHref legacyBehavior>
                    <NavDropdown.Item active={router.pathname === '/history'} onClick={() => setExpanded(false)}>
                      Search History
                    </NavDropdown.Item>
                  </Link>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
                </NavDropdown>
              </>
            )}

            {!isAuthed && (
              <>
                <Link href="/register" passHref legacyBehavior>
                  <Nav.Link onClick={() => setExpanded(false)}>Register</Nav.Link>
                </Link>
                <Link href="/login" passHref legacyBehavior>
                  <Nav.Link onClick={() => setExpanded(false)}>Login</Nav.Link>
                </Link>
              </>
            )}
          </Nav>

          {isAuthed && (
            <Form className="d-flex" onSubmit={handleSubmit}>
              <FormControl
                type="text"
                placeholder="Search"
                className="me-2"
                value={searchField}
                onChange={(e) => setSearchField(e.target.value)}
              />
              <Button type="submit" variant="success">Search</Button>
            </Form>
          )}
        </Navbar.Collapse>
      </Navbar>
      <br /><br />
    </>
  );
}
