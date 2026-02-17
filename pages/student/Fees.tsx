import React from 'react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { UserRole } from '../../types';
import { MOCK_FINANCE } from '../../constants';
import { Button } from '../../components/Button';
import { CreditCard, History, AlertCircle } from 'lucide-react';

export const StudentFees: React.FC = () => {
  // Filter mock data to simulate a single student's view
  const myInvoices = MOCK_FINANCE.slice(0, 3);

  return (
    <DashboardLayout role={UserRole.STUDENT}>
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-brand-900 mb-2">Tuition & Payments</h1>
        <p className="text-slate-500">Manage your fee payments and view history.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8 flex flex-col justify-center items-center text-center">
           <div className="w-16 h-16 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4">
             <AlertCircle size={32} />
           </div>
           <h3 className="text-lg font-medium text-slate-900 mb-1">Outstanding Balance</h3>
           <div className="text-4xl font-serif text-brand-900 mb-6">$1,500.00</div>
           <Button variant="primary" size="lg">Pay Now</Button>
           <p className="text-xs text-slate-400 mt-4">Due Date: March 30th, 2024</p>
        </div>

        <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-8">
           <h3 className="font-serif text-xl text-brand-900 mb-6">Payment Methods</h3>
           <div className="space-y-4">
             <div className="flex items-center justify-between p-4 border border-slate-200 rounded-md">
                <div className="flex items-center">
                  <CreditCard className="text-slate-400 mr-4" size={24} />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Visa ending in 4242</p>
                    <p className="text-xs text-slate-500">Expires 12/25</p>
                  </div>
                </div>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-600">Default</span>
             </div>
             <Button variant="outline" fullWidth size="sm">Add New Payment Method</Button>
           </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center">
          <History size={18} className="text-slate-400 mr-2" />
          <h3 className="font-serif text-lg text-brand-900">Payment History</h3>
        </div>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-slate-500 font-medium border-b border-slate-100">
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Invoice ID</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {myInvoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-medium text-brand-900">{inv.type}</td>
                <td className="px-6 py-4 font-mono text-slate-500">{inv.id}</td>
                <td className="px-6 py-4 text-slate-600">{inv.date}</td>
                <td className="px-6 py-4 font-medium">${inv.amount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    inv.status === 'Paid' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                  }`}>
                    {inv.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-brand-gold hover:text-brand-900 text-xs font-medium">Download Receipt</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};