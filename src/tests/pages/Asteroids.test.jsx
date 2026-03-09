import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

import Asteroids from '../../pages/Asteroids';
import useAsteroids from '../../hooks/useAsteroids';

// "doble" del hook
vi.mock('../../hooks/useAsteroids');

describe('Pruebas de la página Asteroids', () => {
    
    // Loader
    it('Debe mostrar el radar de escaneo mientras carga', () => {
        // Configuramos el "doble"
        useAsteroids.mockReturnValue({
            loading: true,
            asteroids: [],
            error: null,
            filters: {},
            stats: null
        });
        render(<Asteroids />);
        
        // Verificamos que aparezca nuestro mensaje de carga
        expect(screen.getByText(/Cargando información desde la NASA.../i)).toBeInTheDocument();
    });

    // Exito en la carga de datos
    it('Debe mostrar los datos cuando la carga finaliza con éxito', () => {
        
        // Configuramos el "doble"
        useAsteroids.mockReturnValue({
            loading: false,
            error: null,
            asteroids: [
                {
                    id: '1',
                    name: 'Asteroide Test 1',
                    diameterKm: 0.5,
                    diameterMeters: 500,
                    isHazardous: false
                }
            ],
            stats: {
                largest: {
                    name: 'Gigante',
                    diameterKm: 2.0
                },
                fastest: {
                    name: 'Veloz',
                    velocityKmH: 100000
                },
                closest: {
                    name: 'Cercano',
                    missDistanceKm: 10000
                }
            },
            filters: {
                filterName: '',
                setFilterName: vi.fn(),
                onlyHazardous: false,
                setOnlyHazardous: vi.fn()
            }
        });
        render(<Asteroids />);

        // Verificamos que el título y las cajas de estadísticas estén ahí
        expect(screen.getByText(/Objetos Cercanos a la Tierra/i)).toBeInTheDocument();
        expect(screen.getByText(/Más Grande/i)).toBeInTheDocument();
        expect(screen.getByText(/2.00 km/i)).toBeInTheDocument();
    });
});