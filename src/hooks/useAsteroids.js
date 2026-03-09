import { useState, useMemo } from "react";
import useFetch from "./useFetch";
import { getAsteroids } from "../services/nasaServices";

const useAsteroids = () => {
  const { data, loading, error } = useFetch(getAsteroids);
  
  const [filterName, setFilterName] = useState("");
  const [onlyHazardous, setOnlyHazardous] = useState(false);

  const allAsteroids = useMemo(() => {
    // Si no hay datos o la estructura no es la esperada, retornamos array vacío
    if (!data || !data.near_earth_objects) return [];

    return Object.values(data.near_earth_objects)
      .flat()
      .map((asteroid) => {
        //console.log("Asteroid raw data:", asteroid);

        // SEGURIDAD: Validamos que exista close_approach_data y que no esté vacío
        const approach = asteroid.close_approach_data && asteroid.close_approach_data.length > 0 
          ? asteroid.close_approach_data[0] 
          : null;

        // Si no hay datos de aproximación, devolvemos null para filtrarlo después
        if (!approach) return null;

        return {
            id: asteroid.id,
            name: asteroid.name,
            isHazardous: asteroid.is_potentially_hazardous_asteroid,

            // Guardamos el diámetro en metros
            diameterMeters: asteroid.estimated_diameter?.meters?.estimated_diameter_max || 0,
            diameterKm: asteroid.estimated_diameter?.kilometers?.estimated_diameter_max || 0,
            velocityKmH: parseFloat(approach.relative_velocity?.kilometers_per_hour || 0),
            missDistanceKm: parseFloat(approach.miss_distance?.kilometers || 0),
            nasaUrl: asteroid.nasa_jpl_url,
            orbitalPeriod: asteroid.orbital_data?.orbital_period || 0,
            orbitalSpeed: asteroid.orbital_data?.orbital_velocity || 0, // La API lo llama orbital_velocity
        };
      })
      .filter(a => a !== null); // Eliminamos los asteroides que no tenían datos completos
  }, [data]);

  const filteredAsteroids = useMemo(() => {
    return allAsteroids.filter((a) => {
      const matchesName = a.name.toLowerCase().includes(filterName.toLowerCase());
      const matchesHazard = onlyHazardous ? a.isHazardous : true;
      return matchesName && matchesHazard;
    });
  }, [allAsteroids, filterName, onlyHazardous]);

  const stats = useMemo(() => {
    if (allAsteroids.length === 0) return null;

    return {
      largest: [...allAsteroids].sort((a, b) => b.diameterKm - a.diameterKm)[0],
      fastest: [...allAsteroids].sort((a, b) => b.velocityKmH - a.velocityKmH)[0],
      closest: [...allAsteroids].sort((a, b) => a.missDistanceKm - b.missDistanceKm)[0],
    };
  }, [allAsteroids]);

  return {
    asteroids: filteredAsteroids,
    loading,
    error,
    filters: { 
      filterName, 
      setFilterName, 
      onlyHazardous, 
      setOnlyHazardous 
    },
    stats
  };
};
export default useAsteroids;