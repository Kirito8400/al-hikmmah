import React from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_FINANCE } from '../../constants';
import { Button } from '../../components/Button';
import { Download, FileText, ArrowUpRight, ArrowDownLeft, DollarSign, Filter, Search } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as ReTooltip } from 'recharts';

const pieData = [
  { name: 'Tuition', value: 75, color: '#0F172A' },
  { name: 'Donations', value: 15, color: '#D4AF37' },
  { name: 'Books/Materials', value: 10, color: '#94a3b8' },
];

export const Finance: React.FC = () => {
  return (
    <DashboardLayout role={UserRole.ADMIN}>
       <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl text-brand-900 mb-2">Financial Overview</h1>
          <p className="text-slate-500">Track revenue, expenses, and invoices.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download size={18} className="mr-2" /> Export Report
          </Button>
          <Button variant="primary">
            <DollarSign size={18} className="mr-2" /> Create Invoice
          </Button>
        </div>
      </div>

      {/* Financial Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-brand-900 text-white p-6 rounded-lg shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <DollarSign size={64} />
          </div>
          <p className="text-brand-gold text-sm font-medium uppercase tracking-wider mb-2">Total Revenue (YTD)</p>
          <h2 className="text-4xl font-serif mb-4">$425,000.00</h2>
          <div className="flex items-center text-sm text-green-400">
             <ArrowUpRight size={16} className="mr-1" />
             <span>12% increase from last year</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">Pending Fees</p>
          <h2 className="text-3xl font-serif text-brand-900 mb-4">$18,450.00</h2>
          <div className="w-full bg-slate-100 rounded-full h-2 mb-2">
            <div className="bg-red-500 h-2 rounded-full" style={{ width: '15%' }}></div>
          </div>
          <p className="text-xs text-slate-400">45 students have outstanding balances</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col justify-between">
           <div>
             <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-2">Income Sources</p>
             <div className="flex items-center justify-between mb-1">
               <span className="text-sm text-brand-900">Tuition</span>
               <span className="text-sm font-bold">75%</span>
             </div>
             <div className="flex items-center justify-between mb-1">
               <span className="text-sm text-brand-900">Donations</span>
               <span className="text-sm font-bold">15%</span>
             </div>
             <div className="flex items-center justify-between">
               <span className="text-sm text-brand-900">Materials</span>
               <span className="text-sm font-bold">10%</span>
             </div>
           </div>
           <div className="mt-4 flex items-center text-sm text-brand-gold cursor-pointer hover:underline">
             View detailed breakdown
           </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h3 className="font-serif text-xl text-brand-900">Recent Transactions</h3>
          <div className="flex items-center space-x-3 w-full sm:w-auto">
             <div className="relative flex-1 sm:flex-none">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="Search invoices..." className="pl-9 pr-4 py-2 border border-slate-200 rounded-md text-sm w-full focus:outline-none focus:border-brand-900" />
             </div>
             <Button variant="ghost" size="sm" className="text-slate-600 border border-slate-200">
               <Filter size={16} className="mr-2" /> Filter
             </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_FINANCE.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4 font-mono text-slate-500">{item.id}</td>
                  <td className="px-6 py-4 font-medium text-brand-900">{item.student}</td>
                  <td className="px-6 py-4 text-slate-600">{item.type}</td>
                  <td className="px-6 py-4 text-slate-500">{item.date}</td>
                  <td className="px-6 py-4 font-medium text-brand-900">${item.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.status === 'Paid' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-brand-gold hover:text-brand-900 text-xs font-medium">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
         <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-center">
            <Button variant="ghost" size="sm">View All Transactions</Button>
         </div>
      </div>
    </DashboardLayout>
  );
};