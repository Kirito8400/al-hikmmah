import React from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_SCHEDULE, MOCK_ANNOUNCEMENTS } from '../../constants';
import { Calendar, CheckCircle, Clock, FileText } from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  return (
    <DashboardLayout role={UserRole.TEACHER}>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-brand-900 mb-2">Instructor Dashboard</h1>
        <p className="text-slate-500">Welcome back, Sheikh Abdullah. You have 2 classes today.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
             <div className="flex items-center justify-between mb-6">
               <h3 className="font-serif text-xl text-brand-900">Today's Schedule</h3>
               <span className="text-sm text-slate-500">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
             </div>
             
             <div className="space-y-4">
               {MOCK_SCHEDULE.map((item) => (
                 <div key={item.id} className="flex items-start p-4 bg-slate-50 rounded-lg border-l-4 border-brand-gold hover:bg-slate-100 transition-colors">
                   <div className="mr-6 min-w-[100px]">
                     <div className="text-brand-900 font-medium">{item.time.split(' - ')[0]}</div>
                     <div className="text-xs text-slate-500 uppercase tracking-wider">{item.type}</div>
                   </div>
                   <div>
                     <h4 className="font-medium text-brand-900 text-lg">{item.subject}</h4>
                     <div className="flex items-center text-sm text-slate-500 mt-1">
                       <span className="mr-4">Room: {item.room}</span>
                       <span>Duration: 90 min</span>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
          </div>

          {/* Pending Tasks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-serif text-lg text-brand-900">Pending Grading</h4>
                  <div className="p-2 bg-red-50 text-red-600 rounded-full">
                     <FileText size={18} />
                  </div>
                </div>
                <div className="text-3xl font-serif text-brand-900 mb-1">12</div>
                <p className="text-sm text-slate-500 mb-4">Assignments pending review</p>
                <button className="text-sm font-medium text-brand-gold hover:text-brand-900">Review Now &rarr;</button>
             </div>
             
             <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-serif text-lg text-brand-900">Attendance</h4>
                  <div className="p-2 bg-green-50 text-green-600 rounded-full">
                     <CheckCircle size={18} />
                  </div>
                </div>
                <div className="text-3xl font-serif text-brand-900 mb-1">1</div>
                <p className="text-sm text-slate-500 mb-4">Class requiring attendance</p>
                <button className="text-sm font-medium text-brand-gold hover:text-brand-900">Mark Now &rarr;</button>
             </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
           <div className="bg-brand-900 text-white rounded-lg shadow-md p-6">
              <h3 className="font-serif text-xl mb-4 text-brand-gold">Next Prayer</h3>
              <div className="flex items-center justify-between mb-2">
                 <span>Dhuhr</span>
                 <span className="font-mono text-xl">1:15 PM</span>
              </div>
              <div className="w-full bg-brand-800 rounded-full h-1 mt-4">
                 <div className="bg-brand-gold h-1 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <p className="text-xs text-brand-700 mt-2 text-center">45 mins remaining</p>
           </div>

           <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
             <h3 className="font-serif text-lg text-brand-900 mb-4">Notice Board</h3>
             <div className="space-y-4">
               {MOCK_ANNOUNCEMENTS.slice(0, 3).map((notice) => (
                 <div key={notice.id} className="pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                    <span className="text-xs font-semibold text-brand-gold uppercase">{notice.category}</span>
                    <h4 className="text-sm font-medium text-brand-900 mt-1">{notice.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">{notice.date}</p>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
};