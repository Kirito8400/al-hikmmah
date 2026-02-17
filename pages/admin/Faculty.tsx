import React, { useState } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_FACULTY } from '../../constants';
import { Button } from '../../components/Button';
import { Search, Filter, MoreVertical, Plus, Mail, Phone } from 'lucide-react';

export const FacultyManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFaculty = MOCK_FACULTY.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout role={UserRole.ADMIN}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl text-brand-900 mb-2">Faculty Management</h1>
          <p className="text-slate-500">Manage teaching staff, assignments, and profiles.</p>
        </div>
        <Button variant="primary">
          <Plus size={18} className="mr-2" /> Add New Faculty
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
              placeholder="Search faculty name or department..." 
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
                <th className="px-6 py-4">Faculty Member</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredFaculty.map((faculty) => (
                <tr key={faculty.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-serif font-bold text-sm">
                        {faculty.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-medium text-brand-900">{faculty.name}</div>
                        <div className="text-xs text-slate-400">ID: FAC-{faculty.id.padStart(3, '0')}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{faculty.department}</td>
                  <td className="px-6 py-4 text-slate-600">{faculty.role}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2 text-slate-400">
                       <button className="hover:text-brand-gold"><Mail size={16} /></button>
                       <button className="hover:text-brand-gold"><Phone size={16} /></button>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      faculty.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'
                    }`}>
                      {faculty.status}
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
           <span className="text-xs text-slate-500">Showing {filteredFaculty.length} entries</span>
           <div className="flex space-x-2">
             <Button size="sm" variant="ghost" disabled>Previous</Button>
             <Button size="sm" variant="ghost">Next</Button>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
};