import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Exams from './pages/Exams';
import ExamTaking from './pages/ExamTaking';
import ExamResults from './pages/ExamResults';
import AdminDashboard from './pages/AdminDashboard';
import CreateExam from './pages/CreateExam';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/exam/:examId" element={<ExamTaking />} />
        <Route path="/results" element={<ExamResults />} />
        {user.role === 'teacher' && (
          <>
            <Route path="/create-exam" element={<CreateExam />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </>
        )}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default App;
