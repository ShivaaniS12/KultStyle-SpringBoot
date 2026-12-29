import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from './api';

// Loads data from the API. A 401 (not logged in) sends the user to /login.
export function useApi(path) {
  const [state, setState] = useState({ loading: true, data: null });
  const navigate = useNavigate();
  const reload = useCallback(() => api(path)
    .then((data) => setState({ loading: false, data }))
    .catch((e) => (e.status === 401 ? navigate('/login') : setState({ loading: false, data: null }))),
  [path, navigate]);
  useEffect(() => { reload(); }, [reload]);
  return { ...state, reload };
}
