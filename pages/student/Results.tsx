import React from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_GRADES } from '../../constants';
import { Button } from '../../components/Button';
import { Download, Award } from 'lucide-react';

export const StudentResults: React.FC = () => {
  return (
    <DashboardLayout role={UserRole.STUDENT}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl text-brand-900 mb-2">Academic Results</h1>
          <p className="text-slate-500">View your performance history and transcripts.</p>
        </div>
        <Button variant="outline">
          <Download size={18} className="mr-2" /> Download Transcript
        </Button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden mb-8">
        <div className="p-6 border-b border-slate-100 bg-brand-50/50">
          <h3 className="font-serif text-lg text-brand-900">Current Term: Spring 2024</h3>
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <th className="px-6 py-4">Subject</th>
              <th className="px-6 py-4">Assessment Type</th>
              <th className="px-6 py-4">Score</th>
              <th className="px-6 py-4">Grade</th>
              <th className="px-6 py-4">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_GRADES.map((grade) => (
              <tr key={grade.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-medium text-brand-900">{grade.subject}</td>
                <td className="px-6 py-4 text-slate-600">Final Exam</td>
                <td className="px-6 py-4 font-mono">{grade.score}/100</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold ${
                    grade.grade.startsWith('A') ? 'bg-green-100 text-green-800' :
                    grade.grade.startsWith('B') ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {grade.grade}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500 italic">{grade.remarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-brand-900 text-white p-6 rounded-lg shadow-md flex items-center justify-between">
           <div>
             <p className="text-brand-gold uppercase text-xs font-bold tracking-wider mb-1">Cumulative GPA</p>
             <h2 className="text-4xl font-serif">3.85</h2>
           </div>
           <Award size={48} className="text-brand-gold opacity-50" />
         </div>
         <div className="bg-white border border-slate-200 p-6 rounded-lg shadow-sm">
            <h4 className="font-medium text-brand-900 mb-2">Academic Standing</h4>
            <p className="text-green-600 font-medium">Good Standing (Honor Roll)</p>
            <p className="text-xs text-slate-500 mt-2">Maintain a GPA above 3.5 to keep your scholarship.</p>
         </div>
      </div>
    </DashboardLayout>
  );
};