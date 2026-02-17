import React, { useState } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_COURSES } from '../../constants';
import { Button } from '../../components/Button';
import { Search, Plus, Calendar, Users, BookOpen, Clock, MoreHorizontal } from 'lucide-react';

export const CourseManagement: React.FC = () => {
  return (
    <DashboardLayout role={UserRole.ADMIN}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl text-brand-900 mb-2">Course Management</h1>
          <p className="text-slate-500">Oversee curriculum, scheduling, and class assignments.</p>
        </div>
        <Button variant="primary">
          <Plus size={18} className="mr-2" /> Create New Course
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Quick Stats */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex items-center space-x-4">
           <div className="p-3 bg-blue-50 text-blue-700 rounded-full">
             <BookOpen size={24} />
           </div>
           <div>
             <p className="text-sm text-slate-500">Total Courses</p>
             <p className="text-2xl font-serif text-brand-900">28</p>
           </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex items-center space-x-4">
           <div className="p-3 bg-green-50 text-green-700 rounded-full">
             <Users size={24} />
           </div>
           <div>
             <p className="text-sm text-slate-500">Active Students</p>
             <p className="text-2xl font-serif text-brand-900">1,240</p>
           </div>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex items-center space-x-4">
           <div className="p-3 bg-purple-50 text-purple-700 rounded-full">
             <Clock size={24} />
           </div>
           <div>
             <p className="text-sm text-slate-500">Weekly Classes</p>
             <p className="text-2xl font-serif text-brand-900">145</p>
           </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-serif text-xl text-brand-900">Active Courses</h3>
          <div className="relative">
             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
             <input type="text" placeholder="Filter courses..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:border-brand-900" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
          {MOCK_COURSES.map((course) => (
            <div key={course.id} className="border border-slate-200 rounded-lg p-5 hover:shadow-md transition-shadow group bg-white">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-brand-50 text-brand-900 rounded-md group-hover:bg-brand-900 group-hover:text-brand-gold transition-colors">
                  <BookOpen size={20} />
                </div>
                <button className="text-slate-400 hover:text-brand-900">
                  <MoreHorizontal size={20} />
                </button>
              </div>
              
              <h4 className="font-serif text-lg text-brand-900 mb-1">{course.title}</h4>
              <p className="text-sm text-slate-500 mb-4">Instructor: {course.instructor}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-xs text-slate-600">
                  <Calendar size={14} className="mr-2 text-slate-400" />
                  {course.schedule}
                </div>
                <div className="flex items-center text-xs text-slate-600">
                  <Users size={14} className="mr-2 text-slate-400" />
                  {course.studentsCount} Students Enrolled
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                 <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">Active</span>
                 <Button variant="ghost" size="sm" className="h-8 text-xs">Manage</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};