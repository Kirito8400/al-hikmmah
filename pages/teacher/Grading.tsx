import React from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_STUDENTS, MOCK_COURSES } from '../../constants';
import { Button } from '../../components/Button';
import { Save, FileText, Download } from 'lucide-react';

export const TeacherGrading: React.FC = () => {
  return (
    <DashboardLayout role={UserRole.TEACHER}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl text-brand-900 mb-2">Grading & Results</h1>
          <p className="text-slate-500">Record assessment scores and term results.</p>
        </div>
        <div className="flex space-x-3">
           <Button variant="outline">
             <Download size={18} className="mr-2" /> Export
           </Button>
           <Button variant="primary">
             <Save size={18} className="mr-2" /> Publish Results
           </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div>
             <label className="block text-sm font-medium text-slate-700 mb-2">Select Course</label>
             <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900">
               {MOCK_COURSES.slice(0, 4).map(c => <option key={c.id}>{c.title}</option>)}
             </select>
           </div>
           <div>
             <label className="block text-sm font-medium text-slate-700 mb-2">Assessment Type</label>
             <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900">
               <option>Mid-Term Exam</option>
               <option>Final Exam</option>
               <option>Assignment 1</option>
               <option>Oral Recitation</option>
             </select>
           </div>
           <div>
             <label className="block text-sm font-medium text-slate-700 mb-2">Max Score</label>
             <input type="number" defaultValue={100} className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:border-brand-900" />
           </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <th className="px-6 py-4">Student</th>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4 w-32">Score</th>
              <th className="px-6 py-4 w-32">Grade</th>
              <th className="px-6 py-4">Feedback</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_STUDENTS.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-medium text-brand-900">{student.name}</td>
                <td className="px-6 py-4 font-mono text-slate-500">{student.enrollmentId}</td>
                <td className="px-6 py-4">
                   <input type="text" className="w-20 px-2 py-1 border border-slate-200 rounded text-center focus:border-brand-900 outline-none" placeholder="0" />
                </td>
                <td className="px-6 py-4">
                   <input type="text" className="w-20 px-2 py-1 border border-slate-200 rounded text-center focus:border-brand-900 outline-none bg-slate-50" placeholder="-" readOnly />
                </td>
                <td className="px-6 py-4">
                   <input type="text" className="w-full px-2 py-1 border-b border-transparent focus:border-slate-300 outline-none text-slate-600" placeholder="Enter remarks..." />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};