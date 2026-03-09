const API_KEY = import.meta.env.VITE_NASA_API_KEY;

const APOD_URL = import.meta.env.VITE_NASA_API_URL;
const ASTEROIDS_URL = import.meta.env.VITE_NASA_API_ASTEROIDS_URL;
const EARTH_URL = import.meta.env.VITE_NASA_API_EARTH_URL;

// Estructura para obtener la imagen del día ( APOD )
export const getApod = async (date = "") => {

  const response = await fetch(
    `${APOD_URL}?api_key=${API_KEY}${date ? `&date=${date}` : ""}`
  );

  if (!response.ok) {
    throw new Error("Error fetching APOD");
  }

  return await response.json();
};


// Estructura para obtener información de asteroides cercanos a la Tierra
export const getAsteroids = async () => {

  const today = new Date().toISOString().split("T")[0];

  const response = await fetch(
    `${ASTEROIDS_URL}?start_date=${today}&end_date=${today}&api_key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Error fetching asteroids");
  }

  return await response.json();
};

// Estructura para obtener imágenes de la Tierra
export const getEarthImages = async (date = null) => {
  // Si hay fecha, usamos el endpoint específico de fecha, si no, el de "latest" (natural)
  const endpoint = date 
    ? `https://epic.gsfc.nasa.gov/api/natural/date/${date}`
    : `https://epic.gsfc.nasa.gov/api/natural`;

  const response = await fetch(`${endpoint}${endpoint.includes('?') ? '&' : '?'}api_key=${API_KEY}`);

  if (!response.ok) {
    throw new Error("Error fetching Earth images");
  }

  const data = await response.json();

  // Mapeamos manteniendo TODO el objeto original (...img) 
  // pero añadiendo la URL ya procesada para facilitar el uso
  return data.map((img) => ({
    ...img, // <--- Esto trae centroid_coordinates, identifier, etc.
    title: img.caption,
    url: buildEpicImageUrl(img.image, img.date),
    description: img.date
  }));
};

/** Funcion auxiliar para la creacion de la URL */
const buildEpicImageUrl = (image, date) => {
  const [year, month, day] = date.split(" ")[0].split("-");
  return `https://epic.gsfc.nasa.gov/archive/natural/${year}/${month}/${day}/png/${image}.png`;
};