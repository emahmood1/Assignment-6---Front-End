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

import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { Form, Button } from 'react-bootstrap';
import { useAtom } from 'jotai';
import { searchHistoryAtom } from '@/store';
import { addToHistory } from '@/lib/userData';

export default function AdvancedSearch() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const router = useRouter();
  const [, setSearchHistory] = useAtom(searchHistoryAtom);

  const submitForm = async (data) => {
    let queryString = `searchBy=${data.searchBy}`;
    if (data.geoLocation) queryString += `&geoLocation=${data.geoLocation}`;
    if (data.medium) queryString += `&medium=${data.medium}`;
    queryString += `&isOnView=${data.isOnView}`;
    queryString += `&isHighlight=${data.isHighlight}`;
    queryString += `&q=${data.q}`;

    setSearchHistory(await addToHistory(queryString));
    router.push(`/artwork?${queryString}`);
  };

  return (
    <>
      <Form onSubmit={handleSubmit(submitForm)}>
        <Form.Group className="mb-3">
          <Form.Label>Search Query</Form.Label>
          <Form.Control
            type="text"
            {...register('q', { required: true })}
            className={errors.q ? 'is-invalid' : ''}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Search By</Form.Label>
          <Form.Select {...register('searchBy')}>
            <option value="title">Title</option>
            <option value="tags">Tags</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Geo Location</Form.Label>
          <Form.Control
            type="text"
            {...register('geoLocation')}
            placeholder='Case Sensitive String (ie "Europe", "Paris", etc.)'
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Medium</Form.Label>
          <Form.Control
            type="text"
            {...register('medium')}
            placeholder='Case Sensitive String (ie "Paintings", "Sculpture", etc.)'
          />
        </Form.Group>

        <Form.Check type="checkbox" label="Highlighted" {...register('isHighlight')} />
        <Form.Check type="checkbox" label="Currently on View" {...register('isOnView')} />

        <br />
        <Button type="submit">Submit</Button>
      </Form>
    </>
  );
}
