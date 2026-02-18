import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Users, Star } from "lucide-react";
import { Button } from "../components/Button";
import { PublicLayout } from "../components/PublicLayout";
import { Clock, Calendar } from "lucide-react";

export const Home: React.FC = () => {
  const courses = [
    {
      category: "Full-Time Program",
      title: "Hifz-ul-Quran",
      duration: "3-4 Years",
      schedule: "Mon - Sat, 8:00 AM - 4:00 PM",
      description:
        "A comprehensive memorization program with Tajweed, focusing on retention and proper recitation.",
      students: 120,
    },
    {
      category: "Higher Education",
      title: "Alimiyyah Degree",
      duration: "6 Years",
      schedule: "Mon - Fri, 9:00 AM - 3:00 PM",
      description:
        "An in-depth study of Arabic, Fiqh, Hadith, and Tafseer, preparing students for scholarly leadership.",
      students: 85,
    },
    {
      category: "Evening School",
      title: "Islamic Essentials",
      duration: "1 Year",
      schedule: "Tue & Thu, 6:00 PM - 8:00 PM",
      description:
        "Designed for working professionals and students to learn the fundamentals of faith and practice.",
      students: 200,
    },
    {
      category: "Language",
      title: "Classical Arabic",
      duration: "2 Years",
      schedule: "Weekends, 10:00 AM - 1:00 PM",
      description:
        "Master the language of the Quran with a focus on grammar, morphology, and literature.",
      students: 60,
    },
    {
      category: "Weekend School",
      title: "Youth Tarbiyah",
      duration: "Ongoing",
      schedule: "Sundays, 10:00 AM - 2:00 PM",
      description:
        "A nurturing environment for children ages 6-12 to learn morals, history, and basic theology.",
      students: 350,
    },
    {
      category: "Specialization",
      title: "Advanced Fiqh",
      duration: "2 Years",
      schedule: "Mon & Wed, 7:00 PM - 9:00 PM",
      description:
        "Post-graduate specialization in Islamic Jurisprudence and contemporary legal issues.",
      students: 25,
    },
  ];
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-brand-900">
        <div className="absolute inset-0 z-0">
          <img
            src="https://i.pinimg.com/736x/2c/86/55/2c86556bc5dc21a7fc5aaa6764ad9477.jpg"
            alt="Campus Architecture"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <span className="text-brand-gold uppercase tracking-[0.2em] text-sm font-semibold mb-6 block animate-fade-in-up">
            Establishing Excellence since 1985
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-medium mb-8 leading-tight animate-fade-in-up delay-100">
            Illuminating Minds,
            <br />
            Purifying{" "}
            <span className="italic text-brand-gold font-serif">Hearts</span>.
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed animate-fade-in-up delay-200">
            A premier institution dedicated to preserving Islamic heritage while
            empowering students with contemporary academic excellence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fade-in-up delay-300">
            <Link to="/admissions">
              <Button size="lg" variant="secondary">
                Apply for Admission
              </Button>
            </Link>
            <Link to="/about">
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-brand-900"
              >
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
              <h3 className="font-serif text-2xl text-brand-900 mb-4">
                Academic Excellence
              </h3>
              <p className="text-slate-600 leading-relaxed font-light">
                Rigorous curriculum fusing classical Islamic sciences with
                modern educational standards.
              </p>
            </div>
            <div className="text-center group p-8 border border-transparent hover:border-slate-100 hover:shadow-sm transition-all duration-500">
              <div className="w-16 h-16 mx-auto bg-brand-50 text-brand-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-900 group-hover:text-brand-gold transition-colors duration-300">
                <Users size={28} />
              </div>
              <h3 className="font-serif text-2xl text-brand-900 mb-4">
                Community Leadership
              </h3>
              <p className="text-slate-600 leading-relaxed font-light">
                Fostering a generation of leaders who serve with compassion,
                wisdom, and integrity.
              </p>
            </div>
            <div className="text-center group p-8 border border-transparent hover:border-slate-100 hover:shadow-sm transition-all duration-500">
              <div className="w-16 h-16 mx-auto bg-brand-50 text-brand-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-900 group-hover:text-brand-gold transition-colors duration-300">
                <Star size={28} />
              </div>
              <h3 className="font-serif text-2xl text-brand-900 mb-4">
                Spiritual Growth
              </h3>
              <p className="text-slate-600 leading-relaxed font-light">
                An environment that nurtures the soul through regular practice,
                reflection, and mentorship.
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
                Founded on the principles of traditional scholarship and
                contemporary relevance, Al-Hikmah Institute provides a holistic
                educational experience. We believe that true education creates
                not just learned individuals, but virtuous citizens.
              </p>
              <p className="text-slate-600 mb-8 text-lg font-light leading-relaxed">
                Our campus features state-of-the-art facilities, a comprehensive
                library of over 50,000 volumes, and a faculty of globally
                recognized scholars.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center text-brand-900 font-medium hover:text-brand-gold transition-colors"
              >
                Read our full history <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 border border-brand-900/10 z-0 translate-x-4 translate-y-4"></div>
              <img
                src="https://i.pinimg.com/1200x/47/15/3a/47153a5138dfccbaab982840610ee0f9.jpg"
                alt="Students studying"
                className="relative z-10 w-full shadow-sm"
              />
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
                src="https://i.pinimg.com/1200x/f7/7c/7f/f77c7f929b5297c71ca41fe7540107d4.jpg"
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
              <span className="text-brand-gold uppercase tracking-widest text-sm font-bold mb-4 block">
                Our History
              </span>
              <h2 className="font-serif text-4xl text-brand-900 mb-8">
                Four Decades of Excellence
              </h2>
              <div className="space-y-8">
                <div className="flex group">
                  <div className="flex-shrink-0 w-16 text-brand-900 font-bold opacity-30 group-hover:opacity-100 transition-opacity">
                    1985
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-brand-900 mb-2">
                      The Foundation
                    </h4>
                    <p className="text-slate-600 font-light">
                      Established by Sheikh Ahmad Al-Faruqi with an inaugural
                      class of 15 students focused on Hifz.
                    </p>
                  </div>
                </div>
                <div className="flex group">
                  <div className="flex-shrink-0 w-16 text-brand-900 font-bold opacity-30 group-hover:opacity-100 transition-opacity">
                    1998
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-brand-900 mb-2">
                      Campus Expansion
                    </h4>
                    <p className="text-slate-600 font-light">
                      Moved to the current 5-acre campus, introducing the formal
                      Alimiyyah program and academic schooling.
                    </p>
                  </div>
                </div>
                <div className="flex group">
                  <div className="flex-shrink-0 w-16 text-brand-900 font-bold opacity-30 group-hover:opacity-100 transition-opacity">
                    2010
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-brand-900 mb-2">
                      Global Accreditation
                    </h4>
                    <p className="text-slate-600 font-light">
                      Received accreditation for our theology programs, allowing
                      graduates to pursue higher education globally.
                    </p>
                  </div>
                </div>
                <div className="flex group">
                  <div className="flex-shrink-0 w-16 text-brand-900 font-bold opacity-30 group-hover:opacity-100 transition-opacity">
                    2023
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-brand-900 mb-2">
                      Digital Transformation
                    </h4>
                    <p className="text-slate-600 font-light">
                      Launched state-of-the-art digital learning facilities and
                      hybrid learning options.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            {[
              { label: "Students Enrolled", value: "1,200+" },
              { label: "Expert Faculty", value: "85" },
              { label: "Years of Legacy", value: "40" },
              { label: "Graduates", value: "5,000+" },
            ].map((stat, idx) => (
              <div key={idx} className="p-4">
                <div className="font-serif text-4xl md:text-5xl text-brand-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-sm tracking-wider uppercase text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, idx) => (
              <div
                key={idx}
                className="border border-slate-200 bg-white hover:shadow-lg hover:border-brand-gold/30 transition-all duration-300 group flex flex-col"
              >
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
                  <Button variant="outline" fullWidth size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-serif text-4xl md:text-5xl text-brand-900 mb-6">
            Begin Your Journey
          </h2>
          <p className="text-slate-600 text-lg mb-10 font-light">
            Admissions for the upcoming academic year are now open. Join a
            community dedicated to lifelong learning and spiritual excellence.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/admissions">
              <Button size="lg" variant="primary">
                Apply Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline">
                Contact Admissions
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
