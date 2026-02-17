import React from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { Button } from '../components/Button';
import { Clock, BookOpen, Users, Calendar } from 'lucide-react';

export const Courses: React.FC = () => {
  const courses = [
    {
      category: "Full-Time Program",
      title: "Hifz-ul-Quran",
      duration: "3-4 Years",
      schedule: "Mon - Sat, 8:00 AM - 4:00 PM",
      description: "A comprehensive memorization program with Tajweed, focusing on retention and proper recitation.",
      students: 120,
    },
    {
      category: "Higher Education",
      title: "Alimiyyah Degree",
      duration: "6 Years",
      schedule: "Mon - Fri, 9:00 AM - 3:00 PM",
      description: "An in-depth study of Arabic, Fiqh, Hadith, and Tafseer, preparing students for scholarly leadership.",
      students: 85,
    },
    {
      category: "Evening School",
      title: "Islamic Essentials",
      duration: "1 Year",
      schedule: "Tue & Thu, 6:00 PM - 8:00 PM",
      description: "Designed for working professionals and students to learn the fundamentals of faith and practice.",
      students: 200,
    },
    {
      category: "Language",
      title: "Classical Arabic",
      duration: "2 Years",
      schedule: "Weekends, 10:00 AM - 1:00 PM",
      description: "Master the language of the Quran with a focus on grammar, morphology, and literature.",
      students: 60,
    },
    {
      category: "Weekend School",
      title: "Youth Tarbiyah",
      duration: "Ongoing",
      schedule: "Sundays, 10:00 AM - 2:00 PM",
      description: "A nurturing environment for children ages 6-12 to learn morals, history, and basic theology.",
      students: 350,
    },
    {
      category: "Specialization",
      title: "Advanced Fiqh",
      duration: "2 Years",
      schedule: "Mon & Wed, 7:00 PM - 9:00 PM",
      description: "Post-graduate specialization in Islamic Jurisprudence and contemporary legal issues.",
      students: 25,
    },
  ];

  return (
    <PublicLayout>
      {/* Header */}
      <section className="bg-slate-50 py-20 border-b border-slate-200">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl text-brand-900 mb-6">Academic Programs</h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-light">
            Discover our range of programs designed to cater to different levels of commitment and learning goals.
          </p>
        </div>
      </section>

      {/* Course List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, idx) => (
              <div key={idx} className="border border-slate-200 bg-white hover:shadow-lg hover:border-brand-gold/30 transition-all duration-300 group flex flex-col">
                <div className="p-8 flex-grow">
                  <div className="inline-block px-3 py-1 bg-brand-50 text-brand-900 text-xs font-bold tracking-wider uppercase mb-6 rounded-sm">
                    {course.category}
                  </div>
                  <h3 className="font-serif text-2xl text-brand-900 mb-4 group-hover:text-brand-gold transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-slate-600 mb-6 font-light leading-relaxed text-sm">
                    {course.description}
                  </p>
                  
                  <div className="space-y-3 border-t border-slate-100 pt-6">
                    <div className="flex items-center text-slate-500 text-sm">
                      <Clock size={16} className="mr-3 text-brand-gold" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center text-slate-500 text-sm">
                      <Calendar size={16} className="mr-3 text-brand-gold" />
                      <span>{course.schedule}</span>
                    </div>
                    <div className="flex items-center text-slate-500 text-sm">
                      <Users size={16} className="mr-3 text-brand-gold" />
                      <span>{course.students} Enrolled</span>
                    </div>
                  </div>
                </div>
                <div className="p-8 pt-0 mt-auto">
                   <Button variant="outline" fullWidth size="sm">View Details</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-24 bg-brand-900 text-white text-center">
        <div className="container mx-auto px-6">
          <BookOpen className="w-12 h-12 text-brand-gold mx-auto mb-6" />
          <h2 className="font-serif text-4xl mb-6">Not sure which program fits you?</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto font-light">
            Our academic counselors are available to guide you through the curriculum and help you make the best choice for your spiritual journey.
          </p>
          <Button variant="secondary" size="lg">Talk to a Counselor</Button>
        </div>
      </section>
    </PublicLayout>
  );
};