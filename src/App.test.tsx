import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('App', () => {
  it('renders the landing page with the main sections', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: /Toute l'histoire du véhicule/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Trois étapes, cinq minutes.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ce que le rapport révèle.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Pensé pour le marché sénégalais.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Des prix clairs, en FCFA.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Questions fréquentes.' })).toBeInTheDocument();
    expect(screen.getAllByText(/5\s000\sFCFA/).length).toBeGreaterThan(0);
  });

  it('redirects unknown routes to the landing page', () => {
    render(
      <MemoryRouter initialEntries={['/route-inconnue']}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: /Toute l'histoire du véhicule/ })).toBeInTheDocument();
  });
});
