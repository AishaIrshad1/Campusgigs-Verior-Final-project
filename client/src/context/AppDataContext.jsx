import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback
} from 'react';
import { seedCategories, seedTestimonials } from '../data/seed.js';
import { useAuth } from './AuthContext.jsx';

const AppDataContext = createContext(null);
export const useAppData = () => useContext(AppDataContext);

export function AppDataProvider({ children }) {
  const [services, setServices] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState({
    q: '',
    category: 'All',
    page: 1,
    pageSize: 8
  });
  const { user } = useAuth();
  const categories = seedCategories;
  const testimonials = seedTestimonials;

  const fetchServices = useCallback(
    async (params = query) => {
      const controller = new AbortController();
      setLoading(true);
      setError(null);
      try {
        const url = new URL('/api/services', window.location.origin);
        Object.entries(params).forEach(
          ([k, v]) => v !== undefined && url.searchParams.set(k, v)
        );

        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`);

        const data = await res.json();
        setServices(data.data);
        setTotal(data.total);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Failed to fetch services:', err);
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }

      return () => controller.abort();
    },
    [query]
  );

  useEffect(() => {
    fetchServices();
  }, [query.page, query.category, query.q, fetchServices]);

  const createService = async (payload) => {
    try {
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Failed to create service');
      const data = await res.json();
      await fetchServices({ ...query, page: 1 });
      return data;
    } catch (err) {
      setError(err.message);
    }
  };

  const updateService = async (id, payload) => {
    try {
      const res = await fetch(`/api/services/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Failed to update service');
      const data = await res.json();
      await fetchServices(query);
      return data;
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteService = async (id) => {
    try {
      await fetch(`/api/services/${id}`, { method: 'DELETE' });
      await fetchServices({ ...query, page: 1 });
    } catch (err) {
      setError(err.message);
    }
  };

  const value = useMemo(
    () => ({
      categories,
      testimonials,
      services,
      total,
      query,
      setQuery,
      loading,
      error,
      fetchServices,
      createService,
      updateService,
      deleteService
    }),
    [categories, testimonials, services, total, query, loading, error, fetchServices]
  );

  return (
    <AppDataContext.Provider value={value}>
      {children}
    </AppDataContext.Provider>
  );
}
