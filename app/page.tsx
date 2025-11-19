"use client";
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Github, Linkedin,  Mail, ExternalLink, Download, Briefcase, GraduationCap, Code, User, FileText, Phone, Menu, X, Award, Trophy, Sun, Moon, ArrowLeft, ArrowRight, BookOpen, Sparkles, ChevronRight, Star, Zap, Heart, Brain, Rocket, Target, Database, Home, LayoutGrid } from 'lucide-react';
import { useTheme } from './context/ThemeContext';

const Portfolio = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'about', label: 'Home', icon: Home },
    { id: 'experience', label: 'Experience', icon: User },
    { id: 'projects', label: 'Projects', icon: LayoutGrid },
    { id: 'education', label: 'Education', icon: GraduationCap }
  ];

  const skills = {
    programming: ['C++', 'Python', 'SQL'],
    frontend: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'JavaScript', 'TypeScript', 'Redux'],
    backend: ['Python', 'FastAPI', 'Node.js', 'Go', 'Express.js', 'REST APIs'],
    ai_ml: ['scikit-learn', 'Random Forest', 'Machine Learning'],
    databases: ['MySQL', 'MongoDB', 'PostgreSQL'],
    tools: ['Git', 'GitHub', 'Postman', 'DBeaver']
  };

  const experience = [
    {
      title: 'Software Development Engineer Intern',
      company: 'LiaPlus AI, Delhi',
      period: "Jun '25 - Present",
      description: 'Developing backend services using Python, FastAPI, Go, and gRPC for a dynamic workflow engine. Building REST APIs and implementing validation logic for workflow nodes to ensure correctness and scalability.',
      achievements: [
        'Developed backend services using Python, FastAPI, Go, and gRPC for a dynamic workflow engine',
        'Built REST APIs and implemented validation logic for workflow nodes',
        'Collaborated on a Pipecat-based conversational voice and chat assistant, integrating real-time communication features'
      ]
    },
    {
      title: 'Internship',
      company: 'Indian Institute of Remote Sensing (IIRS), ISRO Dehradun',
      period: "Feb '25 - May '25",
      description: 'Developed a QGIS plugin for automated classification of satellite imagery using machine learning techniques, primarily Random Forest.',
      achievements: [
        'Developed a QGIS plugin for automated classification of satellite imagery using machine learning techniques, primarily Random Forest',
        'Utilized GDAL, QGIS, and Python to process multi-band satellite imagery for classification and change detection workflows',
        'Designed a user-friendly graphical user interface within QGIS to facilitate model selection and automate classification output'
      ],
      certificate: 'https://drive.google.com/file/d/1SGNm2_jqXWwL6sKX8F0oxIHeG4c63k4y/view'
    },
    {
      title: 'Teaching Assistant',
      company: 'Vigyanpath',
      period: "June’21 - July’21",
      description: 'Assisted faculty in preparing study materials, question banks, and practice tests for mathematics courses. Helped analyze students performance to track progress and identify learning gaps.Supported online and offline class coordination, ensuring smooth session delivery and student engagement.',
      achievements: [
        'Designed concise math micro-notes that improved mock test performance by 18%',
        'Automated weekly progress dashboards for 60+ students using Google Sheets & AppScript',
        'Hosted doubt-solving circles that boosted class engagement scores by 25%'
      ],
      certificate: 'https://drive.google.com/file/d/1n71w8SE8d8GMB1g7qeQTQirfg64Qc5XS/view'
    }
  ];

  const education = [
    {
      degree: 'B. Tech - Mathematics and Computing',
      institution: 'Madhav Institute of Technology and Science',
      period: '2021 - 2025',
      description: 'Mathematics and Computing with 8.61/10 CGPA.',
      location: 'Gwalior',
      graduationDate: 'June 2025'
    },
    {
      degree: 'CBSE 12th PCM',
      institution: 'Carmel Convent Senior Secondary School',
      period: '2020 - 2021',
      description: 'CBSE 12th PCM - 83.2%',
      location: 'Gwalior'
    },
    {
      degree: 'CBSE 10th',
      institution: 'St. John Vianney School',
      period: '2018 - 2019',
      description: 'CBSE 10th - 81.2%',
      location: 'Gwalior'
    }
  ];

  const achievements = [
    {
      title: 'Elite Medal in Cloud Computing',
      issuer: 'NPTEL',
      date: "Dec '24",
      description: 'Awarded Elite Medal for outstanding performance in the NPTEL Cloud Computing course.',
      icon: '🏆',
      certificate: 'https://drive.google.com/file/d/1NA7NHiobxmbWWuqR3cF5ncoZi7n4c3WR/view'
    },
    {
      title: 'Qualified Google CodeJam (2022)',
      issuer: 'Google',
      date: "June '22",
      description: 'Showcasing strength in Data Structures, Algorithms and Problem Solving.',
      icon: '💻',
      certificate: 'https://drive.google.com/file/d/1HYsR-hhR6EdKg30FdnpS4tfArnQ2pgLx/view'
    },
    {
      title: 'Top 80 Participant in Google Cloud Study Jam',
      issuer: 'Google Cloud',
      date: "Mar '24",
      description: 'Ranked among the top 80 participants in the Google Cloud Study Jam event and won goodies as appreciation.',
      icon: '☁️',
      certificate: 'https://drive.google.com/file/d/1-WpkXPO27jZYUWEIgFiTv8DaI4mY9Ixd/view'
    },
    {
      title: 'MERN Stack Developer Certificate',
      issuer: 'Certification Body',
      date: "Nov '24",
      description: 'Certified in MERN stack development demonstrating full-stack web application skills.',
      icon: '⚛️',
      certificate: 'https://drive.google.com/file/d/1PKwYYyhUB4kh5GjcxlrXYUK1ULIAUuDK/view'
    },
    {
      title: 'Student Mentor',
      issuer: 'Madhav Institute of Technology and Science',
      date: "July '22 - June '23",
      description: 'Served as a Student Mentor under the Mentor-Mentee Scheme at MITS, helping students with their academic and technical problems.',
      icon: '👨‍🏫',
      certificate: 'https://drive.google.com/file/d/1DllXk80KuZzgQw1Lyw150P68cDJtcvBH/view'
    }
  ];

  const projects = [
    {
      title: 'StudyMate - Full-Stack Ed-Tech Platform (MERN)',
      description: 'Developed a fully functional ed-tech platform that allows users to create, consume, and rate educational content. Implemented JWT-based authentication for secure user login and role-based access control for students and instructors. Added Razorpay payment gateway to facilitate seamless course purchases. Implemented RESTful APIs and optimized backend routes for performance.',
      tech: ['MERN Stack', 'JWT Authentication', 'Razorpay', 'REST APIs'],
      link: 'https://github.com/kartika-k/RBAC_Ed-tech_platform_StudyMate',
      live: 'https://github.com/kartika-k/RBAC_Ed-tech_platform_StudyMate',
      period: "Jun '23 - Sep '23"
    },
    {
      title: 'Student Rank Predictor - ML Web App',
      description: 'Developed a ML-based web app using Next.js, Flask, and Random Forest to predict NEET ranks from quiz performance. Designed RESTful APIs and implemented random forest algorithms to deliver accurate rank predictions.',
      tech: ['Next.js', 'Flask', 'Random Forest', 'scikit-learn'],
      link: 'https://github.com/kartika-k/Student-Rank-Predictor',
      live: 'https://student-rank-predictor-kartika-k.vercel.app/',
      period: "Oct '24 - Dec '24"
    },
    {
      title: 'Resume Matcher Web App',
      description: 'Built a web app to match resumes with job descriptions for job seekers and recruiters. Enabled file uploads (PDF, DOCX, TXT), responsive UI, and downloadable recruiter results.',
      tech: ['Flask', 'Python', 'HTML/CSS', 'scikit-learn'],
      link: 'https://github.com/kartika-k/Resume-Matcher',
      live: 'https://resume-matcher-1-cwti.onrender.com/',
      period: "Jan '24 - Mar '24"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-black dark:text-white transition-all duration-500 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300 dark:bg-blue-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-300 dark:bg-cyan-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-300 dark:bg-indigo-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50">
        <div className="max-w-6xl mx-auto px-6 pt-6 pb-4">
          <div className="flex items-center justify-center gap-4">
            <div className="hidden md:flex items-center bg-white/10 dark:bg-slate-900/60 border border-white/20 dark:border-slate-700/50 rounded-full px-2 py-1 shadow-2xl backdrop-blur-xl">
              {navItems.map((item, index) => (
                <React.Fragment key={item.id}>
                  <button
                    onClick={() => setActiveSection(item.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeSection === item.id
                        ? 'bg-gradient-to-r from-blue-600/80 to-cyan-500/80 text-white shadow-lg scale-105'
                        : 'text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-300'
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                  {index < navItems.length - 1 && (
                    <Separator orientation="vertical" className="h-6 bg-white/30 dark:bg-slate-600/50" />
                  )}
                </React.Fragment>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Button 
                onClick={toggleTheme} 
                variant="ghost" 
                size="sm" 
                className="p-3 rounded-full bg-white/20 dark:bg-slate-800/50 hover:bg-white/40 dark:hover:bg-slate-700/60 backdrop-blur-sm border border-white/30 dark:border-slate-700/60 shadow-lg"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4 text-gray-300 dark:text-gray-300" /> : <Moon className="h-4 w-4 text-gray-700 dark:text-gray-300" />}
              </Button>
              <Button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
                variant="ghost"
                size="sm"
                className="md:hidden p-3 rounded-full bg-white/20 dark:bg-slate-800/50 hover:bg-white/40 dark:hover:bg-slate-700/60 backdrop-blur-sm border border-white/30 dark:border-slate-700/60 shadow-lg"
              >
                {mobileMenuOpen ? <X className="h-4 w-4 text-gray-700 dark:text-gray-300" /> : <Menu className="h-4 w-4 text-gray-700 dark:text-gray-300" />}
              </Button>
            </div>
          </div>
          {mobileMenuOpen && (
            <div className="mt-3 md:hidden bg-white/90 dark:bg-slate-900/80 border border-white/40 dark:border-slate-700/60 rounded-[28px] p-4 space-y-2 shadow-[0_20px_80px_rgba(15,23,42,0.35)] backdrop-blur-2xl max-w-sm mx-auto pointer-events-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-2xl text-base font-semibold transition-all duration-300 ${
                    activeSection === item.id 
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg' 
                      : 'text-gray-700 dark:text-gray-200 hover:bg-white/60 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {activeSection === 'about' && (
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="space-y-20">
              {/* Hero Section */}
              <div className="text-center relative">
                <div className="relative z-10">
                  <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-gray-900 dark:text-white">
                    <span className="block">Hi, I'm</span>
                    <span className="block bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent animate-gradient">
                      Kartika Kannojiya
                    </span>
                  </h1>
                  
                  <div className="max-w-3xl mx-auto">
                    <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                      A passionate <span className="font-bold text-blue-600 dark:text-blue-400">Full Stack Developer</span> and <span className="font-bold text-cyan-600 dark:text-cyan-400">AI/ML enthusiast</span> crafting exceptional digital experiences with modern web technologies.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
                    <a 
                      href="https://github.com/kartika-k" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      <Rocket className="h-5 w-5 mr-2" />
                      View My Work
                    </a>
                    <a 
                      href="https://drive.google.com/file/d/1t7TVG2IYt6OUUbDTP0_-Pu-7KZLN1tpM/view?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-8 py-4 border-2 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 font-semibold rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300"
                    >
                      <FileText className="h-5 w-5 mr-2" />
                      View My Resume
                    </a>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-20 animate-float"></div>
                <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-cyan-400 to-indigo-400 rounded-full opacity-20 animate-float" style={{animationDelay: '1s'}}></div>
                <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
              </div>

              {/* About Content */}
              <div className="grid lg:grid-cols-2 gap-12">
                <div className="bg-white/10 dark:bg-slate-800/50 backdrop-blur-md rounded-2xl p-8 border border-white/20 dark:border-slate-700/50 shadow-xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                      <User className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">About Me</h2>
                  </div>
                  <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">
                    <p>
                      I'm a <span className="font-semibold text-blue-600 dark:text-blue-400">Full Stack Developer</span> and <span className="font-semibold text-cyan-600 dark:text-cyan-400">AI/ML enthusiast</span> with strong experience building scalable backend systems using Python, FastAPI, Go, and gRPC. At <span className="font-semibold text-indigo-600 dark:text-indigo-400">LiaPlus AI</span>, I develop core services for a workflow engine that powers product teams, and previously contributed to geospatial ML tooling at <span className="font-semibold text-indigo-600 dark:text-indigo-400">IIRS, ISRO</span>, sharpening my research-driven engineering approach.
                    </p>
                    <p>
                      I hold a B.Tech in Mathematics & Computing from MITS with a <span className="font-bold text-green-600 dark:text-green-400">8.61/10 CGPA</span>. Projects like StudyMate, Student Rank Predictor, and Resume Matcher showcase my drive to experiment, learn fast, and ship tools that meaningfully improve user workflows.
                    </p>
                  </div>
                </div>

                <div className="bg-white/10 dark:bg-slate-800/50 backdrop-blur-md rounded-2xl p-8 border border-white/20 dark:border-slate-700/50 shadow-xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
                      <Heart className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">What I Love</h2>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">Building scalable web applications</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">Exploring AI/ML technologies</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">Creating beautiful user interfaces</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">Solving complex problems</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">Learning new technologies</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="bg-white/10 dark:bg-slate-800/50 backdrop-blur-md rounded-2xl p-8 border border-white/20 dark:border-slate-700/50 shadow-xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Skills & Expertise</h2>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="group p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-blue-200/50 dark:border-blue-800/50 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:shadow-lg hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                        <Code className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <h3 className="font-bold text-blue-600 dark:text-blue-400">Programming Languages</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.programming.map((skill, i) => (
                        <span key={i} className="text-xs font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800/50">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="group p-6 bg-gradient-to-br from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20 rounded-xl border border-cyan-200/50 dark:border-cyan-800/50 hover:border-cyan-300 dark:hover:border-cyan-700 transition-all duration-300 hover:shadow-lg hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
                        <Code className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                      </div>
                      <h3 className="font-bold text-cyan-600 dark:text-cyan-400">Frontend Development</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.frontend.map((skill, i) => (
                        <span key={i} className="text-xs font-medium bg-cyan-100 dark:bg-cyan-900/50 text-cyan-700 dark:text-cyan-300 px-3 py-1 rounded-full border border-cyan-200 dark:border-cyan-800/50">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="group p-6 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-xl border border-indigo-200/50 dark:border-indigo-800/50 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 hover:shadow-lg hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                        <Brain className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <h3 className="font-bold text-indigo-600 dark:text-indigo-400">Backend Development</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.backend.map((skill, i) => (
                        <span key={i} className="text-xs font-medium bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800/50">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="group p-6 bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/20 rounded-xl border border-teal-200/50 dark:border-teal-800/50 hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-300 hover:shadow-lg hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-lg">
                        <Target className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                      </div>
                      <h3 className="font-bold text-teal-600 dark:text-teal-400">AI & Machine Learning</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.ai_ml.map((skill, i) => (
                        <span key={i} className="text-xs font-medium bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800/50">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="group p-6 bg-gradient-to-br from-slate-50 to-gray-50 dark:from-slate-900/20 dark:to-gray-900/20 rounded-xl border border-slate-200/50 dark:border-slate-800/50 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 hover:shadow-lg hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-slate-100 dark:bg-slate-900/30 rounded-lg">
                        <Database className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                      </div>
                      <h3 className="font-bold text-slate-600 dark:text-slate-400">Databases</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.databases.map((skill, i) => (
                        <span key={i} className="text-xs font-medium bg-slate-100 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-800/50">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="group p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200/50 dark:border-blue-800/50 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:shadow-lg hover:scale-105">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                        <Star className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <h3 className="font-bold text-blue-600 dark:text-blue-400">Tools & Platforms</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.tools.map((skill, i) => (
                        <span key={i} className="text-xs font-medium bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800/50">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="bg-white/10 dark:bg-slate-800/50 backdrop-blur-md rounded-2xl p-8 border border-white/20 dark:border-slate-700/50 shadow-xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Mail className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Get in Touch</h2>
                </div>
                <div className="space-y-8">
                  <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                    I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology and development.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a href="mailto:kartikakannojiya28@gmail.com" className="group flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      <Mail className="h-5 w-5" />
                      Email Me
                    </a>
                    <a href="https://github.com/kartika-k" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      <Github className="h-5 w-5" />
                      GitHub
                    </a>
                    <a href="https://linkedin.com/in/kartika-k2810" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      <Linkedin className="h-5 w-5" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'experience' && (
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="space-y-16">
              <div className="text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent">Experience</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  My professional journey and internships
                </p>
              </div>

              <div className="relative mt-12">
                <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-200 via-cyan-400 to-indigo-500 dark:from-blue-900 dark:via-cyan-700 dark:to-indigo-600"></div>
                <div className="space-y-12">
                  {experience.map((exp, index) => (
                    <div key={index} className="relative pl-16">
                      <div className="absolute left-0 top-10 flex items-center justify-center w-12 h-12 rounded-full bg-white dark:bg-slate-900 border-4 border-blue-100 dark:border-slate-800 shadow-xl">
                        <Briefcase className="h-5 w-5 text-blue-600 dark:text-cyan-400" />
                      </div>
                      <div className="group relative rounded-3xl border border-white/40 dark:border-slate-800/70 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl shadow-2xl overflow-hidden">
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-indigo-500/20 blur-3xl"></div>
                        <div className="relative p-8 space-y-6">
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <p className="text-xs tracking-[0.3em] uppercase text-gray-500 dark:text-gray-400">
                                {exp.company}
                              </p>
                              <h3 className="text-3xl font-bold text-blue-700 dark:text-blue-200 mt-2">
                                {exp.title}
                              </h3>
                            </div>
                            <Badge className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-none shadow-md">
                              {exp.period}
                            </Badge>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                            {exp.description}
                          </p>
                          {(exp.achievements ?? []).length > 0 && (
                            <div className="space-y-4">
                              <h4 className="text-sm uppercase tracking-widest text-cyan-500 dark:text-cyan-300">
                                Impact Highlights
                              </h4>
                              <div className="space-y-3">
                                {(exp.achievements ?? []).map((achievement, i) => (
                                  <div key={i} className="flex items-start gap-3">
                                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"></span>
                                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                                      {achievement}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {exp.certificate && (
                            <div className="flex flex-wrap gap-4">
                              <a
                                href={exp.certificate}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                              >
                                Certificate
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'projects' && (
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="space-y-16">
              <div className="text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent">Projects</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  Some of my recent work and side projects
                </p>
              </div>

              <div className="space-y-8">
                {projects.map((project, index) => (
                  <div key={index} className="bg-white/10 dark:bg-slate-800/50 backdrop-blur-md rounded-2xl p-8 border border-white/20 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                          {project.title}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-500">{project.period}</p>
                      </div>
                      <div className="flex gap-3">
                        <a 
                          href={project.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-3 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-all duration-200"
                        >
                          <Github className="h-6 w-6" />
                        </a>
                        <a 
                          href={project.live} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="p-3 text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900 rounded-lg transition-all duration-200"
                        >
                          <ExternalLink className="h-6 w-6" />
                        </a>
                      </div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="text-sm font-medium bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900 dark:to-cyan-900 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full border border-blue-200 dark:border-blue-800">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'education' && (
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="space-y-16">
              <div className="text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent">Education</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  My academic journey and achievements
                </p>
              </div>

              <div className="space-y-8">
                {education.map((edu, index) => (
                  <div key={index} className="bg-white/10 dark:bg-slate-800/50 backdrop-blur-md rounded-2xl p-8 border border-white/20 dark:border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                          {edu.degree}
                        </h3>
                        <p className="text-lg text-gray-600 dark:text-gray-400 font-semibold mb-2">{edu.institution}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-500">{edu.period} • {edu.location}</p>
                      </div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                      {edu.description}
                      {edu.graduationDate && ` • Graduation: ${edu.graduationDate}`}
                    </p>
                  </div>
                ))}
              </div>

              {/* Certifications */}
              <div className="bg-white/10 dark:bg-slate-800/50 backdrop-blur-md rounded-2xl p-8 border border-white/20 dark:border-slate-700/50 shadow-xl">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
                    <Award className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Certifications & Achievements</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-6 border border-blue-200/50 dark:border-blue-800/50 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:shadow-lg hover:scale-105">
                      <div className="flex items-start gap-4">
                        <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{achievement.icon}</span>
                        <div>
                          <h3 className="font-bold text-blue-600 dark:text-blue-400 mb-2 text-lg">
                            {achievement.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{achievement.issuer} • {achievement.date}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2 leading-relaxed">{achievement.description}</p>
                          {achievement.certificate && (
                            <a href={achievement.certificate} target="_blank" rel="noopener noreferrer" className="text-xs text-cyan-600 dark:text-cyan-400 hover:underline mt-2 inline-block">
                              certificate →
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/20 dark:border-slate-700/50 py-8 bg-white/5 dark:bg-slate-900/50 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center text-sm text-gray-500 dark:text-gray-500">
            © 2025 Kartika. Built with Next.js, TypeScript, and Tailwind CSS
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;