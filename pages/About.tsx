import React from 'react';
import { Target, Eye, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-blue-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">About Future Minds</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Founded in 1995, we have been a beacon of educational excellence for nearly three decades.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-slate-50 p-8 rounded-lg text-center shadow-sm">
            <div className="inline-block p-3 bg-blue-100 text-blue-900 rounded-full mb-4">
              <Target size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed">
              To cultivate a diverse community of learners who are academically proficient, globally aware, and socially responsible.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-lg text-center shadow-sm">
            <div className="inline-block p-3 bg-yellow-100 text-yellow-600 rounded-full mb-4">
              <Eye size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed">
              To be the leading institution for innovation in secondary education, empowering students to shape a better future.
            </p>
          </div>
          <div className="bg-slate-50 p-8 rounded-lg text-center shadow-sm">
            <div className="inline-block p-3 bg-red-100 text-red-600 rounded-full mb-4">
              <Heart size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Our Values</h3>
            <p className="text-slate-600 leading-relaxed">
              Integrity, Excellence, Innovation, and Empathy drive every decision we make and every lesson we teach.
            </p>
          </div>
        </div>
      </div>

      {/* Principal's Message */}
      <div className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/3">
              <img 
                src="https://picsum.photos/400/500?grayscale" 
                alt="Principal" 
                className="rounded-lg shadow-xl w-full object-cover h-[500px]"
              />
            </div>
            <div className="w-full md:w-2/3">
              <h4 className="text-yellow-600 font-bold uppercase tracking-wide mb-2">Welcome from the Principal</h4>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">A Message from Dr. Eleanor Vance</h2>
              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Welcome to Future Minds Academy. It is my distinct privilege to lead this vibrant community of scholars, artists, and athletes. 
                  Our school is more than just a building; it is a catalyst for discovery.
                </p>
                <p>
                  We believe that education is not the filling of a pail, but the lighting of a fire. Our dedicated faculty work tirelessly 
                  to ignite that spark in every student, helping them uncover their unique talents and passions.
                </p>
                <p>
                  As we look to the future, we remain committed to providing a safe, inclusive, and challenging environment where every student 
                  feels valued and inspired to reach their full potential.
                </p>
              </div>
              <div className="mt-8">
                <img src="https://picsum.photos/200/80?blur=5" alt="Signature" className="opacity-60 h-16" />
                <p className="font-bold text-slate-900 mt-2">Dr. Eleanor Vance, PhD</p>
                <p className="text-slate-500">Principal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;