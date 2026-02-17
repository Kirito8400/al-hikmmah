import React, { useState } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_STUDENTS } from '../../constants';
import { Button } from '../../components/Button';
import { Search, Filter, MoreVertical, Plus } from 'lucide-react';

export const StudentList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = MOCK_STUDENTS.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.enrollmentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout role={UserRole.ADMIN}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl text-brand-900 mb-2">Student Directory</h1>
          <p className="text-slate-500">Manage enrollment, status, and records.</p>
        </div>
        <Button variant="primary">
          <Plus size={18} className="mr-2" /> Add New Student
        </Button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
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
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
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
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-brand-900 p-1 rounded">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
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
    </DashboardLayout>
  );
};