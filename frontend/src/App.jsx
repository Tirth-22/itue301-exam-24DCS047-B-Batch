import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import BookAppointmentPage from './pages/BookAppointmentPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import MyAppointmentsPage from './pages/MyAppointmentsPage.jsx';

const DoctorPanel = lazy(() => import('./pages/DoctorPanel.jsx'));

function App() {
  return (
    <>
      <NavBar />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/book"
            element={
              <ProtectedRoute>
                <BookAppointmentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-appointments"
            element={
              <ProtectedRoute>
                <MyAppointmentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doctor"
            element={
              <ProtectedRoute allowedRoles={['doctor']} unauthorizedTo="/my-appointments">
                <Suspense fallback={<p className="notice">Loading doctor tools…</p>}>
                  <DoctorPanel />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<p className="notice">Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;
