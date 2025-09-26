import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Award, Briefcase, GraduationCap } from 'lucide-react';

const Resume = () => {
  const handleDownload = () => {
    // In a real application, this would download the actual resume file
    const link = document.createElement('a');
    link.href = '/resume.pdf'; // This would be the actual resume file
    link.download = 'ML_Engineer_Resume.pdf';
    link.click();
  };

  const experience = [
    {
      title: 'Senior Machine Learning Engineer',
      company: 'TechCorp AI',
      period: '2022 - Present',
      description: 'Leading ML initiatives, designing scalable ML systems, and mentoring junior engineers.',
      achievements: [
        'Improved model accuracy by 25% through advanced feature engineering',
        'Reduced inference time by 40% through model optimization',
        'Led team of 5 engineers in building production ML pipelines'
      ]
    },
    {
      title: 'ML Engineer',
      company: 'DataFlow Solutions',
      period: '2020 - 2022',
      description: 'Developed and deployed ML models for various business applications.',
      achievements: [
        'Built recommendation system serving 1M+ users',
        'Implemented real-time fraud detection system',
        'Established MLOps practices reducing deployment time by 60%'
      ]
    }
  ];

  const education = [
    {
      degree: 'M.S. in Computer Science',
      school: 'Stanford University',
      period: '2018 - 2020',
      focus: 'Specialization in Machine Learning and AI'
    },
    {
      degree: 'B.S. in Mathematics',
      school: 'MIT',
      period: '2014 - 2018',
      focus: 'Minor in Computer Science'
    }
  ];

  const certifications = [
    'AWS Certified Machine Learning - Specialty',
    'Google Cloud Professional ML Engineer',
    'TensorFlow Developer Certificate',
    'Deep Learning Specialization (Coursera)'
  ];

  return (
    <section id="resume" className="py-20 pt-24 bg-slate-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Resume
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Download my full resume or explore my background and experience below.
          </p>
          
          <motion.button
            onClick={handleDownload}
            className="inline-flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-teal-600 to-blue-700 dark:from-cyan-500 dark:to-emerald-500 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(20, 184, 166, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-5 h-5" />
            <span>Download Resume</span>
          </motion.button>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-lg">
                  <Briefcase className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Experience</h3>
              </div>
              
              <div className="space-y-8">
                {experience.map((job, index) => (
                  <motion.div
                    key={job.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="border-l-4 border-teal-600 dark:border-cyan-400 pl-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {job.title}
                      </h4>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {job.period}
                      </span>
                    </div>
                    <div className="text-teal-600 dark:text-cyan-400 font-medium mb-2">
                      {job.company}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-3">
                      {job.description}
                    </p>
                    <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1">
                      {job.achievements.map((achievement, i) => (
                        <li key={i}>{achievement}</li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education & Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Education */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-blue-700 dark:text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Education</h3>
              </div>
              
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                  >
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {edu.degree}
                    </h4>
                    <div className="text-blue-700 dark:text-blue-400 font-medium mb-1">
                      {edu.school}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {edu.period}
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {edu.focus}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                  <Award className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Certifications</h3>
              </div>
              
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-2"></div>
                    <span className="text-gray-800 dark:text-gray-300">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Resume;