import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Star } from 'lucide-react';
import { Button } from '../components/Button';
import { PublicLayout } from '../components/PublicLayout';

export const Home: React.FC = () => {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-brand-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Campus Architecture" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold mb-6 block animate-fade-in-up">
            Establishing Excellence since 1985
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-medium mb-8 leading-tight animate-fade-in-up delay-100">
            Illuminating Minds,<br/>
            Purifying <span className="italic text-brand-gold font-serif">Hearts</span>.
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed animate-fade-in-up delay-200">
            A premier institution dedicated to preserving Islamic heritage while empowering students with contemporary academic excellence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fade-in-up delay-300">
            <Link to="/admissions">
                <Button size="lg" variant="secondary">Apply for Admission</Button>
            </Link>
            <Link to="/about">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-brand-900">
                  Discover More
                </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center group p-8 border border-transparent hover:border-slate-100 hover:shadow-sm transition-all duration-500">
              <div className="w-16 h-16 mx-auto bg-brand-50 text-brand-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-900 group-hover:text-brand-gold transition-colors duration-300">
                <BookOpen size={28} />
              </div>
              <h3 className="font-serif text-2xl text-brand-900 mb-4">Academic Excellence</h3>
              <p className="text-slate-600 leading-relaxed font-light">
                Rigorous curriculum fusing classical Islamic sciences with modern educational standards.
              </p>
            </div>
            <div className="text-center group p-8 border border-transparent hover:border-slate-100 hover:shadow-sm transition-all duration-500">
              <div className="w-16 h-16 mx-auto bg-brand-50 text-brand-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-900 group-hover:text-brand-gold transition-colors duration-300">
                <Users size={28} />
              </div>
              <h3 className="font-serif text-2xl text-brand-900 mb-4">Community Leadership</h3>
              <p className="text-slate-600 leading-relaxed font-light">
                Fostering a generation of leaders who serve with compassion, wisdom, and integrity.
              </p>
            </div>
            <div className="text-center group p-8 border border-transparent hover:border-slate-100 hover:shadow-sm transition-all duration-500">
              <div className="w-16 h-16 mx-auto bg-brand-50 text-brand-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-900 group-hover:text-brand-gold transition-colors duration-300">
                <Star size={28} />
              </div>
              <h3 className="font-serif text-2xl text-brand-900 mb-4">Spiritual Growth</h3>
              <p className="text-slate-600 leading-relaxed font-light">
                An environment that nurtures the soul through regular practice, reflection, and mentorship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-brand-accent">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-3 py-1 bg-brand-gold/20 text-brand-900 text-xs font-bold tracking-wider uppercase mb-6">
                About The Institute
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-brand-900 mb-8 leading-tight">
                A sanctuary for knowledge and character development.
              </h2>
              <p className="text-slate-600 mb-6 text-lg font-light leading-relaxed">
                Founded on the principles of traditional scholarship and contemporary relevance, Al-Hikmah Institute provides a holistic educational experience. We believe that true education creates not just learned individuals, but virtuous citizens.
              </p>
              <p className="text-slate-600 mb-8 text-lg font-light leading-relaxed">
                Our campus features state-of-the-art facilities, a comprehensive library of over 50,000 volumes, and a faculty of globally recognized scholars.
              </p>
              <Link to="/about" className="inline-flex items-center text-brand-900 font-medium hover:text-brand-gold transition-colors">
                Read our full history <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 border border-brand-900/10 z-0 translate-x-4 translate-y-4"></div>
              <img 
                src="https://picsum.photos/800/600?grayscale" 
                alt="Students studying" 
                className="relative z-10 w-full shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            {[
              { label: 'Students Enrolled', value: '1,200+' },
              { label: 'Expert Faculty', value: '85' },
              { label: 'Years of Legacy', value: '40' },
              { label: 'Graduates', value: '5,000+' }
            ].map((stat, idx) => (
              <div key={idx} className="p-4">
                <div className="font-serif text-4xl md:text-5xl text-brand-gold mb-2">{stat.value}</div>
                <div className="text-sm tracking-wider uppercase text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-serif text-4xl md:text-5xl text-brand-900 mb-6">Begin Your Journey</h2>
          <p className="text-slate-600 text-lg mb-10 font-light">
            Admissions for the upcoming academic year are now open. Join a community dedicated to lifelong learning and spiritual excellence.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/admissions">
              <Button size="lg" variant="primary">Apply Now</Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline">Contact Admissions</Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};