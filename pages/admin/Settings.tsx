import React, { useState } from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { Button } from '../../components/Button';
import { INSTITUTION_NAME } from '../../constants';
import { Save, Bell, Lock, Globe, Shield, CreditCard } from 'lucide-react';

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'security', label: 'Security & Access', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing & Plans', icon: CreditCard },
  ];

  return (
    <DashboardLayout role={UserRole.ADMIN}>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-brand-900 mb-2">System Settings</h1>
        <p className="text-slate-500">Configure global preferences and system parameters.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-6 py-4 flex items-center space-x-3 border-b border-slate-50 last:border-0 transition-colors ${
                  activeTab === tab.id 
                    ? 'bg-brand-50 text-brand-900 font-medium' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <tab.icon size={18} className={activeTab === tab.id ? 'text-brand-gold' : 'text-slate-400'} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === 'general' && (
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 animate-fade-in">
              <h2 className="font-serif text-xl text-brand-900 mb-6 pb-2 border-b border-slate-100">Institution Profile</h2>
              
              <div className="space-y-6 max-w-2xl">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Institution Name</label>
                  <input type="text" defaultValue={INSTITUTION_NAME} className="w-full px-4 py-2 border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-900 outline-none" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Establishment Year</label>
                    <input type="text" defaultValue="1985" className="w-full px-4 py-2 border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-900 outline-none" />
                  </div>
                   <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Website</label>
                    <input type="text" defaultValue="www.alhikmah.edu" className="w-full px-4 py-2 border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-900 outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
                  <textarea rows={3} defaultValue="123 Knowledge Avenue, Academic District" className="w-full px-4 py-2 border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-900 outline-none"></textarea>
                </div>

                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-2">Timezone</label>
                   <select className="w-full px-4 py-2 border border-slate-200 rounded-md focus:ring-1 focus:ring-brand-900 outline-none bg-white">
                     <option>UTC-05:00 (Eastern Time)</option>
                     <option>UTC+00:00 (London)</option>
                     <option>UTC+03:00 (Riyadh)</option>
                   </select>
                </div>

                <div className="pt-6">
                  <Button variant="primary">
                    <Save size={18} className="mr-2" /> Save Changes
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
             <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 animate-fade-in">
                <h2 className="font-serif text-xl text-brand-900 mb-6 pb-2 border-b border-slate-100">Security Policies</h2>
                <div className="space-y-6">
                   <div className="flex items-center justify-between py-4 border-b border-slate-50">
                     <div>
                       <h4 className="font-medium text-brand-900">Two-Factor Authentication</h4>
                       <p className="text-sm text-slate-500">Require 2FA for all administrative accounts.</p>
                     </div>
                     <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full bg-brand-900 cursor-pointer">
                        <span className="absolute left-0 inline-block w-6 h-6 bg-white border-2 border-brand-900 rounded-full shadow transform translate-x-full"></span>
                     </div>
                   </div>
                   
                   <div className="flex items-center justify-between py-4 border-b border-slate-50">
                     <div>
                       <h4 className="font-medium text-brand-900">Password Expiry</h4>
                       <p className="text-sm text-slate-500">Force password reset every 90 days.</p>
                     </div>
                     <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full bg-slate-200 cursor-pointer">
                        <span className="absolute left-0 inline-block w-6 h-6 bg-white border-2 border-slate-200 rounded-full shadow transform translate-x-0"></span>
                     </div>
                   </div>

                   <div className="pt-4">
                      <h4 className="font-medium text-brand-900 mb-4">Session Management</h4>
                      <Button variant="outline" size="sm">Log out all active sessions</Button>
                   </div>
                </div>
             </div>
          )}

          {activeTab === 'notifications' && (
             <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 flex items-center justify-center h-64">
               <div className="text-center">
                 <Bell size={48} className="text-slate-300 mx-auto mb-4" />
                 <h3 className="text-slate-900 font-medium">Notification Settings</h3>
                 <p className="text-slate-500">Email and SMS templates configuration.</p>
               </div>
             </div>
          )}

           {activeTab === 'billing' && (
             <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 flex items-center justify-center h-64">
               <div className="text-center">
                 <CreditCard size={48} className="text-slate-300 mx-auto mb-4" />
                 <h3 className="text-slate-900 font-medium">Subscription & Billing</h3>
                 <p className="text-slate-500">Manage payment methods and invoices.</p>
               </div>
             </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};