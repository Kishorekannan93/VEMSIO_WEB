import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

const Home = lazy(() => import('../pages/Home/Home.jsx'));
const About = lazy(() => import('../pages/About/About.jsx'));
const Services = lazy(() => import('../pages/Services/Services.jsx'));
const Photogrammetry = lazy(() => import('../pages/Photogrammetry/Photogrammetry.jsx'));
const LidarProcessing = lazy(() => import('../pages/LidarProcessing/LidarProcessing.jsx'));
const TLSMLS = lazy(() => import('../pages/TLSMLS/TLSMLS.jsx'));
const Modeling3D = lazy(() => import('../pages/Modeling3D/Modeling3D.jsx'));
const GIS = lazy(() => import('../pages/GIS/GIS.jsx'));
const BIMCAD = lazy(() => import('../pages/BIMCAD/BIMCAD.jsx'));
const Products = lazy(() => import('../pages/Products/Products.jsx'));
const Contact = lazy(() => import('../pages/Contact/Contact.jsx'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound.jsx'));
const AdminTeam = lazy(() => import('../pages/AdminTeam/AdminTeam.jsx'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<div className="loading container" role="status">Loading pageâ€¦</div>}>
      <Routes>
        <Route path="/admin" element={<Navigate to="/admin/team/" replace />} />
        <Route path="/admin/team/" element={<AdminTeam />} />
        <Route path="/" element={<Home />} />
        <Route path="/about/" element={<About />} />
        <Route path="/services/" element={<Services />} />
        <Route path="/photogrammetry/" element={<Photogrammetry />} />
        <Route path="/lidar-processing/" element={<LidarProcessing />} />
        <Route path="/tlsmls/" element={<TLSMLS />} />
        <Route path="/3d-modeling/" element={<Modeling3D />} />
        <Route path="/gis/" element={<GIS />} />
        <Route path="/bimcad/" element={<BIMCAD />} />
        <Route path="/products/" element={<Products />} />
        <Route path="/contact/" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}


