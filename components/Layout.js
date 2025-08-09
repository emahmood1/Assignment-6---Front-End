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

import { Container } from 'react-bootstrap';
import MainNav from './MainNav';

export default function Layout({ children }) {
  return (
    <>
      <MainNav />
      <Container className="mt-5 pt-3">
        {children}
      </Container>
    </>
  );
}
