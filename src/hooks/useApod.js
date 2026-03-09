import useFetch from "./useFetch";
import { getApod } from "../services/nasaServices";

function useApod(date) {
  const { data, loading, error } = useFetch(getApod, date);

  return {
    apod: data,
    loading,
    error
  };
}
export default useApod;