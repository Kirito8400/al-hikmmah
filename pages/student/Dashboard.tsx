import React from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_SCHEDULE, MOCK_ANNOUNCEMENTS, MOCK_GRADES } from '../../constants';
import { Calendar, BookOpen, Clock, TrendingUp, Award } from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  return (
    <DashboardLayout role={UserRole.STUDENT}>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-brand-900 mb-2">My Dashboard</h1>
        <p className="text-slate-500">Welcome back, Yusuf. You have a class in 20 minutes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
           {/* Upcoming Class Banner */}
           <div className="bg-brand-900 text-white rounded-lg shadow-lg p-6 relative overflow-hidden">
             <div className="absolute right-0 top-0 w-64 h-64 bg-brand-gold opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
             <div className="relative z-10 flex items-center justify-between">
               <div>
                 <span className="text-brand-gold font-medium uppercase tracking-wider text-xs">Up Next</span>
                 <h2 className="text-2xl font-serif mt-1">Advanced Tajweed</h2>
                 <div className="flex items-center mt-2 text-slate-300 text-sm">
                   <Clock size={16} className="mr-2" /> 09:00 AM - 10:30 AM
                   <span className="mx-3">|</span>
                   <span className="bg-brand-800 px-2 py-0.5 rounded text-xs">Hall A</span>
                 </div>
               </div>
               <div className="text-right">
                 <button className="bg-brand-gold text-brand-900 px-6 py-2 rounded-md font-medium hover:bg-yellow-500 transition-colors">Join Class</button>
               </div>
             </div>
           </div>

           {/* Recent Grades */}
           <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
              <h3 className="font-serif text-xl text-brand-900 mb-4">Recent Results</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {MOCK_GRADES.slice(0, 4).map((grade) => (
                   <div key={grade.id} className="p-4 bg-slate-50 rounded-lg flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-brand-900">{grade.subject}</h4>
                        <p className="text-xs text-slate-500">Mid-Term Assessment</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-brand-900">{grade.grade}</div>
                        <div className="text-xs text-green-600">{grade.score}%</div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
           
           {/* Schedule List */}
           <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
              <h3 className="font-serif text-xl text-brand-900 mb-4">Today's Schedule</h3>
              <div className="space-y-4">
               {MOCK_SCHEDULE.map((item) => (
                 <div key={item.id} className="flex items-center justify-between p-3 border-b border-slate-50 last:border-0">
                    <div className="flex items-center">
                       <div className="w-12 text-sm text-slate-500">{item.time.split(' ')[0]}</div>
                       <div className="w-1 h-8 bg-brand-gold mx-4 rounded-full"></div>
                       <div>
                          <div className="font-medium text-brand-900">{item.subject}</div>
                          <div className="text-xs text-slate-400">{item.room} • {item.type}</div>
                       </div>
                    </div>
                    {item.id === 1 && <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Now</span>}
                 </div>
               ))}
              </div>
           </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
           <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
              <h3 className="font-serif text-xl text-brand-900 mb-4">Attendance</h3>
              <div className="flex items-center justify-center relative w-40 h-40 mx-auto mb-4">
                 <svg className="w-full h-full transform -rotate-90">
                    <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-100" />
                    <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="440" strokeDashoffset="44" className="text-green-500" />
                 </svg>
                 <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-3xl font-bold text-brand-900">90%</span>
                    <span className="text-xs text-slate-500">Overall</span>
                 </div>
              </div>
              <p className="text-center text-sm text-slate-500">You have attended 45 out of 50 classes.</p>
           </div>

           <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
             <h3 className="font-serif text-xl text-brand-900 mb-4">Notices</h3>
             <div className="space-y-4">
               {MOCK_ANNOUNCEMENTS.map((notice) => (
                 <div key={notice.id} className="text-sm">
                    <span className="text-brand-gold text-xs font-bold uppercase">{notice.category}</span>
                    <p className="text-brand-900 font-medium mt-1 hover:underline cursor-pointer">{notice.title}</p>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
};