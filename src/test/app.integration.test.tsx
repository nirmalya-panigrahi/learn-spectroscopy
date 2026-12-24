import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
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

  it('navigates into Chemistry concept pages and exercises all tabs including Physics & Olympiad Problems', async () => {
    render(<App />);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Explore Chemistry/i })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Explore Chemistry/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Generalized Index of Hydrogen Deficiency/i })).toBeInTheDocument();
    });

    // Physics & Derivation tab
    fireEvent.click(screen.getByRole('tab', { name: /Physics & Derivation/i }));
    expect(screen.getByText(/First-principles physical derivation/i)).toBeInTheDocument();

    // Olympiad Problems tab + Hint / Solution toggles
    fireEvent.click(screen.getByRole('tab', { name: /Olympiad Problems/i }));
    const hintButtons = screen.getAllByRole('button', { name: /Show Hint/i });
    fireEvent.click(hintButtons[0]);
    expect(screen.getByText(/^Hint$/i)).toBeInTheDocument();

    const solButtons = screen.getAllByRole('button', { name: /Show Solution/i });
    fireEvent.click(solButtons[0]);
    expect(screen.getByText(/Worked Solution/i)).toBeInTheDocument();

    // Rules & Limits and Use Cases & Pitfalls tabs
    fireEvent.click(screen.getByRole('tab', { name: /Rules & Limits/i }));
    expect(screen.getByText(/Key invariants/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /Use Cases & Pitfalls/i }));
    expect(screen.getByText(/Common pitfalls to avoid/i)).toBeInTheDocument();
  });

  it('switches basics interaction modes on hero page and jumps to a bridge concept', async () => {
    render(<App />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Basics: Three Ways Light Talks to Matter/i })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Scattering \/ Raman/i }));
    expect(screen.getByText(/Anti-Stokes/i)).toBeInTheDocument();

    const progression = screen.getByRole('region', { name: /Recommended learning progression/i });
    fireEvent.click(within(progression).getByRole('button', { name: /Beer–Lambert Law/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Beer–Lambert Law, Optical Depth/i })).toBeInTheDocument();
    });
  });

  it('opens the 118-element Periodic Table of Spectroscopy and switches views', async () => {
    render(<App />);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Open Periodic Table/i })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Open Periodic Table/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Periodic Table of Spectroscopy/i })).toBeInTheDocument();
    });

    const tableToggle = screen.getByRole('button', { name: /Full Table/i });
    fireEvent.click(tableToggle);

    const search = screen.getByPlaceholderText(/Filter by element/i);
    fireEvent.change(search, { target: { value: 'Oganesson' } });
    expect(screen.getByText(/Oganesson/i)).toBeInTheDocument();
  });

  it('searches and jumps to an Astronomy concept via the sidebar Concept Index', async () => {
    render(<App />);
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /Search Concept Index/i })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Search Concept Index/i }));
    const dialog = await screen.findByRole('dialog');
    const search = within(dialog).getByPlaceholderText(/Search Karplus, Saha/i);
    fireEvent.change(search, { target: { value: 'Saha' } });

    const sahaBtn = await within(dialog).findByRole('button', { name: /Saha Ionization Equilibrium/i });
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
