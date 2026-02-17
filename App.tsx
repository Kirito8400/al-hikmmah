import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { About } from './pages/About';
import { Admissions } from './pages/Admissions';
import { Courses } from './pages/Courses';
import { Contact } from './pages/Contact';
import { AdminDashboard } from './pages/admin/Dashboard';
import { StudentList } from './pages/admin/Students';

// Placeholder for other pages
const Placeholder = ({ title }: { title: string }) => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="text-center">
      <h1 className="font-serif text-4xl text-brand-900 mb-4">{title}</h1>
      <p className="text-slate-500">This page is under construction.</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<StudentList />} />
        <Route path="/admin/faculty" element={<Placeholder title="Faculty Management" />} />
        <Route path="/admin/finance" element={<Placeholder title="Finance" />} />
        
        {/* Teacher Routes (Redirects to placeholder for demo) */}
        <Route path="/teacher" element={<Placeholder title="Teacher Portal" />} />

        {/* Student Routes (Redirects to placeholder for demo) */}
        <Route path="/student" element={<Placeholder title="Student Portal" />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;