import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import Earth from '../../pages/Earth';
import useEarthImages from '../../hooks/useEarthImages';

// Simulamos el hook
vi.mock('../../hooks/useEarthImages');

describe('Pruebas de la página Earth (Vistas Terrestres)', () => {
    
    // Limpiamos los mocks antes de cada prueba para evitar interferencias
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('Debe mostrar el mensaje de carga mientras se obtienen las imágenes', () => {
        useEarthImages.mockReturnValue({
            images: [],
            loading: true,
            error: null
        });
        render(<Earth />);
        
        // Texto del 'Loader'
        expect(screen.getByText(/DSCOVR's Earth Polychromatic Imaging Camera/i)).toBeInTheDocument();
    });

    it('Debe renderizar la primera imagen correctamente tras una carga exitosa', () => {
        useEarthImages.mockReturnValue({
        images: [
                { 
                    id: '1', 
                    identifier: '20240308000001',
                    url: 'https://test.com/earth1.png', 
                    title: 'Vista de la Tierra', 
                    date: '2024-03-08' 
                },
                { 
                    id: '2', 
                    identifier: '20240308000002',
                    url: 'https://test.com/earth2.png', 
                    title: 'Vista de la Tierra', 
                    date: '2024-03-08' 
                }
            ],
            loading: false,
            error: null
        });
        render(<Earth />);
        
        // Verificamos que la imagen tenga la URL correcta
        expect(screen.getByRole('img')).toHaveAttribute('src', 'https://test.com/earth1.png');
    });

    it('Debe mostrar el mensaje de error cuando la NASA no devuelve imágenes', () => {
        useEarthImages.mockReturnValue({
            images: [],
            loading: false,
            error: 'No hay imágenes disponibles para esta fecha'
        });
        render(<Earth />);

        expect(screen.getByText(/Fuera de Rango/i)).toBeInTheDocument();
    });
});