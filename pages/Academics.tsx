import React from 'react';
import { Atom, Calculator, Palette, Globe, Laptop, Book, Music, Dna } from 'lucide-react';

interface Department {
  id: number;
  name: string;
  description: string;
  icon: React.ReactNode;
  head: string;
  courses: string[];
}

const Academics: React.FC = () => {
  const departments: Department[] = [
    {
      id: 1,
      name: "Science & Technology",
      description: "Exploring the fundamental laws of nature through hands-on experimentation and rigorous inquiry.",
      icon: <Atom className="h-8 w-8 text-blue-500" />,
      head: "Dr. A. Einstein",
      courses: ["Physics", "Chemistry", "Biology", "Environmental Science"]
    },
    {
      id: 2,
      name: "Mathematics",
      description: "Developing critical thinking and problem-solving skills through the language of logic.",
      icon: <Calculator className="h-8 w-8 text-green-500" />,
      head: "Prof. K. Johnson",
      courses: ["Algebra II", "Geometry", "Calculus BC", "Statistics"]
    },
    {
      id: 3,
      name: "Arts & Humanities",
      description: "Fostering creativity and cultural appreciation through visual and performing arts.",
      icon: <Palette className="h-8 w-8 text-purple-500" />,
      head: "Ms. F. Kahlo",
      courses: ["Studio Art", "Art History", "Digital Design", "Ceramics"]
    },
    {
      id: 4,
      name: "Social Studies",
      description: "Understanding the past to navigate the present and shape the future.",
      icon: <Globe className="h-8 w-8 text-yellow-600" />,
      head: "Mr. H. Zinn",
      courses: ["World History", "Civics", "Psychology", "Economics"]
    },
    {
      id: 5,
      name: "Computer Science",
      description: "Empowering students to become creators of technology, not just consumers.",
      icon: <Laptop className="h-8 w-8 text-slate-700" />,
      head: "Dr. G. Hopper",
      courses: ["Intro to Java", "Web Development", "Data Structures", "AI Ethics"]
    },
    {
      id: 6,
      name: "Literature",
      description: "Analyzing great works to understand the human condition and refine communication.",
      icon: <Book className="h-8 w-8 text-red-500" />,
      head: "Ms. T. Morrison",
      courses: ["American Lit", "British Lit", "Creative Writing", "Journalism"]
    },
    {
      id: 7,
      name: "Music & Theater",
      description: "Building confidence and collaboration through ensemble performance and stagecraft.",
      icon: <Music className="h-8 w-8 text-pink-500" />,
      head: "Mr. L. Bernstein",
      courses: ["Concert Band", "Jazz Ensemble", "Theater Arts", "Music Theory"]
    },
    {
      id: 8,
      name: "Bio-Technology",
      description: "Advanced research opportunities in genetics and cellular biology.",
      icon: <Dna className="h-8 w-8 text-teal-500" />,
      head: "Dr. R. Franklin",
      courses: ["Genetics", "Microbiology", "Bioethics", "Lab Techniques"]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-blue-900 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Academic Excellence</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Our comprehensive curriculum is designed to challenge students and prepare them for university and beyond.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {departments.map((dept) => (
            <div key={dept.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full">
              <div className="p-6 flex-grow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-slate-50 rounded-full border border-slate-100">
                    {dept.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{dept.name}</h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  {dept.description}
                </p>
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Key Courses</h4>
                  <div className="flex flex-wrap gap-2">
                    {dept.courses.map((course, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded-md">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 mt-auto">
                <p className="text-xs text-slate-500 font-medium">Head of Dept: <span className="text-slate-900">{dept.head}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Academics;