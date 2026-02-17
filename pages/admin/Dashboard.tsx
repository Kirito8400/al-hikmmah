import React from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { DASHBOARD_STATS, MOCK_ANNOUNCEMENTS } from '../../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { MoreHorizontal, ArrowUpRight } from 'lucide-react';

const data = [
  { name: 'Jan', students: 1100 },
  { name: 'Feb', students: 1150 },
  { name: 'Mar', students: 1180 },
  { name: 'Apr', students: 1210 },
  { name: 'May', students: 1240 },
  { name: 'Jun', students: 1240 },
];

const attendanceData = [
  { name: 'Mon', present: 95 },
  { name: 'Tue', present: 92 },
  { name: 'Wed', present: 96 },
  { name: 'Thu', present: 88 },
  { name: 'Fri', present: 94 },
];

export const AdminDashboard: React.FC = () => {
  return (
    <DashboardLayout role={UserRole.ADMIN}>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-brand-900 mb-2">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back, Administrator. Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {DASHBOARD_STATS.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-brand-50 text-brand-900 rounded-md">
                <stat.icon size={20} />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                stat.trend === 'up' ? 'bg-green-50 text-green-700' : 'bg-slate-50 text-slate-600'
              }`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-2xl font-serif text-brand-900 mb-1">{stat.value}</h3>
            <p className="text-sm text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-serif text-lg text-brand-900">Enrollment Trends</h3>
              <p className="text-sm text-slate-400">Student growth over current academic year</p>
            </div>
            <button className="text-slate-400 hover:text-brand-900"><MoreHorizontal size={20} /></button>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F172A" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0F172A" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '4px' }}
                  itemStyle={{ color: '#0F172A' }}
                />
                <Area type="monotone" dataKey="students" stroke="#0F172A" strokeWidth={2} fillOpacity={1} fill="url(#colorStudents)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Secondary Chart */}
        <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-serif text-lg text-brand-900">Weekly Attendance</h3>
              <p className="text-sm text-slate-400">Average daily presence</p>
            </div>
          </div>
          <div className="h-72">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '4px' }}
                />
                <Bar dataKey="present" fill="#D4AF37" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        {/* Recent Announcements */}
        <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg text-brand-900">Recent Notices</h3>
            <button className="text-sm text-brand-gold font-medium hover:text-brand-900">View All</button>
          </div>
          <div className="space-y-4">
            {MOCK_ANNOUNCEMENTS.map((notice) => (
              <div key={notice.id} className="flex items-start p-4 bg-slate-50 rounded-md border border-slate-100 hover:bg-slate-100 transition-colors cursor-pointer">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                     <span className="text-xs font-semibold text-brand-900 uppercase tracking-wide bg-white px-2 py-1 rounded border border-slate-200">{notice.category}</span>
                     <span className="text-xs text-slate-400">{notice.date}</span>
                  </div>
                  <h4 className="text-sm font-medium text-brand-900 mb-1">{notice.title}</h4>
                  <p className="text-xs text-slate-500 line-clamp-1">{notice.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
          <h3 className="font-serif text-lg text-brand-900 mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Add Student', icon: ArrowUpRight },
              { label: 'Post Notice', icon: ArrowUpRight },
              { label: 'Generate Report', icon: ArrowUpRight },
              { label: 'Collect Fees', icon: ArrowUpRight },
            ].map((action, i) => (
               <button key={i} className="flex flex-col items-center justify-center p-6 border border-slate-200 rounded-md hover:border-brand-gold hover:bg-brand-50 transition-all group">
                 <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-3 group-hover:bg-white group-hover:text-brand-gold transition-colors">
                   <action.icon size={18} />
                 </div>
                 <span className="text-sm font-medium text-slate-600 group-hover:text-brand-900">{action.label}</span>
               </button>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};