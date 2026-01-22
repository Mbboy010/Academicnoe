import React from 'react';
import { CheckCircle, Calendar, FileText, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const Admissions: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="relative h-80 bg-blue-900 flex items-center justify-center">
        <img 
          src="https://picsum.photos/1920/600?grayscale&blur=2" 
          alt="Students studying" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl font-bold text-white mb-2">Join Future Minds</h1>
          <p className="text-xl text-blue-100">Begin your journey towards academic excellence today.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Intro */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Application Process</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            We are looking for curious, driven, and compassionate students who are eager to contribute to our community. 
            Our admissions process is designed to get to know the whole student, not just their grades.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
          
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-yellow-500 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <FileText size={20} />
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-bold text-slate-900">Step 1: Online Application</div>
                <time className="font-caveat font-medium text-yellow-600">Sep - Dec</time>
              </div>
              <div className="text-slate-500">
                Complete the online application form and submit the non-refundable application fee ($50).
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-blue-600 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <UserCheck size={20} />
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-bold text-slate-900">Step 2: Recommendations</div>
                <time className="font-caveat font-medium text-blue-600">By Jan 15</time>
              </div>
              <div className="text-slate-500">
                Submit academic transcripts and two teacher recommendation letters via the secure portal.
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-blue-900 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <Calendar size={20} />
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-bold text-slate-900">Step 3: Interview</div>
                <time className="font-caveat font-medium text-blue-900">Feb - Mar</time>
              </div>
              <div className="text-slate-500">
                Selected candidates will be invited for a personal interview with a faculty member.
              </div>
            </div>
          </div>
           <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-green-600 text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <CheckCircle size={20} />
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between space-x-2 mb-1">
                <div className="font-bold text-slate-900">Step 4: Decision</div>
                <time className="font-caveat font-medium text-green-600">April 1</time>
              </div>
              <div className="text-slate-500">
                Admissions decisions are released. Accepted students must enroll by May 1st.
              </div>
            </div>
          </div>

        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <div className="bg-slate-50 rounded-2xl p-10 border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to Apply?</h3>
            <p className="text-slate-600 mb-8 max-w-lg mx-auto">
              Our online application portal is open for the upcoming academic year. Create an account to start your application today.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="px-6 py-3 bg-blue-900 text-white font-semibold rounded hover:bg-blue-800 transition-colors">
                Contact Admissions
              </Link>
              <button className="px-6 py-3 bg-yellow-500 text-blue-900 font-bold rounded hover:bg-yellow-400 transition-colors shadow-lg">
                Start Application
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;