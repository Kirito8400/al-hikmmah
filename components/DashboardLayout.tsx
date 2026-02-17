import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, Calendar, Settings, LogOut, FileText, Bell, Search } from 'lucide-react';
import { INSTITUTION_NAME } from '../constants';
import { UserRole } from '../types';

interface SidebarItem {
  name: string;
  path: string;
  icon: React.ElementType;
}

const roleMenus: Record<UserRole, SidebarItem[]> = {
  [UserRole.ADMIN]: [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Students', path: '/admin/students', icon: Users },
    { name: 'Faculty', path: '/admin/faculty', icon: Users },
    { name: 'Courses', path: '/admin/courses', icon: BookOpen },
    { name: 'Finance', path: '/admin/finance', icon: FileText },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ],
  [UserRole.TEACHER]: [
    { name: 'Overview', path: '/teacher', icon: LayoutDashboard },
    { name: 'My Classes', path: '/teacher/classes', icon: BookOpen },
    { name: 'Attendance', path: '/teacher/attendance', icon: Calendar },
    { name: 'Grading', path: '/teacher/grades', icon: FileText },
  ],
  [UserRole.STUDENT]: [
    { name: 'Dashboard', path: '/student', icon: LayoutDashboard },
    { name: 'My Courses', path: '/student/courses', icon: BookOpen },
    { name: 'Results', path: '/student/results', icon: FileText },
    { name: 'Fees', path: '/student/fees', icon: FileText },
  ],
  [UserRole.PARENT]: [],
  [UserRole.GUEST]: []
};

interface Props {
  role: UserRole;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<Props> = ({ role, children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const menuItems = roleMenus[role] || [];

  const handleLogout = () => {
    // In a real app, clear auth tokens here
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-900 text-white flex-shrink-0 hidden md:flex flex-col">
        <div className="p-6 border-b border-brand-800 flex items-center space-x-3">
          <div className="w-8 h-8 bg-brand-gold flex items-center justify-center text-brand-900 font-serif font-bold rounded">AH</div>
          <span className="font-serif text-lg font-medium tracking-tight">Admin Portal</span>
        </div>

        <nav className="flex-grow py-6 px-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-md transition-all duration-200 group ${
                  isActive 
                    ? 'bg-brand-800 text-white shadow-sm' 
                    : 'text-slate-400 hover:bg-brand-800/50 hover:text-white'
                }`}
              >
                <item.icon size={20} className={isActive ? 'text-brand-gold' : 'text-slate-500 group-hover:text-slate-300'} />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-brand-800">
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 text-slate-400 hover:text-white transition-colors w-full"
          >
            <LogOut size={20} />
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="flex items-center flex-1">
            <div className="relative w-64 text-slate-400 focus-within:text-brand-900">
              <span className="absolute inset-y-0 left-0 flex items-center pl-2">
                <Search size={18} />
              </span>
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full py-2 pl-10 pr-4 bg-slate-50 border-none rounded-md focus:ring-1 focus:ring-brand-200 focus:bg-white text-sm transition-all"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative text-slate-500 hover:text-brand-900 transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200"></div>
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-brand-900">Administrator</p>
                <p className="text-xs text-slate-500">{role}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
                <img src="https://picsum.photos/100/100" alt="Avatar" className="w-full h-full object-cover"/>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
             {children}
          </div>
        </main>
      </div>
    </div>
  );
};