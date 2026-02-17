import React from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_COURSES } from '../../constants';
import { Button } from '../../components/Button';
import { BookOpen, User, Calendar, FileText, Download } from 'lucide-react';

export const StudentCourses: React.FC = () => {
  return (
    <DashboardLayout role={UserRole.STUDENT}>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-brand-900 mb-2">My Courses</h1>
        <p className="text-slate-500">Access course materials and syllabus.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_COURSES.slice(0, 4).map((course) => (
          <div key={course.id} className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-md transition-shadow">
             <div className="flex justify-between items-start mb-4">
               <h3 className="font-serif text-xl text-brand-900">{course.title}</h3>
               <span className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded font-medium">Enrolled</span>
             </div>
             
             <div className="space-y-3 mb-6">
               <div className="flex items-center text-sm text-slate-600">
                 <User size={16} className="mr-3 text-brand-gold" />
                 {course.instructor}
               </div>
               <div className="flex items-center text-sm text-slate-600">
                 <Calendar size={16} className="mr-3 text-brand-gold" />
                 {course.schedule}
               </div>
             </div>

             <div className="mb-6">
               <div className="flex justify-between text-xs text-slate-500 mb-1">
                 <span>Progress</span>
                 <span>65%</span>
               </div>
               <div className="w-full bg-slate-100 rounded-full h-1.5">
                 <div className="bg-brand-900 h-1.5 rounded-full" style={{ width: '65%' }}></div>
               </div>
             </div>
             
             <div className="flex flex-col sm:flex-row gap-3">
               <Button variant="outline" size="sm" className="flex-1">
                 <FileText size={16} className="mr-2" /> Syllabus
               </Button>
               <Button variant="outline" size="sm" className="flex-1">
                 <Download size={16} className="mr-2" /> Resources
               </Button>
             </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};