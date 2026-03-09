import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Esto "engaña" a Recharts para que crea que siempre tiene espacio para dibujarse
// y así deje de lanzar el aviso de "width(-1)" en la consola de pruebas.
vi.mock('recharts', async () => {
  const original = await vi.importActual('recharts');
  return {
    ...original,
    // Forzamos a que el contenedor tenga un tamaño fijo en los tests
    ResponsiveContainer: ({ children }) => (
      <div style={{ width: 800, height: 600 }}>{children}</div>
    ),
  };
});