/*********************************************************************************
 *  WEB422 – Assignment 6 (merged from your A5)
 *  Name: Ehsan Mahmood     Student ID: 115028227
 *********************************************************************************/

import { useAtom } from 'jotai';
import { favouritesAtom } from '@/store';
import { Row, Col, Card } from 'react-bootstrap';
import ArtworkCard from '@/components/ArtworkCard';

export default function Favourites() {
  const [favouritesList] = useAtom(favouritesAtom);

  // while the RouteGuard hydrates from API
  if (!favouritesList) return null;

  if (favouritesList.length === 0) {
    return (
      <Card>
        <Card.Body>
          <h4>Nothing Here</h4>
          Try adding some new artwork to the list.
        </Card.Body>
      </Card>
    );
  }

  return (
    <Row className="gy-4">
      {favouritesList.map((objectID) => (
        <Col lg={3} key={objectID}>
          <ArtworkCard objectID={objectID} />
        </Col>
      ))}
    </Row>
  );
}
