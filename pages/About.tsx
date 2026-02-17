import React from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { Target, Eye, Award, Users } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-brand-900 text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://picsum.photos/1920/600?grayscale" 
            alt="Institution Building" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="font-serif text-5xl md:text-6xl mb-6">Our Legacy & Vision</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            For over four decades, Al-Hikmah Institute has been a beacon of Islamic scholarship, 
            blending tradition with modernity to nurture the leaders of tomorrow.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="bg-brand-accent p-12 border border-slate-100 relative group">
              <div className="absolute top-0 left-0 w-2 h-full bg-brand-gold group-hover:w-full transition-all duration-500 opacity-10"></div>
              <Target className="w-12 h-12 text-brand-900 mb-6" />
              <h2 className="font-serif text-3xl text-brand-900 mb-4">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                To provide a comprehensive educational environment that instills deep religious understanding,
                moral integrity, and academic excellence. We aim to produce graduates who contribute 
                positively to society while upholding the values of their faith.
              </p>
            </div>
            <div className="bg-brand-900 p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold opacity-10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <Eye className="w-12 h-12 text-brand-gold mb-6" />
              <h2 className="font-serif text-3xl text-white mb-4">Our Vision</h2>
              <p className="text-slate-300 leading-relaxed">
                To be a globally recognized center of excellence in Islamic education, where the 
                timeless wisdom of the past meets the challenges of the future, creating a 
                generation of enlightened and compassionate leaders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 bg-brand-accent">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
               <img 
                src="https://picsum.photos/800/800?grayscale" 
                alt="Old Library" 
                className="w-full shadow-lg"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-8 shadow-xl max-w-xs hidden md:block">
                <p className="font-serif text-brand-900 text-xl italic">
                  "Established in 1985 with a single classroom and a vision."
                </p>
              </div>
            </div>
            <div>
              <span className="text-brand-gold uppercase tracking-widest text-sm font-bold mb-4 block">Our History</span>
              <h2 className="font-serif text-4xl text-brand-900 mb-8">Four Decades of Excellence</h2>
              <div className="space-y-8">
                <div className="flex group">
                  <div className="flex-shrink-0 w-16 text-brand-900 font-bold opacity-30 group-hover:opacity-100 transition-opacity">1985</div>
                  <div>
                    <h4 className="font-serif text-xl text-brand-900 mb-2">The Foundation</h4>
                    <p className="text-slate-600 font-light">Established by Sheikh Ahmad Al-Faruqi with an inaugural class of 15 students focused on Hifz.</p>
                  </div>
                </div>
                <div className="flex group">
                  <div className="flex-shrink-0 w-16 text-brand-900 font-bold opacity-30 group-hover:opacity-100 transition-opacity">1998</div>
                  <div>
                    <h4 className="font-serif text-xl text-brand-900 mb-2">Campus Expansion</h4>
                    <p className="text-slate-600 font-light">Moved to the current 5-acre campus, introducing the formal Alimiyyah program and academic schooling.</p>
                  </div>
                </div>
                <div className="flex group">
                  <div className="flex-shrink-0 w-16 text-brand-900 font-bold opacity-30 group-hover:opacity-100 transition-opacity">2010</div>
                  <div>
                    <h4 className="font-serif text-xl text-brand-900 mb-2">Global Accreditation</h4>
                    <p className="text-slate-600 font-light">Received accreditation for our theology programs, allowing graduates to pursue higher education globally.</p>
                  </div>
                </div>
                <div className="flex group">
                  <div className="flex-shrink-0 w-16 text-brand-900 font-bold opacity-30 group-hover:opacity-100 transition-opacity">2023</div>
                  <div>
                    <h4 className="font-serif text-xl text-brand-900 mb-2">Digital Transformation</h4>
                    <p className="text-slate-600 font-light">Launched state-of-the-art digital learning facilities and hybrid learning options.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl text-brand-900 mb-4">Leadership</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Guided by distinguished scholars and educational experts.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Dr. Ibrahim Al-Sayed", role: "Principal", img: "https://i.pravatar.cc/300?img=11" },
              { name: "Ustadha Maryam Khan", role: "Head of Academics", img: "https://i.pravatar.cc/300?img=5" },
              { name: "Sheikh Abdullah Omar", role: "Director of Student Affairs", img: "https://i.pravatar.cc/300?img=3" }
            ].map((leader, i) => (
              <div key={i} className="text-center group">
                <div className="w-48 h-48 mx-auto mb-6 overflow-hidden rounded-full border-4 border-slate-50 shadow-sm group-hover:border-brand-gold transition-colors duration-300">
                  <img src={leader.img} alt={leader.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <h3 className="font-serif text-2xl text-brand-900">{leader.name}</h3>
                <p className="text-brand-gold uppercase tracking-widest text-xs font-semibold mt-2">{leader.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};