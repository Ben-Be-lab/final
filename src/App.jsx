import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/MainLayout.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Services from './pages/Services.jsx';
import BookingPage from './pages/BookingPage.jsx';

import UserDashboard from './pages/UserDashboard.jsx';
import ProviderDashboard from './pages/ProviderDashboard.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTES (With Navbar/Footer) */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="Services" element={<Services />} />
        </Route>

        {/* AUTH ROUTES */}
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />

        {/* DASHBOARD ROUTE (Standalone - No MainLayout) */}
        <Route path="UserDashboard" element={<UserDashboard />} />
<Route path="/ProviderDashboard" element={<ProviderDashboard />} />
        {/* BOOKING ROUTE */}
        <Route path="/book/:serviceId" element={<BookingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;