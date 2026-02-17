import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../../components/DashboardLayout';
import { Modal } from '../../components/Modal';
import { UserRole, Student } from '../../types';
import { MOCK_STUDENTS } from '../../constants';
import { Button } from '../../components/Button';
import { Search, Filter, MoreVertical, Plus, Eye, Edit, Trash2, Ban } from 'lucide-react';

export const StudentList: React.FC = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Form State
  const initialFormState = {
    firstName: '',
    lastName: '',
    dob: '',
    gender: 'Male',
    program: 'Hifz Program - Year 1',
    admissionDate: new Date().toISOString().split('T')[0],
    guardianName: '',
    relationship: 'Father',
    phone: '',
    email: '',
    address: ''
  };
  const [formData, setFormData] = useState(initialFormState);

  // Load students from LocalStorage or seed with Mock data
  useEffect(() => {
    const storedStudents = localStorage.getItem('app_students');
    if (storedStudents) {
      setStudents(JSON.parse(storedStudents));
    } else {
      // Seed with initial mock data if empty
      const initialData = MOCK_STUDENTS.slice(0, 3); // Use 3 records as requested
      setStudents(initialData);
      localStorage.setItem('app_students', JSON.stringify(initialData));
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddStudent = () => {
    // Generate IDs
    const newId = (Math.floor(Math.random() * 10000) + 1).toString();
    const enrollmentId = `AH-${new Date().getFullYear()}-${newId.padStart(3, '0')}`;
    
    const newStudent: Student = {
      id: newId,
      enrollmentId: enrollmentId,
      name: `${formData.firstName} ${formData.lastName}`,
      grade: formData.program,
      attendance: 100, // Default for new student
      status: 'Active',
      guardianName: formData.guardianName,
      feesPaid: false, // Default
      email: formData.email,
      phone: formData.phone,
      dob: formData.dob,
      address: formData.address,
      joiningDate: formData.admissionDate
    };

    const updatedStudents = [newStudent, ...students];
    setStudents(updatedStudents);
    localStorage.setItem('app_students', JSON.stringify(updatedStudents));
    
    setIsAddModalOpen(false);
    setFormData(initialFormState);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this student record?')) {
      const updatedStudents = students.filter(s => s.id !== id);
      setStudents(updatedStudents);
      localStorage.setItem('app_students', JSON.stringify(updatedStudents));
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.enrollmentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleDropdown = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setActiveDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <DashboardLayout role={UserRole.ADMIN}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl text-brand-900 mb-2">Student Directory</h1>
          <p className="text-slate-500">Manage enrollment, status, and records.</p>
        </div>
        <Button variant="primary" onClick={() => setIsAddModalOpen(true)}>
          <Plus size={18} className="mr-2" /> Add New Student
        </Button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden min-h-[400px]">
        {/* Filters */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search size={18} />
            </span>
            <input 
              type="text" 
              placeholder="Search by name or ID..." 
              className="w-full py-2 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-900 focus:border-brand-900 outline-none text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="ghost" size="sm" className="text-slate-600">
            <Filter size={18} className="mr-2" /> Filter
          </Button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4">Grade / Class</th>
                <th className="px-6 py-4">Attendance</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Fees</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr 
                    key={student.id} 
                    className="hover:bg-slate-50/50 transition-colors group cursor-pointer"
                    onClick={() => navigate(`/admin/students/${student.id}`)}
                  >
                    <td className="px-6 py-4 font-mono text-slate-500">{student.enrollmentId}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-brand-900">{student.name}</div>
                      <div className="text-xs text-slate-400">Guardian: {student.guardianName}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{student.grade}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${student.attendance > 90 ? 'bg-green-500' : student.attendance > 75 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${student.attendance}%` }}></div>
                        </div>
                        <span className="text-xs text-slate-500">{student.attendance}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        student.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                     <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        student.feesPaid ? 'bg-blue-50 text-blue-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {student.feesPaid ? 'Paid' : 'Due'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right relative">
                      <button 
                        onClick={(e) => toggleDropdown(student.id, e)}
                        className="text-slate-400 hover:text-brand-900 p-1 rounded transition-colors"
                      >
                        <MoreVertical size={16} />
                      </button>
                      
                      {/* Dropdown Menu */}
                      {activeDropdown === student.id && (
                        <div className="absolute right-8 top-8 w-48 bg-white border border-slate-100 shadow-lg rounded-md z-20 overflow-hidden animate-fade-in">
                          <button onClick={(e) => { e.stopPropagation(); navigate(`/admin/students/${student.id}`); }} className="w-full text-left px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-brand-900 flex items-center transition-colors">
                            <Eye size={16} className="mr-2" /> View Profile
                          </button>
                          <button onClick={(e) => e.stopPropagation()} className="w-full text-left px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-brand-900 flex items-center transition-colors">
                            <Edit size={16} className="mr-2" /> Edit Details
                          </button>
                          <button onClick={(e) => e.stopPropagation()} className="w-full text-left px-4 py-3 text-yellow-600 hover:bg-yellow-50 flex items-center transition-colors">
                            <Ban size={16} className="mr-2" /> Suspend
                          </button>
                          <button onClick={(e) => handleDelete(student.id, e)} className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 flex items-center transition-colors border-t border-slate-50">
                            <Trash2 size={16} className="mr-2" /> Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    No students found. Add a new student to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
           <span className="text-xs text-slate-500">Showing {filteredStudents.length} entries</span>
           <div className="flex space-x-2">
             <Button size="sm" variant="ghost" disabled>Previous</Button>
             <Button size="sm" variant="ghost">Next</Button>
           </div>
        </div>
      </div>

      {/* Add Student Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Register New Student"
        size="lg"
      >
        <div className="space-y-6">
          {/* Section 1: Personal Info */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Student Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                <input 
                  type="text" 
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900" 
                  placeholder="e.g. Yusuf" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                <input 
                  type="text" 
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900" 
                  placeholder="e.g. Ahmed" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Date of Birth</label>
                <input 
                  type="date" 
                  name="dob"
                  value={formData.dob}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900 text-slate-600" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Gender</label>
                <select 
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900 text-slate-600 bg-white"
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Enrollment */}
          <div>
             <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Enrollment Details</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Program / Class</label>
                  <select 
                    name="program"
                    value={formData.program}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900 text-slate-600 bg-white"
                  >
                    <option>Hifz Program - Year 1</option>
                    <option>Hifz Program - Year 2</option>
                    <option>Alimiyyah - Year 1</option>
                    <option>Islamic Studies (Part-time)</option>
                  </select>
               </div>
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Admission Date</label>
                  <input 
                    type="date" 
                    name="admissionDate"
                    value={formData.admissionDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900 text-slate-600" 
                  />
               </div>
             </div>
          </div>

          {/* Section 3: Guardian */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-100 pb-2">Guardian Details</h4>
            <div className="grid grid-cols-1 gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Guardian Name</label>
                  <input 
                    type="text" 
                    name="guardianName"
                    value={formData.guardianName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Relationship</label>
                  <select 
                    name="relationship"
                    value={formData.relationship}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900 text-slate-600 bg-white"
                  >
                    <option>Father</option>
                    <option>Mother</option>
                    <option>Uncle</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900" 
                    placeholder="+1 (555) 000-0000" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900" 
                    placeholder="parent@example.com" 
                  />
                </div>
              </div>
              <div>
                 <label className="block text-sm font-medium text-slate-700 mb-2">Residential Address</label>
                 <textarea 
                   name="address"
                   value={formData.address}
                   onChange={handleInputChange}
                   rows={2} 
                   className="w-full px-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900"
                 ></textarea>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t border-slate-100">
            <Button type="button" variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button type="button" variant="primary" onClick={handleAddStudent}>Register Student</Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
};