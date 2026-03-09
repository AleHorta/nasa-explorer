import { useEffect, useState } from "react";

function useFetch(fetchFunction, params) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!fetchFunction) return; // Evitamos ejecutar si no hay una función válida

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchFunction(params);
        setData(result);
      } catch (err) {
        setError(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    
  }, [fetchFunction, JSON.stringify(params)]); // Cancelar peticiones si el componente se desmonta o si cambian los parámetros
  return { data, loading, error };
}
export default useFetch;