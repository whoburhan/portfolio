import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Portfolio = () => {
    const location = useLocation();
    useEffect(() => {
        if (location.hash) {
            const id = location.hash.substring(1);
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } else {
            window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        }
    }, [location]);

  return (
    <>
      {/* Hero Section */}
      <section className="hero-bg text-white py-24 md:py-32">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 bg-gradient-to-r from-purple-400 to-indigo-400 text-transparent bg-clip-text">
            Burhan Latief Dar
          </h1>
          <div className="typewriter inline-block">
            <h2 className="text-lg md:text-2xl text-indigo-300 font-medium"> Data Scientist | Researcher | AI Enthusiast</h2>
          </div>
          <div className="mt-10">
            <a href="#projects" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-lg">View My Work</a>
          </div>
          <div className="mt-10 flex justify-center space-x-6">
            <a href="mailto:burhanlatiefdar@gmail.com" className="text-indigo-300 hover:text-white transition duration-300"><i className="fas fa-envelope fa-2x"></i></a>
            <a href="https://www.linkedin.com/in/burhanlatiefdar" target="_blank" rel="noopener noreferrer" className="text-indigo-300 hover:text-white transition duration-300"><i className="fab fa-linkedin fa-2x"></i></a>
            <a href="https://github.com/whoburhan" className="text-indigo-300 hover:text-white transition duration-300"><i className="fab fa-github fa-2x"></i></a>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="section-title-wrapper">
            <h2 className="section-title"><i className="fas fa-user-tie mr-3"></i> About Me</h2>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3">
              <img src="IMG_6549.jpg" alt="A picture of Burhan" className="rounded-lg shadow-2xl mx-auto" />
            </div>
            <div className="md:w-2/3">
              <p className="text-lg mb-4 text-gray-700">Hailing from the vibrant region of Kashmir, my journey into data science is driven by a deep-seated passion for leveraging technology to solve meaningful, real-world problems. This ambition is not just theoretical; it's demonstrated in projects like my comparative analysis and forecasting model for the physio-chemical parameters of Dal Lake, a proof-of-concept early warning system for local ecological policy.</p>
              <p className="text-lg mb-4 text-gray-700">As a Master of Science in Data Science candidate at Pace University and a former Software Engineer at Accenture, I have built a robust foundation in creating and deploying impactful solutions. During my time at Accenture, I strategically partnered with clients to deliver applications that accelerated task completion by 5x and implemented cost-optimization strategies that reduced company expenses by 8-10%. My technical portfolio also includes pioneering India's first AI-driven apple quality assessment model with 97.34% accuracy and developing a multi-modal persuasive agent using deep learning that increased accuracy to 92.78%.</p>
              <p className="text-lg text-gray-700">Beyond my technical expertise, I thrive on building communities and leading impactful initiatives. As the Executive Director for TEDxPoloview and Chief Management Officer for the Techvaganza tech fest , I led the end-to-end execution of events for over 5,000 attendees and secured a 40% increase in event funding through strategic sponsorships. I am a technologist with a storyteller's heart, a leader who builds bridges, and a problem-solver dedicated to creating data-driven solutions that are not only efficient but also equitable.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="section-title-wrapper">
            <h2 className="section-title"><i className="fas fa-briefcase mr-3"></i> Experience</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="relative pl-8 sm:pl-10 py-6 timeline-item">
              <div className="absolute -left-4 top-5 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-md">
                <i className="fas fa-building"></i>
              </div>
              <p className="text-sm font-semibold text-gray-500">Sept 2022 - Apr 2024</p>
              <h3 className="text-2xl font-bold mt-1">Software Engineer</h3>
              <p className="text-lg font-medium text-indigo-700">Accenture Solutions Pvt. Ltd. | Hyderabad, India</p>
              <ul className="mt-4 list-disc list-inside text-gray-700 space-y-2">
                <li>Developed and maintained applications using .NET Framework, OIM, and TIM, focusing on automation architecture.</li>
                <li>Partnered with clients and stakeholders to deliver solutions that accelerated task completion by 5x.</li>
                <li>Implemented cost-optimization strategies by evaluating resource utilization, reducing company expenses by 8-10%.</li>
              </ul>
            </div>
            <div className="relative pl-8 sm:pl-10 py-6 timeline-item">
              <div className="absolute -left-4 top-5 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-md">
                <i className="fas fa-flask"></i>
              </div>
              <p className="text-sm font-semibold text-gray-500">Jan 2021 - Jul 2021</p>
              <h3 className="text-2xl font-bold mt-1">Research Intern</h3>
              <p className="text-lg font-medium text-indigo-700">Indian Institute of Technology Patna | Bihar, India</p>
              <ul className="mt-4 list-disc list-inside text-gray-700 space-y-2">
                <li>Developed a multi-modal persuasive agent using deep learning to analyze customer behavior.</li>
                <li>Processed over 270,000 smartphone images with ML models to provide tailored recommendations.</li>
                <li>Increased model accuracy from 87% to 92.78% in persuading customers towards better options.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="section-title-wrapper">
                <h2 className="section-title"><i className="fas fa-lightbulb mr-3"></i> My Projects</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-gray-50 rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform transform hover:-translate-y-2">
                    <img src="eco2.avif" alt="Economic Forecasting Project" className="w-full h-56 object-cover" />
                    <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold mb-2">Localized Economic Forecasting</h3>
                        <p className="text-gray-700 mb-4 flex-grow">Designed a borough-level economic forecasting pipeline using multi-source temporal data to proxy localized GDP, achieving an R² of 0.9941 over a 10-year horizon.</p>
                        <div className="mb-4 flex flex-wrap"><span className="project-tag">Python</span><span className="project-tag">Facebook Prophet</span><span className="project-tag">Random Forest</span><span className="project-tag">Scikit-learn</span></div>
                        <div className="mt-auto pt-4 border-t border-gray-200 flex justify-between items-center">
                            <a href="https://drive.google.com/file/d/1_V88BiTbgap_aqcQVRKvQ6ms1KEU-3qW/view?usp=sharing" className="text-indigo-600 hover:text-indigo-800 font-semibold">View Details <i className="fas fa-arrow-right ml-1"></i></a>
                        </div>
                    </div>
                </div>
                <div className="bg-gray-50 rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform transform hover:-translate-y-2">
                    <img src="apple quality.jpeg" alt="Apple Quality Identification Project" className="w-full h-56 object-cover"/>
                    <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold mb-2">Kashmiri Apple Quality Identification</h3>
                        <p className="text-gray-700 mb-4 flex-grow">Pioneered India's first AI-driven apple quality assessment by developing a deep learning model using Google Inception V3 and transfer learning, achieving 97.34% accuracy on a custom dataset.</p>
                        <div className="mb-4 flex flex-wrap"><span className="project-tag">Python</span><span className="project-tag">CNN</span><span className="project-tag">TensorFlow</span><span className="project-tag">Transfer Learning</span><span className="project-tag">OpenCV</span></div>
                        <div className="mt-auto pt-4 border-t border-gray-200 flex justify-between items-center">
                            <a href="https://docs.google.com/presentation/d/10JcQ7Pn5jkFcrSYrDWIXVpxiZAabH93D/edit?usp=sharing&ouid=110091622455407283883&rtpof=true&sd=true" className="text-indigo-600 hover:text-indigo-800 font-semibold">View Details <i className="fas fa-arrow-right ml-1"></i></a>
                        </div>
                    </div>
                </div>
                <div className="bg-gray-50 rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform transform hover:-translate-y-2">
                    <img src="Dal Lake.jpeg" alt="Lake Pollution Modeling Project" className="w-full h-56 object-cover"/>
                    <div className="p-6 flex-grow flex flex-col">
                        <h3 className="text-xl font-bold mb-2">Dal Lake Pollution Forecasting Model</h3>
                        <p className="text-gray-700 mb-4 flex-grow">Implemented a supervised learning pipeline to model and forecast pollution dynamics in Dal Lake, creating a proof-of-concept early warning system for local ecological policy.</p>
                        <div className="mb-4 flex flex-wrap"><span className="project-tag">Python</span><span className="project-tag">Pandas</span><span className="project-tag">Random Forest</span><span className="project-tag">Time Series</span></div>
                        <div className="mt-auto pt-4 border-t border-gray-200 flex justify-between items-center">
                            <a href="#" className="text-indigo-600 hover:text-indigo-800 font-semibold">View Details <i className="fas fa-arrow-right ml-1"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
            <div className="section-title-wrapper">
                <h2 className="section-title"><i className="fas fa-trophy mr-3"></i> Achievements</h2>
            </div>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Achievement 1 */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <img src="Hackathon.JPG" alt="Hackathon Achievement" className="w-full h-56 object-cover" />
                    <div className="p-6">
                        <h3 className="text-xl font-bold mb-2">2nd Place - Redefine Possible Hackathon</h3>
                        <p className="text-gray-500 font-medium mb-3">Google Developer Group & Women in Tech</p>
                        <p className="text-gray-700">Secured 2nd Place for building KAI, an AI-powered multilingual chatbot designed to support international students through legal, linguistic, and cultural transitions using Gemini 2.0 Flash.</p>
                    </div>
                </div>
                {/* Achievement 2 */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    <img src="IMG_4609 (1).jpg" alt="Research Conference" className="w-full h-56 object-cover" />
                    <div className="p-6">
                        <h3 className="text-xl font-bold mb-2">Presenter - Pace Annual Spring Research Conference</h3>
                         <p className="text-gray-500 font-medium mb-3">Pace University, 2025</p>
                        <p className="text-gray-700">Presented research on borough-level economic forecasting, proposing machine learning models to guide data-driven governance using public transit, unemployment, and inflation indicators.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="section-title-wrapper">
                <h2 className="section-title"><i className="fas fa-cogs mr-3"></i> Technical Skills</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                    <h3 className="skill-category-title">Programming & Databases</h3>
                    <div className="flex flex-wrap gap-3">
                        <div className="skill-item"><i className="fab fa-python fa-lg mr-2"></i> Python</div>
                        <div className="skill-item"><i className="fab fa-java fa-lg mr-2"></i> Java</div>
                        <div className="skill-item"><i className="fas fa-c fa-lg mr-2"></i> C++</div>
                        <div className="skill-item"><i className="fab fa-html5 fa-lg mr-2"></i> HTML/CSS</div>
                        <div className="skill-item"><i className="fab fa-js-square fa-lg mr-2"></i> JavaScript</div>
                        <div className="skill-item"><i className="fas fa-database fa-lg mr-2"></i> MySQL</div>
                        <div className="skill-item"><i className="fas fa-database fa-lg mr-2"></i> PostgreSQL</div>
                        <div className="skill-item"><i className="fas fa-leaf fa-lg mr-2"></i> MongoDB</div>
                        <div className="skill-item"><i className="fas fa-fire fa-lg mr-2"></i> Firebase</div>
                    </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                    <h3 className="skill-category-title">Data Science & ML/DL</h3>
                    <div className="flex flex-wrap gap-3">
                        <div className="skill-item"><i className="fas fa-chart-line fa-lg mr-2"></i> Regression</div>
                        <div className="skill-item"><i className="fas fa-sitemap fa-lg mr-2"></i> Classification</div>
                        <div className="skill-item"><i className="fas fa-project-diagram fa-lg mr-2"></i> Clustering</div>
                        <div className="skill-item"><i className="fas fa-wave-square fa-lg mr-2"></i> Time Series</div>
                        <div className="skill-item"><i className="fas fa-brain fa-lg mr-2"></i> CNN</div>
                        <div className="skill-item"><i className="fas fa-robot fa-lg mr-2"></i> RNN/LSTM</div>
                        <div className="skill-item"><i className="fas fa-comments fa-lg mr-2"></i> Transformers</div>
                        <div className="skill-item"><i className="fas fa-eye fa-lg mr-2"></i> ViT</div>
                    </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                    <h3 className="skill-category-title">Frameworks & Libraries</h3>
                    <div className="flex flex-wrap gap-3">
                        <div className="skill-item"><i className="fas fa-cogs fa-lg mr-2"></i> Scikit-Learn</div>
                        <div className="skill-item"><i className="fas fa-robot fa-lg mr-2"></i> TensorFlow</div>
                        <div className="skill-item"><i className="fas fa-robot fa-lg mr-2"></i> PyTorch</div>
                        <div className="skill-item"><i className="fas fa-robot fa-lg mr-2"></i> Keras</div>
                        <div className="skill-item"><i className="fas fa-kiss-wink-heart fa-lg mr-2"></i> Hugging Face</div>
                        <div className="skill-item"><i className="fas fa-camera-retro fa-lg mr-2"></i> OpenCV</div>
                        <div className="skill-item"><i className="fas fa-table fa-lg mr-2"></i> Pandas</div>
                        <div className="skill-item"><i className="fas fa-calculator fa-lg mr-2"></i> NumPy</div>
                        <div className="skill-item"><i className="fas fa-bolt fa-lg mr-2"></i> PySpark</div>
                    </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                    <h3 className="skill-category-title">Cloud & DevOps</h3>
                    <div className="flex flex-wrap gap-3">
                        <div className="skill-item"><i className="fab fa-aws fa-lg mr-2"></i> AWS (S3, EC2)</div>
                        <div className="skill-item"><i className="fab fa-google fa-lg mr-2"></i> GCP (Vertex AI)</div>
                        <div className="skill-item"><i className="fab fa-docker fa-lg mr-2"></i> Docker</div>
                        <div className="skill-item"><i className="fab fa-git-alt fa-lg mr-2"></i> Git</div>
                        <div className="skill-item"><i className="fas fa-sync-alt fa-lg mr-2"></i> CI/CD</div>
                        <div className="skill-item"><i className="fas fa-flask fa-lg mr-2"></i> MLflow</div>
                        <div className="skill-item"><i className="fas fa-plug fa-lg mr-2"></i> REST API</div>
                        <div className="skill-item"><i className="fas fa-share-alt fa-lg mr-2"></i> Streamlit</div>
                        <div className="skill-item"><i className="fas fa-server fa-lg mr-2"></i> Flask</div>
                    </div>
                </div>
            </div>
        </div>
      </section>
      
      {/* Education Section */}
      <section id="education" className="py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="section-title-wrapper">
                <h2 className="section-title"><i className="fas fa-graduation-cap mr-3"></i> Education</h2>
            </div>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg shadow-lg flex flex-col items-center text-center">
                    <img src="Pace_new.png" alt="Pace University Logo" className="h-20 mb-4" />
                    <h3 className="text-xl font-bold">Pace University</h3>
                    <p className="text-indigo-700 font-semibold">MS in Data Science</p>
                    <p className="text-gray-500">Expected May 2026</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg shadow-lg flex flex-col items-center text-center">
                    <img src="NIT_logo.jpg" alt="NIT Srinagar Logo" className="h-20 mb-4" />
                    <h3 className="text-xl font-bold">National Institute of Technology Srinagar</h3>
                    <p className="text-indigo-700 font-semibold">B.Tech in Information Technology</p>
                    <p className="text-gray-500">Graduated July 2022</p>
                </div>
            </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
            <div className="section-title-wrapper">
                <h2 className="section-title"><i className="fas fa-paper-plane mr-3"></i> Get In Touch</h2>
            </div>
            <div className="max-w-2xl mx-auto text-center">
                <p className="text-lg mb-8">I'm actively looking for new opportunities and collaborations. Whether you have a question or just want to say hi, my inbox is always open. I'll get back to you as soon as possible!</p>
                <a href="mailto:burhanlatiefdar@gmail.com" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-lg text-lg">
                    Say Hello <i className="fas fa-envelope-open-text ml-2"></i>
                </a>
            </div>
        </div>
      </section>
    </>
  );
};
export default Portfolio;