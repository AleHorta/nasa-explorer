import { useCallback } from "react";
import { getEarthImages } from "../services/nasaServices";

import useFetch from "./useFetch";

const useEarthImages = (date = null) => {
  // Usamos useCallback para que la función no cambie en cada render
  const fetchStrategy = useCallback(() => getEarthImages(date), [date]);
  const { data, loading, error } = useFetch(fetchStrategy);

  return {
    images: data || [],
    loading,
    error,
  };
};
export default useEarthImages;