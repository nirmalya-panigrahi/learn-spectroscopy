import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '@/src/App';
import iaoJson from '@/public/assets/aistudio/iao-spectra-gemini-code-1797951192370_afc5d04f.json';
import ichoJson from '@/public/assets/aistudio/icho-spectra-gemini-code-1797951192370_866f7049.json';

describe('Prism Atlas integration flows', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        if (url.includes('icho-spectra')) {
          return { ok: true, status: 200, json: async () => ichoJson };
        }
        if (url.includes('iao-spectra')) {
          return { ok: true, status: 200, json: async () => iaoJson };
        }
        return { ok: false, status: 404, json: async () => ({}) };
      }),
    );
  });

  it('loads datasets and renders the spectroscopy hero page with persistent sidebar and no top header (Blue Pill)', async () => {
    render(<App />);
    expect(screen.getByText(/Loading spectroscopy atlas/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Spectroscopy: reading matter through light/i })).toBeInTheDocument();
    });

    expect(screen.queryByRole('navigation', { name: /Primary navigation/i })).toBeNull();
    expect(screen.getByRole('navigation', { name: /Concept pages/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Explore Chemistry/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Explore Astronomy/i })).toBeInTheDocument();
  });

  it('navigates into Chemistry concept pages and switches explanation tabs', async () => {
    render(<App />);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Explore Chemistry/i })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Explore Chemistry/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Generalized Index of Hydrogen Deficiency/i })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('tab', { name: /Rules & Boundary Limits/i }));
    expect(screen.getByText(/Key invariants/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Use Cases & Pitfalls/i }));
    expect(screen.getByText(/Common pitfalls to avoid/i)).toBeInTheDocument();
  });

  it('searches and jumps to an Astronomy concept via the sidebar Concept Index', async () => {
    render(<App />);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Search Concept Index/i })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Search Concept Index/i }));
    const search = screen.getByPlaceholderText(/Search Karplus, Saha/i);
    fireEvent.change(search, { target: { value: 'Saha' } });

    const sahaBtn = await screen.findByRole('button', { name: /Saha Ionization Equilibrium/i });
    fireEvent.click(sahaBtn);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Saha Ionization Equilibrium/i })).toBeInTheDocument();
    });
  });

  it('shows an error state and retry action when datasets fail to load (Red Pill)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({ ok: false, status: 500, json: async () => ({}) })),
    );

    render(<App />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Could not load data/i })).toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: /Try again/i })).toBeInTheDocument();
  });
});
