import react, { useEffect, useState } from 'react';
import './LandingComponent.scss';
import SampleTable from './SampleTable';
import type { Row } from './types';
import { useAxios } from '../../core/useAxios';

type Props = {
  title?: string;
};

const API_URL = 'https://685013d7e7c42cfd17974a33.mockapi.io/taxes';

const LandingComponent: react.FC<Props> = ({ title = 'Landing Component' }) => {
  const { get, put, loading, error } = useAxios();
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await get({ url: API_URL });
        if (Array.isArray(res)) {
          setRows(res as Row[]);
        }
      } catch (err) {
        // ignore — hook already exposes error
      }
    };
    fetch();
  }, []);

  const handleEdit = async (updated: Row) => {
    // Fetch the existing record from the API, merge with updated fields,
    // then persist the merged object. Update local state with the merged payload.
    try {
      const existing = await get({ url: `${API_URL}/${updated.id}` });
      const payload = { ...(existing || {}), ...updated } as Row;

      // optimistic update locally
      setRows(prev => prev.map(r => (r.id === payload.id ? payload : r)));

      // persist merged payload
      await put({ url: `${API_URL}/${payload.id}`, data: payload });
    } catch (err) {
      // if persist fails, you might want to show an error or rollback
      // For now we'll console.error and leave the optimistic update in place.
      // console.error(err);
    }
  };

  return (
    <div className="main-component">
      <SampleTable data={rows} onEdit={handleEdit} />
    </div>
  );
};

export default LandingComponent;
