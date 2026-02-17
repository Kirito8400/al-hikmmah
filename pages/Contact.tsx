import React from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { Button } from '../components/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <PublicLayout>
       {/* Hero */}
       <section className="bg-brand-900 text-white py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-6xl mb-6">Get in Touch</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto font-light">
            We are here to answer any questions you may have about our programs, admissions, or campus life.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Info */}
            <div className="lg:w-1/3 space-y-12">
              <div>
                <h3 className="font-serif text-2xl text-brand-900 mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="text-brand-gold mt-1 mr-4" size={20} />
                    <div>
                      <h5 className="font-medium text-brand-900">Address</h5>
                      <p className="text-slate-600 font-light mt-1">
                        123 Knowledge Avenue,<br/>Academic District, 45000<br/>City, Country
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Phone className="text-brand-gold mt-1 mr-4" size={20} />
                    <div>
                      <h5 className="font-medium text-brand-900">Phone</h5>
                      <p className="text-slate-600 font-light mt-1">
                        Main Office: +1 (555) 123-4567<br/>
                        Admissions: +1 (555) 123-4568
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Mail className="text-brand-gold mt-1 mr-4" size={20} />
                    <div>
                      <h5 className="font-medium text-brand-900">Email</h5>
                      <p className="text-slate-600 font-light mt-1">
                        General: info@alhikmah.edu<br/>
                        Admissions: admissions@alhikmah.edu
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Clock className="text-brand-gold mt-1 mr-4" size={20} />
                    <div>
                      <h5 className="font-medium text-brand-900">Office Hours</h5>
                      <p className="text-slate-600 font-light mt-1">
                        Mon - Fri: 8:00 AM - 4:00 PM<br/>
                        Sat: 9:00 AM - 1:00 PM<br/>
                        Sun: Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-slate-100 w-full h-64 rounded-sm flex items-center justify-center border border-slate-200">
                <p className="text-slate-400 font-medium">Google Maps Integration</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3 bg-slate-50 p-8 md:p-12 border border-slate-100">
              <h3 className="font-serif text-2xl text-brand-900 mb-8">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-sm focus:ring-1 focus:ring-brand-900 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-sm focus:ring-1 focus:ring-brand-900 outline-none transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-sm focus:ring-1 focus:ring-brand-900 outline-none transition-all" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                  <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-sm focus:ring-1 focus:ring-brand-900 outline-none transition-all text-slate-600">
                    <option>General Inquiry</option>
                    <option>Admissions</option>
                    <option>Careers</option>
                    <option>Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                  <textarea rows={5} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-sm focus:ring-1 focus:ring-brand-900 outline-none transition-all"></textarea>
                </div>

                <div className="pt-4">
                  <Button size="lg" type="submit">Send Message</Button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </section>
    </PublicLayout>
  );
};