import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sun, Moon, Shield, Terminal, Mail, ExternalLink, 
  Server, Cpu, Network, Briefcase, Award, CheckCircle2, Info,
  ChevronRight, Database, Layout, ShieldCheck, MailWarning, Globe, Layers,
  Code
} from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
import heroImage from './assets/picture_d.jpeg';

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Animation variants
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
  };

  const menuVariants = {
    closed: { opacity: 0, x: "100%" },
    open: { opacity: 1, x: 0 }
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-cyan-500/30 overflow-x-hidden`}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-[100] glass backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <Shield className="w-8 h-8 text-blue-600 dark:text-cyan-500" />
            <span className="font-bold text-xl tracking-tight">ADENIYI<span className="text-blue-600 dark:text-cyan-500">.</span>SOC</span>
          </motion.div>

          <div className="flex items-center space-x-4">
            <ul className="hidden md:flex space-x-8 text-sm font-medium">
              <li><a href="#about" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">Skills</a></li>
              <li><a href="#projects" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">Contact</a></li>
            </ul>
            
            <div className="flex items-center space-x-2">
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 ring-offset-2 focus:ring-2 ring-blue-500 transition-all"
                aria-label="Toggle Theme"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button 
                onClick={toggleMenu}
                className="md:hidden p-2 text-slate-800 dark:text-slate-100"
                aria-label="Toggle Menu"
              >
                {isMenuOpen ? <Shield className="w-6 h-6 rotate-45" /> : <Layers className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 top-16 bg-white dark:bg-[#0a0e1a] z-50 md:hidden flex flex-col items-center justify-center space-y-8 text-2xl font-bold"
            >
              <a href="#about" onClick={toggleMenu} className="hover:text-blue-600 dark:hover:text-cyan-400">About</a>
              <a href="#skills" onClick={toggleMenu} className="hover:text-blue-600 dark:hover:text-cyan-400">Skills</a>
              <a href="#projects" onClick={toggleMenu} className="hover:text-blue-600 dark:hover:text-cyan-400">Projects</a>
              <a href="#contact" onClick={toggleMenu} className="hover:text-blue-600 dark:hover:text-cyan-400">Contact</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden py-20">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 dark:bg-cyan-500/5 rounded-full blur-[100px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 dark:bg-blue-500/5 rounded-full blur-[100px]" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                Pelumi Emmanuel <br />
                <span className="text-gradient">Adeniyi</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-xl leading-relaxed">
                Computer Scientist | Developer | Cybersecurity Analyst. 
                Graduated in the top 2% of class, specializing in SOC operations and secure infrastructure development.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#projects" className="cyber-button text-center">View Projects</a>
                <a href="#contact" className="px-6 py-3 rounded-lg font-bold border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-center">Get in Touch</a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              <div className="relative aspect-square md:aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 shadow-2xl">
                <img 
                  src={heroImage} 
                  alt="Pelumi Emmanuel Adeniyi" 
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="section-title">About Me</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                className="md:col-span-2 space-y-6"
              >
                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                  I am a passionate Computer Scientist and Cybersecurity Analyst with a track record of academic excellence, graduating in the <span className="font-bold text-blue-600 dark:text-cyan-400">top 2% of my class</span>. My approach combines the technical rigor of software development with the defensive mindset of a SOC Analyst.
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                  I specialize in building secure environments, monitoring network traffic for indicators of compromise, and developing applications that solve security visibility challenges. My background in computer science allows me to understand the "how" behind systems, making my defensive strategies more effective.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="p-4 rounded-xl glass">
                    <h4 className="font-bold text-2xl text-blue-600 dark:text-cyan-500 mb-1">Top 2%</h4>
                    <p className="text-sm text-slate-500 uppercase tracking-wider">Academic Rank</p>
                  </div>
                  <div className="p-4 rounded-xl glass">
                    <h4 className="font-bold text-2xl text-blue-600 dark:text-cyan-500 mb-1">Full-Stack</h4>
                    <p className="text-sm text-slate-500 uppercase tracking-wider">Development Focus</p>
                  </div>
                </div>
              </motion.div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-bold mb-4">Certifications</h3>
                {[
                    "Bsc Computer Science",
                    "API Security Fundamentals (APISEC)",
                    "IT Support Technical Skills (Jobskillshare)",
                    "Networking Basics (CISCO)",
                    "Cybersecurity Beginner (CISCO)",
                    "TestOut PC PRO",
                    "CompTIA A+ (Ongoing)"
                ].map((cert, i) => (
                  <motion.div 
                    key={i}
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: 20 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center space-x-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  >
                    <Award className="w-5 h-5 text-blue-500 dark:text-cyan-500 flex-shrink-0" />
                    <span className="text-sm font-medium">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-24">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="section-title">Technical Expertise</h2>
            
            <div className="grid lg:grid-cols-2 gap-12">
              {/* SOC & Cyber Skills */}
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -30 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <ShieldCheck className="w-8 h-8 text-blue-600 dark:text-cyan-500" />
                  <h3 className="text-2xl font-bold">Cybersecurity & SOC Operations</h3>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { name: 'Splunk (SIEM)', level: 90 },
                    { name: 'Kali Linux', level: 85 },
                    { name: 'Wireshark', level: 80 },
                    { name: 'Sysmon', level: 85 },
                    { name: 'Windows Security Logs', level: 90 },
                    { name: 'Incident Response', level: 85 },
                    { name: 'MERN Stack Security', level: 80 },
                    { name: 'Network Analysis', level: 88 }
                  ].map((skill, i) => (
                    <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500/50 dark:hover:border-cyan-500/50 transition-all group">
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{skill.name}</span>
                        <span className="text-blue-500 dark:text-cyan-500 text-xs font-mono">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                          whileInView={{ width: `${skill.level}%` }}
                          initial={{ width: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-blue-600 to-blue-400 dark:from-cyan-500 dark:to-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* IT Support Skills */}
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: 30 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <Terminal className="w-8 h-8 text-blue-600 dark:text-cyan-500" />
                  <h3 className="text-2xl font-bold">IT Support & Infrastructure</h3>
                </div>
                
                <div className="grid gap-6">
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Networking & OS</h4>
                    <div className="flex flex-wrap gap-2">
                      {['LAN/WAN', 'Wi-Fi', 'TCP/IP', 'DHCP', 'DNS', 'Windows 10/11', 'Server 2016/2019', 'Linux OS'].map(item => (
                        <span key={item} className="px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-sm font-medium text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Enterprise Management</h4>
                    <div className="space-y-3">
                      {[
                        { title: 'Active Directory', desc: 'User management & permissions implementation.' },
                        { title: 'Office 365', desc: 'Enterprise email and user account management.' },
                        { title: 'Azure AD', desc: 'Endpoint management and cloud identity.' },
                        { title: 'ServiceNow', desc: 'Ticketing and incident workflow management.' }
                      ].map((skill, i) => (
                        <div key={i} className="flex space-x-4">
                          <CheckCircle2 className="w-5 h-5 text-blue-500 dark:text-cyan-500 mt-1 flex-shrink-0" />
                          <div>
                            <p className="font-bold text-slate-700 dark:text-slate-200 leading-none mb-1">{skill.title}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{skill.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Collaboration Tools</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Zoom Remote', 'Teams', 'Webex', 'Technical Documentation'].map(item => (
                        <span key={item} className="px-3 py-1 rounded-full bg-blue-500/5 dark:bg-cyan-500/5 text-blue-600 dark:text-cyan-400 text-xs font-semibold border border-blue-200/50 dark:border-cyan-500/20">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="section-title">Core Projects</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* HomeSOC Lab */}
              <ProjectCard 
                title="HomeSOC Lab"
                subtitle="SOC Attack Simulation Project"
                description="Designed and deployed a full-scale SOC lab environment for attack simulation and monitoring."
                tags={['Kali Linux', 'Windows VM', 'Splunk SIEM', 'Sysmon', 'Wireshark']}
                link="https://homesoc.netlify.app/"
                icon={<Server className="w-10 h-10" />}
                features={['Nmap Recon', 'Brute Force Detection', 'C2 Monitoring', 'Lateral Movement Analysis']}
              />

              {/* SOC Incident Tracker */}
              <ProjectCard 
                title="SOC Incident Response Tracker"
                subtitle="Full-Stack workflow Application"
                description="A MERN stack application built to track security incidents and manage SOC workflows effectively."
                tags={['MongoDB', 'Express.js', 'React', 'Node.js']}
                link="https://response-tracker-application.netlify.app/"
                icon={<Layers className="w-10 h-10" />}
                features={['Incident Lifecycle Tracking', 'Workflow Visualization', 'Response Metrics', 'User Authentication']}
              />

              {/* Email Phishing Analysis */}
              <ProjectCard 
                title="Email Phishing Analysis"
                subtitle="Cybersecurity Forensics Project"
                description="Advanced analysis of phishing campaigns, detailing attacker behavior and social engineering tactics."
                tags={['Header Analysis', 'Forensics', 'Social Engineering', 'Security Analysis']}
                link="https://emailphishinganalysis.netlify.app/"
                icon={<MailWarning className="w-10 h-10" />}
                features={['Detecting Malicious Links', 'Email Header Inspection', 'Behavioral Clustering', 'Mitigation Strategies']}
              />
            </div>
          </div>
        </section>

        {/* Lab Architecture Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="section-title">HomeSOC Lab Architecture</h2>
            
            <div className="mt-20 relative p-6 md:p-16 rounded-3xl glass dark:bg-[#0f1629] overflow-x-auto scrollbar-hide">
              <div className="md:hidden flex justify-center mb-6">
                <div className="px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase tracking-widest flex items-center animate-pulse">
                  <ChevronRight className="w-3 h-3 mr-1" />
                  Swipe to Explore Lab
                </div>
              </div>
              <div className="min-w-[1200px] flex justify-start gap-20 md:gap-32 items-center relative py-10 px-10">
                {/* Connection Lines Background */}
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0" />
                
                {/* Node 1: Attacker */}
                <ArchitectureNode 
                  icon={<Terminal className="w-8 h-8" />}
                  label="Kali Linux"
                  sub="Attacker Machine"
                  color="text-red-500"
                  borderColor="border-red-500/30"
                  bgColor="bg-red-500/10"
                />

                <Arrow />

                {/* Node 2: Target */}
                <ArchitectureNode 
                  icon={<Cpu className="w-8 h-8" />}
                  label="Windows VM"
                  sub="Target / Active Directory"
                  color="text-blue-500"
                  borderColor="border-blue-500/30"
                  bgColor="bg-blue-500/10"
                />

                <Arrow />

                {/* Node 3: Sysmon/Forwarder */}
                <ArchitectureNode 
                  icon={<ShieldCheck className="w-8 h-8" />}
                  label="Sysmon + Splunk Forwarder"
                  sub="Telemetry Generation"
                  color="text-cyan-500"
                  borderColor="border-cyan-500/30"
                  bgColor="bg-cyan-500/10"
                />

                <Arrow />

                {/* Node 4: SIEM */}
                <ArchitectureNode 
                  icon={<Layout className="w-8 h-8" />}
                  label="Splunk SIEM Server"
                  sub="Analysis & Dashboarding"
                  color="text-green-500"
                  borderColor="border-green-500/30"
                  bgColor="bg-green-500/10"
                />
              </div>

              {/* Packet Sniffing Overlay */}
              <div className="mt-20 flex justify-center">
                <div className="px-6 py-3 rounded-full border border-dashed border-cyan-500/50 bg-cyan-500/5 flex items-center space-x-3">
                  <Network className="w-5 h-5 text-cyan-500 animate-pulse" />
                  <span className="text-sm font-mono text-cyan-500 uppercase tracking-widest">Wireshark Packet Analysis Across Network</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-slate-900 text-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                  I'm always open to discussing new opportunities, security research collaboration, or technical IT challenges.
                </p>
                
                <div className="space-y-6">
                  <ContactItem 
                    icon={<Mail className="w-6 h-6" />} 
                    label="Email" 
                    value="pelumiadeniyi97@gmail.com" 
                    link="mailto:pelumiadeniyi97@gmail.com"
                  />
                  <ContactItem 
                    icon={<LinkedinIcon className="w-6 h-6" />} 
                    label="LinkedIn" 
                    value="pelumi-adeniyi-b35594238" 
                    link="https://linkedin.com/in/pelumi-adeniyi-b35594238"
                  />
                  <ContactItem 
                    icon={<GithubIcon className="w-6 h-6" />} 
                    label="GitHub" 
                    value="toughie-22" 
                    link="https://github.com/toughie-22/HomeSOC-Lab-Portfolio"
                  />
                </div>
              </div>
            </div>
            
            <div className="mt-24 pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
              <p>© {new Date().getFullYear()} Pelumi Emmanuel Adeniyi. All rights reserved.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

/* Sub-components */

const ProjectCard = ({ title, subtitle, description, tags, link, icon, features }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group relative p-8 rounded-2xl glass hover:shadow-2xl transition-all h-full flex flex-col"
  >
    <div className="mb-6 p-4 rounded-xl inline-block bg-blue-500/10 dark:bg-cyan-500/10 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-cyan-500 transition-all">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">{title}</h3>
    <p className="text-xs font-bold text-blue-500/70 dark:text-cyan-500/70 uppercase tracking-widest mb-4">{subtitle}</p>
    <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm flex-grow leading-relaxed">{description}</p>
    
    <div className="mb-6 space-y-2">
      {features.map((feature, i) => (
        <div key={i} className="flex items-center text-xs text-slate-500 dark:text-slate-400">
          <ChevronRight className="w-3 h-3 mr-1 text-blue-500" />
          {feature}
        </div>
      ))}
    </div>

    <div className="flex flex-wrap gap-2 mb-6">
      {tags.map(tag => (
        <span key={tag} className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">
          {tag}
        </span>
      ))}
    </div>

    <a 
      href={link} 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex items-center space-x-2 text-sm font-bold text-blue-600 dark:text-cyan-500 group-hover:underline"
    >
      <span>Live Link</span>
      <ExternalLink className="w-4 h-4" />
    </a>
  </motion.div>
);

const ArchitectureNode = ({ icon, label, sub, color, borderColor, bgColor }) => (
  <div className="relative z-10 flex flex-col items-center group">
    <div className={`p-6 rounded-2xl border ${borderColor} ${bgColor} ${color} shadow-lg transition-transform hover:scale-110 cursor-pointer`}>
      {icon}
    </div>
    <div className="mt-4 text-center w-48">
      <p className="font-bold leading-tight mb-1">{label}</p>
      <p className="text-[10px] text-slate-500 uppercase tracking-widest">{sub}</p>
    </div>
  </div>
);

const Arrow = () => (
  <div className="hidden md:flex flex-col items-center z-0">
    <motion.div 
      animate={{ x: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
      className="w-20 h-[2px] bg-blue-400 dark:bg-cyan-500/50"
    />
  </div>
);

const ContactItem = ({ icon, label, value, link }) => {
  const content = (
    <>
      <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-cyan-500 group-hover:bg-cyan-500 group-hover:text-white transition-all">
        {icon}
      </div>
      <div>
        <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </>
  );

  if (link) {
    return (
      <a 
        href={link} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="flex items-center space-x-4 group p-2 rounded-xl hover:bg-white/5 transition-all cursor-pointer"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex items-center space-x-4 p-2">
      {content}
    </div>
  );
};

export default App;
