import React from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { Button } from '../components/Button';
import { CheckCircle, Download, FileText, Calendar, CreditCard } from 'lucide-react';

export const Admissions: React.FC = () => {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-brand-accent py-24">
        <div className="container mx-auto px-6 text-center">
          <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-bold mb-4 block">
            Join Our Community
          </span>
          <h1 className="font-serif text-5xl md:text-6xl text-brand-900 mb-6">Admissions</h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            We welcome students from all backgrounds who are eager to learn and grow. 
            The admission process is designed to ensure a good fit between the student's goals and our institute's offerings.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-3xl text-brand-900 mb-16 text-center">Application Process</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-100 z-0"></div>

            {[
              { title: "Online Application", icon: FileText, desc: "Fill out the comprehensive online form with personal and academic details." },
              { title: "Entrance Assessment", icon: FileText, desc: "Complete a written assessment to gauge current knowledge level." },
              { title: "Interview", icon: Users, desc: "A meeting with faculty to discuss goals and character." },
              { title: "Enrollment", icon: CheckCircle, desc: "Upon acceptance, finalize paperwork and pay fees to secure your seat." }
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 text-center bg-white">
                <div className="w-24 h-24 mx-auto bg-brand-50 border border-brand-100 rounded-full flex items-center justify-center mb-6 text-brand-900">
                  <span className="font-serif text-2xl font-bold">{idx + 1}</span>
                </div>
                <h3 className="font-serif text-xl text-brand-900 mb-3">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Fees */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Requirements */}
            <div>
              <h2 className="font-serif text-3xl text-brand-900 mb-8">Requirements</h2>
              <ul className="space-y-4">
                {[
                  "Completed application form",
                  "Copy of birth certificate or ID",
                  "Previous academic records/transcripts",
                  "Two passport size photographs",
                  "Letter of recommendation (for advanced courses)",
                  "Parent/Guardian interview (for minors)"
                ].map((req, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle size={20} className="text-brand-gold mt-1 mr-3 flex-shrink-0" />
                    <span className="text-slate-700 font-light">{req}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 p-6 bg-brand-900 text-white rounded-sm">
                <h4 className="font-serif text-xl mb-2 text-brand-gold">Important Dates</h4>
                <div className="space-y-2 text-sm text-slate-300">
                  <p className="flex justify-between"><span>Applications Open:</span> <span>March 1st, 2024</span></p>
                  <p className="flex justify-between"><span>Submission Deadline:</span> <span>May 15th, 2024</span></p>
                  <p className="flex justify-between"><span>Term Starts:</span> <span>August 20th, 2024</span></p>
                </div>
              </div>
            </div>

            {/* Fee Structure Table */}
            <div>
              <h2 className="font-serif text-3xl text-brand-900 mb-8">Fee Structure</h2>
              <div className="bg-white border border-slate-200 rounded-sm overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-brand-900 text-white">
                    <tr>
                      <th className="p-4 font-medium">Program</th>
                      <th className="p-4 font-medium">Registration</th>
                      <th className="p-4 font-medium">Monthly Fee</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { name: "Hifz Program", reg: "$200", monthly: "$150" },
                      { name: "Alim Course", reg: "$250", monthly: "$180" },
                      { name: "Weekend School", reg: "$100", monthly: "$60" },
                      { name: "Part-time Arabic", reg: "$150", monthly: "$100" },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="p-4 text-brand-900 font-medium">{row.name}</td>
                        <td className="p-4 text-slate-600">{row.reg}</td>
                        <td className="p-4 text-slate-600">{row.monthly}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="p-4 bg-slate-50 text-xs text-slate-500 border-t border-slate-200">
                  * Fees are subject to change. Scholarships available for deserving students.
                </div>
              </div>
              <div className="mt-8">
                 <Button fullWidth size="lg">Download Application Form</Button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

// Helper Icon for layout
function Users({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}