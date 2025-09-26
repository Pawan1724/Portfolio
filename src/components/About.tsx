import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Brain, TrendingUp, Download, User, GraduationCap, Award, BookOpen, Star } from 'lucide-react';

const About = () => {
  const handleDownloadResume = () => {
    window.open('/Pawan resume vc.pdf', '_blank');
  };

  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: ['Python', 'Java', 'C', 'JavaScript'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      category: 'Web Technologies',
      skills: ['HTML', 'CSS', 'JavaScript'],
      color: 'from-orange-500 to-red-600'
    },
    {
      category: 'Databases',
      skills: ['MySQL', 'PostgreSQL'],
      color: 'from-green-500 to-teal-600'
    },
    {
      category: 'Machine Learning & Data Science',
      skills: ['TensorFlow', 'Keras', 'Scikit-Learn', 'PyTorch', 'Pandas', 'NumPy', 'SciPy', 'NLP', 'Deep Learning'],
      color: 'from-purple-500 to-pink-600'
    },
    {
      category: 'Development Tools',
      skills: ['Git', 'GitHub', 'Docker'],
      color: 'from-gray-500 to-gray-700'
    },
    {
      category: 'Data Visualization & Analysis',
      skills: ['Power BI', 'Matplotlib', 'Seaborn', 'SciPy', 'Statistical Analysis'],
      color: 'from-cyan-500 to-blue-600'
    }
  ];

  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'Machine Learning',
      description: 'Expertise in supervised, unsupervised, and reinforcement learning algorithms.'
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Data Engineering',
      description: 'Building robust data pipelines and scalable ML infrastructure.'
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: 'System Design',
      description: 'Designing and implementing production-ready ML systems at scale.'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Model Optimization',
      description: 'Performance tuning and optimization of ML models for production.'
    }
  ];

  const educationData = [
    {
      institution: 'Geethanjali College of Engineering and Technology',
      degree: 'Bachelor of Technology',
      field: 'Artificial Intelligence and Machine Learning',
      grade: 'CGPA: 8.3',
      icon: <GraduationCap className="w-6 h-6" />,
      color: 'from-blue-500 to-purple-600',
      bgColor: 'from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20',
      level: 'Undergraduate'
    },
    {
      institution: 'New Era Junior College',
      degree: 'Intermediate',
      field: 'MPC (Maths, Physics, Chemistry)',
      grade: 'GPA: 9.4',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20',
      level: 'Higher Secondary'
    },
    {
      institution: 'Krishnaveni Talent School',
      degree: 'Secondary School Certificate',
      field: 'SSC',
      grade: 'GPA: 10',
      icon: <Award className="w-6 h-6" />,
      color: 'from-amber-500 to-orange-600',
      bgColor: 'from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20',
      level: 'Secondary'
    }
  ];

  return (
    <section id="about" className="py-20 pt-24 bg-slate-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About Me
          </h2>
        </motion.div>

        {/* Professional Introduction with Profile */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-900 rounded-2xl p-8 md:p-12 shadow-lg mb-16"
        >
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            {/* Profile Picture */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative">
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-teal-400 to-blue-600 dark:from-cyan-400 dark:to-emerald-500 p-1">
                  <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                    <img
                      src="public/1737611603259.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Salikanti Pawan Kumar"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-teal-600 dark:bg-cyan-500 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>

            {/* Bio Content */}
            <div className="lg:col-span-2 text-center lg:text-left">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6"
              >
                Salikanti Pawan Kumar
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed"
              >
                I'm a passionate Machine Learning Engineer with expertise in developing intelligent solutions that drive innovation and solve complex real-world problems. With a strong foundation in mathematics, computer science, and data engineering, I specialize in building end-to-end ML systems that scale from research prototypes to production deployments.
              </motion.p>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="text-gray-700 dark:text-gray-300 mb-8 leading-relaxed"
              >
                My experience spans across deep learning, natural language processing, computer vision, and MLOps, with a focus on creating robust, efficient, and maintainable machine learning pipelines that deliver measurable business impact.
              </motion.p>
              
              {/* Download Resume Button */}
              <motion.button
                onClick={handleDownloadResume}
                className="inline-flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-teal-600 to-blue-700 dark:from-cyan-500 dark:to-emerald-500 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(20, 184, 166, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
       
        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center space-x-3 mb-12">
            <div className="p-3 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl">
              <GraduationCap className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center leading-tight">
              Education
            </h3>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {educationData.map((edu, index) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)"
                  }}
                  className="group relative"
                >
                  <div className={`bg-gradient-to-r ${edu.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-700`}>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start space-x-4 mb-4">
                          <motion.div 
                            className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${edu.color} rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}
                            whileHover={{ rotate: 5 }}
                          >
                            {edu.icon}
                          </motion.div>
                          
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                              <motion.h4 
                                className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-teal-600 group-hover:to-blue-600 dark:group-hover:from-cyan-400 dark:group-hover:to-emerald-400 transition-all duration-300"
                                whileHover={{ x: 5 }}
                              >
                                {edu.institution}
                              </motion.h4>
                              <span className="text-sm font-medium text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-800 px-3 py-1 rounded-full">
                                {edu.level}
                              </span>
                            </div>
                            
                            <div className="space-y-2">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
                                <h5 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                                  {edu.degree}
                                </h5>
                                <span className="text-gray-600 dark:text-gray-400">
                                  {edu.field}
                                </span>
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                <Star className="w-4 h-4 text-yellow-500" />
                                <span className={`text-lg font-bold bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                                  {edu.grade}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Decorative elements */}
                    <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                      <div className={`w-16 h-16 bg-gradient-to-r ${edu.color} rounded-full`}></div>
                    </div>
                    <div className="absolute bottom-4 right-8 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                      <div className={`w-24 h-24 bg-gradient-to-r ${edu.color} rounded-full`}></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Technical Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex items-center justify-center space-x-3 mb-12">
            <div className="p-3 bg-gradient-to-r from-teal-100 to-blue-100 dark:from-teal-900/30 dark:to-blue-900/30 rounded-xl">
              <Code className="w-8 h-8 text-teal-600 dark:text-teal-400" />
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white text-center leading-tight">
              Technical Expertise
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)"
                }}
                className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 group border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center mb-6">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${category.color} mr-3 group-hover:scale-125 transition-transform duration-300`}></div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-teal-600 group-hover:to-blue-600 dark:group-hover:from-cyan-400 dark:group-hover:to-emerald-400 transition-all duration-300">
                    {category.category}
                  </h4>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: (categoryIndex * 0.1) + (skillIndex * 0.05) 
                      }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: "rgba(20, 184, 166, 0.2)",
                        color: "rgb(20, 184, 166)"
                      }}
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 text-sm font-medium rounded-full hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-200 dark:border-gray-600 hover:border-teal-400 dark:hover:border-cyan-400"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
