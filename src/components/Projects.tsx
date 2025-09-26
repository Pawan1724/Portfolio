import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Calendar, Tag } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
  title: 'AI Personal Desktop Assistant – Atom',
  description: 'Voice-controlled desktop assistant for automation, answering queries, and media generation.',
  image: 'public/images.jpg',
  tags: ['Python', 'Tkinter', 'SpeechRecognition', 'Hugging Face', 'TTS'],
  date: '2025',
  github: 'https://github.com/Pawan1724/Atom-Personal-Assistant', // Replace with actual repo if available
  demo: 'https://example.com', // Replace with demo link
  featured: true
},
{
  title: 'Medical Chat BOT using RAG',
  description: 'Retrieval-augmented chatbot providing context-aware, fact-based medical responses using document search and language generation.',
  image: 'public/ImageForArticle_22457_16516788730473249.webp',
  tags: ['Python', 'Hugging Face', 'Flask', 'RAG', 'Pinecone', 'Sentence-Transformers', 'Vector DB'],
  date: '2025',
  github: 'https://github.com/Pawan1724/Medical-Chat-Bot-Using-RAG', // Replace with actual repo
  demo: 'https://example.com', // Replace with demo link
  featured: true
},
    
{
  title: 'Text to Image Generator',
  description: 'A GUI-based AI art generator that creates images from text prompts using Stable Diffusion.',
  image: 'https://dl-file.cyberlink.com/web/upload-file/learning-center/enu/2023/8/Thumbnail_20230823202055494.jpg',
  tags: ['Tkinter', 'Stable Diffusion', 'Diffusers', 'PIL'],
  date: '2024',
  github: 'https://github.com/Pawan1724/Text_to_Image', // Replace with actual repo
  demo: 'https://example.com', // Replace with demo link
  featured: false
},
    {
  title: 'Satellite Collision Prediction',
  description: 'Machine learning-based system to predict potential satellite collisions using orbital data analysis and risk assessment models.',
  image: 'https://www.esa.int/var/esa/storage/images/esa_multimedia/videos/2021/04/dodging_debris_to_keep_satellites_safe/23259024-1-eng-GB/Dodging_debris_to_keep_satellites_safe_pillars.jpg',
  tags: ['Python', 'ML', 'Orbital Mechanics', 'Data Analysis'],
  date: '2024',
  github: 'https://github.com/Pawan1724/Satellite-Collision-Prediction', // Replace with actual repo
  demo: 'https://example.com', // Replace with demo link
  featured: false
},
{
  title: 'USB Alert System',
  description: 'Real-time USB device monitoring system that alerts users of unauthorized USB insertions to prevent data theft.',
  image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
  tags: ['Python', 'PyQt5', 'Security', 'Windows API'],
  date: '2024',
  github: 'https://github.com/Pawan1724/USB-Alert-System', // Replace with actual repo
  demo: 'https://example.com', // Replace with demo link
  featured: false
},
{
  title: 'Advanced Stock Price Prediction App',
  description: 'End-to-end application that forecasts stock prices using deep learning models with live data visualizations.',
  image: 'https://images.pexels.com/photos/4960464/pexels-photo-4960464.jpeg?auto=compress&cs=tinysrgb&w=800',
  tags: ['Python', 'LSTM', 'Flask', 'Plotly', 'YFinance'],
  date: '2025',
  github: 'https://github.com/Pawan1724/Advanced_Stock_Price_Prediction_App', // Replace with actual repo
  demo: 'https://example.com', // Replace with demo link
  featured: false
},
    {
  title: 'Safety Equipment Detection System',
  description: 'YOLOv8-based real-time detection of essential safety equipment for workplace and industrial safety monitoring.',
  image: 'public/val_batch0_pred.jpg', // Replace with a relevant image
  tags: ['Python', 'YOLOv8', 'Computer Vision', 'Real-Time Detection'],
  date: '2024',
  github: 'https://github.com/Pawan1724/Space-Safety-Object-Detection', // Replace with actual repo
  demo: 'https://drive.google.com/drive/folders/1qqXv2rB666elIXvVVOo1K9nf3MP3CREo?usp=sharing', // Replace with demo link
  featured: false
},

{
  title: 'Gun Detection System',
  description: 'Real-time gun detection from video feed using computer vision techniques for security applications.',
  image: 'https://sirixmonitoring.com/wp-content/uploads/2024/01/gun-detection@3x-1-1024x625.png',
  tags: ['Python', 'OpenCV', 'YOLO', 'Real-Time Detection'],
  date: '2023',
  github: 'https://app.roboflow.com/pawan-txtzy/gun-finder-aspd2/visualize/1', // Replace with actual repo
  demo: 'https://app.roboflow.com/pawan-txtzy/gun-finder-aspd2/visualize/1', // Replace with demo link
  featured: false
}

  ];

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="py-20 pt-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
          
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
                y: -5
              }}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col"
            >
              <div className="relative h-64 overflow-hidden flex-shrink-0">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <div className="flex items-center space-x-2 text-white">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">{project.date}</span>
                  </div>
                </div>
                <motion.div 
                  className="absolute inset-0 bg-teal-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <motion.h3 
                  className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-teal-600 dark:group-hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  {project.title}
                </motion.h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: tagIndex * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.1, backgroundColor: "rgba(20, 184, 166, 0.2)" }}
                      className="px-3 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-800 dark:text-teal-300 text-sm rounded-full hover:shadow-md transition-all duration-300"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
                
                <div className="flex space-x-4 mt-auto">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github className="w-5 h-5" />
                    <span>Code</span>
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-teal-600 dark:text-cyan-400 hover:text-teal-800 dark:hover:text-cyan-300 transition-colors"
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span>Demo</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
                y: -3
              }}
              className="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col"
            >
              <div className="relative h-48 overflow-hidden flex-shrink-0">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute top-3 left-3">
                  <div className="flex items-center space-x-1 text-white">
                    <Calendar className="w-3 h-3" />
                    <span className="text-xs font-medium">{project.date}</span>
                  </div>
                </div>
                <div className="absolute top-3 right-3 flex space-x-2">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 bg-black/20 backdrop-blur-sm rounded-full text-white hover:bg-black/40 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Github className="w-4 h-4" />
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 bg-black/20 backdrop-blur-sm rounded-full text-white hover:bg-black/40 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </motion.a>
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <motion.h3 
                  className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-cyan-400 transition-colors duration-300"
                  whileHover={{ x: 3 }}
                >
                  {project.title}
                </motion.h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, tagIndex) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: tagIndex * 0.05 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                      className="px-2 py-1 bg-slate-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 text-xs rounded-full hover:bg-teal-100 dark:hover:bg-teal-900/30 hover:text-teal-800 dark:hover:text-teal-300 transition-all duration-300"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;