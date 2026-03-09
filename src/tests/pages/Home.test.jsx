import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Home from '../../pages/Home'; // Asegúrate de que la ruta sea correcta

describe('Pruebas de la página: Home', () => {
  
  it('Debe mostrar el título principal correctamente', () => {
    // 1. "Dibujamos" el componente en nuestro navegador virtual de pruebas
    render(<Home />);

    // 2. Buscamos el texto en la pantalla
    const titulo = screen.getByText(/Explora el espacio/i);

    // 3. Afirmamos que el título debe estar ahí
    expect(titulo).toBeInTheDocument();
  });

  it('El selector de fecha no debe permitir fechas futuras', () => {
    render(<Home />);
    
    // Buscamos el input de fecha por su etiqueta
    const dateInput = screen.getByLabelText(/Fecha/i);
    
    // Obtenemos la fecha de hoy en formato YYYY-MM-DD
    const today = new Date().toISOString().split("T")[0];

    // Verificamos que el atributo "max" del input sea igual a hoy
    expect(dateInput).toHaveAttribute('max', today);
  });

  it('Debe actualizar el valor del input cuando el usuario cambia la fecha', () => {
    render(<Home />);
    const dateInput = screen.getByLabelText(/Fecha/i);
    
    // Simulamos que el usuario elige el 1 de enero de 2024
    fireEvent.change(dateInput, { target: { value: '2024-01-01' } });
    
    // Verificamos que el input ahora tenga ese valor
    expect(dateInput.value).toBe('2024-01-01');
  });

});