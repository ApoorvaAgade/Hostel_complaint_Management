import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import StudentDashboard from './pages/student/StudentDashboard';
import RaiseComplaint from './pages/student/RaiseComplaint';
import MyComplaints from './pages/student/MyComplaints';
import ComplaintDetail from './pages/student/ComplaintDetail';
import WardenDashboard from './pages/warden/WardenDashboard';
import WardenComplaints from './pages/warden/WardenComplaints';
import WardenComplaintDetail from './pages/warden/WardenComplaintDetail';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Student Routes */}
          <Route path="/student/dashboard" element={
            <ProtectedRoute allowedRole="STUDENT"><StudentDashboard /></ProtectedRoute>
          } />
          <Route path="/student/raise" element={
            <ProtectedRoute allowedRole="STUDENT"><RaiseComplaint /></ProtectedRoute>
          } />
          <Route path="/student/complaints" element={
            <ProtectedRoute allowedRole="STUDENT"><MyComplaints /></ProtectedRoute>
          } />
          <Route path="/student/complaints/:id" element={
            <ProtectedRoute allowedRole="STUDENT"><ComplaintDetail /></ProtectedRoute>
          } />

          {/* Warden Routes */}
          <Route path="/warden/dashboard" element={
            <ProtectedRoute allowedRole="WARDEN"><WardenDashboard /></ProtectedRoute>
          } />
          <Route path="/warden/complaints" element={
            <ProtectedRoute allowedRole="WARDEN"><WardenComplaints /></ProtectedRoute>
          } />
          <Route path="/warden/complaints/:id" element={
            <ProtectedRoute allowedRole="WARDEN"><WardenComplaintDetail /></ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;