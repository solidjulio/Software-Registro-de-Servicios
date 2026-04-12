import { useEffect, useState } from 'react';
import { addInternalNote, getCaseById, listCases, updateCaseStatus } from '../services/requestService';

export function useCases() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    listCases()
      .then((data) => {
        if (!isMounted) {
          return;
        }

        setCases(data);
        setError('');
      })
      .catch((loadError) => {
        if (!isMounted) {
          return;
        }

        setError(loadError.message || 'No se pudieron cargar los casos.');
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const refreshCase = async (id) => {
    const foundCase = await getCaseById(id);

    setCases((currentCases) =>
      currentCases.map((item) => (item.id === foundCase.id ? foundCase : item)),
    );

    return foundCase;
  };

  const setCaseStatus = async (id, status) => {
    await updateCaseStatus(id, status);
    return refreshCase(id);
  };

  const createNote = async (id, content) => {
    await addInternalNote(id, content);
    return refreshCase(id);
  };

  return {
    cases,
    loading,
    error,
    setCases,
    setCaseStatus,
    createNote,
  };
}
