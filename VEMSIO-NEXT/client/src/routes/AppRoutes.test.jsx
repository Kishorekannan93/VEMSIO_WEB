import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

afterEach(() => { cleanup(); vi.clearAllMocks(); });

const routeCases = [
  ['/', /See the world\s*in new detail/], ['/about/', /Mapping Reality/], ['/services/', /Spatial services/],
  ['/photogrammetry/', /Photogrammetry/], ['/lidar-processing/', /LiDAR Processing/], ['/tlsmls/', /TLS \/ MLS/],
  ['/3d-modeling/', /3D Modeling/], ['/gis/', /^GIS$/], ['/bimcad/', /BIM \/ CAD/],
  ['/products/', /Spatial work/], ['/contact/', /Let.s get/], ['/an-unknown-place/', /This page isn.t on the map/],
];

describe.each(routeCases)('route %s', (path, heading) => {
  it('renders its page directly', async () => {
    render(<MemoryRouter initialEntries={[path]}><App/></MemoryRouter>);
    expect(await screen.findByRole('heading', { name: heading }, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});
