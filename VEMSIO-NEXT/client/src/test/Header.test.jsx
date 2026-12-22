import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Header from '../components/Header.jsx';

afterEach(cleanup);

describe('Header navigation', () => {
  it('opens the mobile navigation and closes it after selecting a route', async () => {
    render(<MemoryRouter><Header/></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('navigation', { name: 'Mobile navigation' }).querySelector('a[href="/about/"]'));
    expect(await screen.findByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('toggles the services dropdown with a button', () => {
    render(<MemoryRouter><Header/></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: /Capabilities/ }));
    expect(screen.getByRole('link', { name: /Photogrammetry/ })).toBeInTheDocument();
  });
});
