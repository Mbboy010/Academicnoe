import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Trophy, ArrowRight, Star } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-blue-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="School Campus" 
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Igniting Curiosity,<br /> 
            <span className="text-yellow-500">Inspiring Futures</span>
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
            Join a community dedicated to academic excellence, creative innovation, and holistic student development.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/admissions" 
              className="px-8 py-3 bg-yellow-500 text-blue-900 font-bold rounded-lg hover:bg-yellow-400 transition-colors flex items-center justify-center"
            >
              Apply Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              to="/about" 
              className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Stats/Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center p-6 rounded-xl bg-slate-50 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-4 bg-blue-100 rounded-full mb-6 text-blue-900">
                <BookOpen size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">World-Class Curriculum</h3>
              <p className="text-slate-600">Rigorous academic programs designed to challenge and empower students across all disciplines.</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-slate-50 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-4 bg-blue-100 rounded-full mb-6 text-blue-900">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Expert Faculty</h3>
              <p className="text-slate-600">Dedicated educators with advanced degrees and a passion for mentoring young minds.</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-slate-50 hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center p-4 bg-blue-100 rounded-full mb-6 text-blue-900">
                <Trophy size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Holistic Development</h3>
              <p className="text-slate-600">Focus on character building, leadership skills, and extracurricular excellence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Preview */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Discover Your Passion</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              From robotics to renaissance art, our diverse curriculum offers something for every aspiring scholar.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {[
               { title: "Advanced Robotics", img: "https://picsum.photos/400/300?random=1" },
               { title: "Creative Writing", img: "https://picsum.photos/400/300?random=2" },
               { title: "Calculus III", img: "https://picsum.photos/400/300?random=3" },
               { title: "Digital Media Arts", img: "https://picsum.photos/400/300?random=4" },
             ].map((course, idx) => (
               <div key={idx} className="group relative rounded-lg overflow-hidden shadow-md">
                 <img src={course.img} alt={course.title} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                   <h3 className="text-white font-bold text-lg">{course.title}</h3>
                 </div>
               </div>
             ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/academics" className="text-blue-900 font-semibold hover:text-yellow-600 inline-flex items-center">
              View Full Curriculum <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-16">What Our Community Says</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 p-8 rounded-xl shadow-sm border border-slate-100 relative">
              <div className="flex text-yellow-400 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 italic mb-6">"Future Minds Academy has transformed my daughter's approach to learning. She isn't just memorizing facts; she's asking deep questions and solving real problems."</p>
              <div className="flex items-center">
                 <img src="https://picsum.photos/50/50?random=10" alt="Parent" className="w-12 h-12 rounded-full mr-4" />
                 <div>
                   <p className="font-bold text-slate-900">Sarah Jenkins</p>
                   <p className="text-sm text-slate-500">Parent of 10th Grader</p>
                 </div>
              </div>
            </div>
            <div className="bg-slate-50 p-8 rounded-xl shadow-sm border border-slate-100 relative">
              <div className="flex text-yellow-400 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 italic mb-6">"The robotics program here is second to none. The labs are equipped with state-of-the-art technology that you usually only see at universities."</p>
              <div className="flex items-center">
                 <img src="https://picsum.photos/50/50?random=11" alt="Alumni" className="w-12 h-12 rounded-full mr-4" />
                 <div>
                   <p className="font-bold text-slate-900">Michael Chen</p>
                   <p className="text-sm text-slate-500">Alumni, Class of '21</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;