/*********************************************************************************
 *  WEB422 – Assignment 6 (merged from your A5)
 *  Name: Ehsan Mahmood     Student ID: 115028227
 *********************************************************************************/

import { useAtom } from 'jotai';
import { searchHistoryAtom } from '@/store';
import { Card, ListGroup, Button } from 'react-bootstrap';
import { useRouter } from 'next/router';
import styles from '@/styles/History.module.css';
import { removeFromHistory } from '@/lib/userData';

export default function History() {
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
  const router = useRouter();

  // while hydrating from API
  if (!searchHistory) return null;

  const parsedHistory = searchHistory.map((h) => {
    const params = new URLSearchParams(h);
    return Object.fromEntries(params.entries());
  });

  function historyClicked(e, index) {
    e.stopPropagation();
    router.push(`/artwork?${searchHistory[index]}`);
  }

  async function removeHistoryClicked(e, index) {
    e.stopPropagation();
    setSearchHistory(await removeFromHistory(searchHistory[index]));
  }

  if (parsedHistory.length === 0) {
    return (
      <Card>
        <Card.Body>
          <h4>Nothing Here</h4>
          Try searching for some artwork.
        </Card.Body>
      </Card>
    );
  }

  return (
    <ListGroup>
      {parsedHistory.map((item, index) => (
        <ListGroup.Item
          key={index}
          onClick={(e) => historyClicked(e, index)}
          className={styles.historyListItem}
        >
          {Object.keys(item).map((key) => (
            <span key={key}><strong>{key}:</strong> {item[key]}&nbsp;&nbsp;</span>
          ))}
          <Button
            className="float-end"
            variant="danger"
            size="sm"
            onClick={(e) => removeHistoryClicked(e, index)}
          >
            &times;
          </Button>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}
