import { Navigate, Route, Routes } from 'react-router-dom'
import {
  ProtectedRoute,
  PublicOnlyRoute,
} from './components/ProtectedRoute.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import PhaseNoticePage from './pages/PhaseNoticePage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'

export default function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route
          path="/requests/new"
          element={
            <PhaseNoticePage
              title="Create Support Request"
              description="The concern submission workflow and campus routing guide will be built in the next phase. Navigation and route protection are ready."
            />
          }
        />
        <Route
          path="/requests"
          element={
            <PhaseNoticePage
              title="My Support Requests"
              description="The dedicated request directory and full ticket timeline view will be expanded in the next phase. You can currently inspect recent requests from your Dashboard."
            />
          }
        />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
