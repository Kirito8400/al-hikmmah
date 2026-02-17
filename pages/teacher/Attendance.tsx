import React, { useState } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_STUDENTS, MOCK_COURSES } from '../../constants';
import { Button } from '../../components/Button';
import { Calendar, Save, Check, X, Clock } from 'lucide-react';

export const TeacherAttendance: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState(MOCK_COURSES[0].id);
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent' | 'late'>>({});

  const handleMark = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  return (
    <DashboardLayout role={UserRole.TEACHER}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl text-brand-900 mb-2">Class Attendance</h1>
          <p className="text-slate-500">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="flex items-center space-x-4">
           <select 
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="px-4 py-2 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:border-brand-900 min-w-[200px]"
           >
              {MOCK_COURSES.slice(0, 4).map(c => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
           </select>
           <Button variant="primary">
             <Save size={18} className="mr-2" /> Save Records
           </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <th className="px-6 py-4">Student Name</th>
              <th className="px-6 py-4">ID</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_STUDENTS.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4">
                   <div className="font-medium text-brand-900">{student.name}</div>
                   <div className="text-xs text-slate-400">Grade: {student.grade}</div>
                </td>
                <td className="px-6 py-4 font-mono text-slate-500">{student.enrollmentId}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center space-x-2">
                    <button 
                      onClick={() => handleMark(student.id, 'present')}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        attendance[student.id] === 'present' 
                          ? 'bg-green-100 text-green-600 border border-green-200' 
                          : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      <Check size={16} />
                    </button>
                    <button 
                      onClick={() => handleMark(student.id, 'absent')}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        attendance[student.id] === 'absent' 
                          ? 'bg-red-100 text-red-600 border border-red-200' 
                          : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      <X size={16} />
                    </button>
                     <button 
                      onClick={() => handleMark(student.id, 'late')}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        attendance[student.id] === 'late' 
                          ? 'bg-yellow-100 text-yellow-600 border border-yellow-200' 
                          : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                      }`}
                    >
                      <Clock size={16} />
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <input type="text" placeholder="Add note..." className="w-full bg-transparent border-b border-transparent focus:border-slate-300 outline-none text-xs text-slate-600 pb-1" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};