import React from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_COURSES } from '../../constants';
import { Button } from '../../components/Button';
import { Users, Clock, BookOpen, MoreHorizontal } from 'lucide-react';

export const TeacherClasses: React.FC = () => {
  return (
    <DashboardLayout role={UserRole.TEACHER}>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-brand-900 mb-2">My Classes</h1>
        <p className="text-slate-500">Manage your assigned courses and student rosters.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_COURSES.slice(0, 4).map((course) => (
          <div key={course.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
             <div className="h-32 bg-brand-900 relative">
               <div className="absolute inset-0 bg-black/20"></div>
               <div className="absolute bottom-4 left-4 text-white">
                 <span className="text-xs font-medium bg-brand-gold text-brand-900 px-2 py-1 rounded mb-2 inline-block">Active</span>
                 <h3 className="font-serif text-xl">{course.title}</h3>
               </div>
             </div>
             
             <div className="p-6">
               <div className="space-y-3 mb-6">
                 <div className="flex items-center text-sm text-slate-600">
                   <Clock size={16} className="mr-3 text-slate-400" />
                   {course.schedule}
                 </div>
                 <div className="flex items-center text-sm text-slate-600">
                   <Users size={16} className="mr-3 text-slate-400" />
                   {course.studentsCount} Students Enrolled
                 </div>
                 <div className="flex items-center text-sm text-slate-600">
                   <BookOpen size={16} className="mr-3 text-slate-400" />
                   12 Lessons Completed
                 </div>
               </div>
               
               <div className="flex space-x-2">
                 <Button variant="outline" size="sm" fullWidth>Syllabus</Button>
                 <Button variant="primary" size="sm" fullWidth>Students</Button>
               </div>
             </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};