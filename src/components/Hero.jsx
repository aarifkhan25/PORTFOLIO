import React, { useEffect, useState } from 'react'
import { FaArrowDown, FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { MdAttachEmail } from "react-icons/md";
import { heroData } from '../data/heroData.js';
import AOS from 'aos';
import About from './About.jsx';
import Projects from './Projects.jsx';
import Contact from './Contact.jsx';
import Skills from './Skills.jsx';

function Hero() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const { roles } = heroData

  useEffect(() => {
    const currentRole = roles[currentTextIndex];
    if (!isDeleting) {
      if (currentText.length < currentRole.length) {
        const timeout = setTimeout(() => {
          setCurrentText(currentRole.slice(0, currentText.length + 1))
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setIsDeleting(true)
          setTypingSpeed(100)
        }, 1000)
        return () => clearTimeout(timeout);
      }
    } else {
      if (currentText.length > 0) {
        const timeout = setTimeout(() => {
          setCurrentText(currentRole.slice(0, currentText.length - 1))
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        setIsDeleting(false)
        setCurrentTextIndex((prevIndex) => (prevIndex + 1) % roles.length)
        setTypingSpeed(150)
      }
    }
  }, [currentText, isDeleting, roles, currentTextIndex, typingSpeed]);

  const scrollToAbout = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  }

  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-gray-100 pt-20 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full opacity-10 blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-400 to-blue-600 rounded-full opacity-10 blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-pink-400 to-orange-600 rounded-full opacity-5 blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:50px_50px] dark:bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)]"></div>

        <div className="relative z-10 px-6 text-center h-full flex flex-col justify-center">
          <div className="transition-all duration-1000">
            <div data-aos="zoom-in-down" data-aos-delay="400">
              <div className="mb-4"><span className="inline-block px-4 py-2 bg-black dark:bg-white text-white dark:text-slate-900 rounded-full text-sm font-medium">{heroData.greeting}</span></div>
              <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent dark:from-white dark:via-slate-200 dark:to-slate-400">{heroData.name}</h1>
            </div>

            <div data-aos="fade-right" data-aos-delay="600" className="h-12 md:h-16 mb-6 flex items-center justify-center">
              <h2 className="text-2xl md:text-4xl font-semibold text-gray-700 dark:text-slate-300">I'm a{' '} <span className="relative"><span className="text-blue-600 font-bold">{currentText} <span className="animate-pulse"></span></span><span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-600"></span></span></h2>
            </div>

            <p data-aos="fade-down" data-aos-easing="linear" data-aos-duration="600" className="text-base md:text-lg text-gray-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">{heroData.description}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">{heroData.ctaButton.map((button, index) => (<button onClick={button.variant === 'primary' ? scrollToProjects : scrollToContact} data-aos={button.variant === 'primary' ? 'fade-left' : 'fade-right'} data-aos-delay="1000" key={index} href={button.href} className={`cursor-pointer group relative px-5 py-2.5 rounded-lg transition-all duration-300 font-medium text-sm ${button.variant === 'primary' ? 'bg-black text-white shadow-lg hover:shadow-xl hover:bg-gray-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200' : 'border-2 border-black text-black hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-slate-900'}`}>{button.variant === 'primary' && (<div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg opacity-0 group-hover:opacity-100 duration-300"></div>)}<span className={button.variant === 'primary' ? 'relative z-10' : ''}>{button.text}</span></button>))}</div>

            <div className='flex justify-center space-x-6 mb-8'>{heroData.socialLinks.map((social, index) => {
              const Icons = social.icon === 'GitHub' ? <FaGithub className='h-5 w-5' title='View GitHub Profile' /> : social.icon === 'LinkedIn' ? <FaLinkedin className='h-5 w-5' title='View LinkedIn Profile' /> : <MdAttachEmail className='h-5 w-5' title='Send Email' />;
              return (<a data-aos='zoom-in' data-aos-delay='1500' key={index} href={social.url} className='group p-3 bg-white dark:bg-slate-800 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-110 hover:translate-y-1'>{<span className='text-gray-700 dark:text-slate-300 group-hover:text-black dark:group-hover:text-white transition-colors'>{Icons}</span>}</a>)
            })}</div>

            <div data-aos="fade-up" data-aos-anchor-placement="center-bottom" data-aos-delay='1500' className='animate-bounce flex justify-end'><button onClick={scrollToAbout} className='group text-gray-600 dark:text-slate-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer'><FaArrowDown className='w-6 h-6 group-hover:transform group-hover:translate-y-1 transition-transform' /></button></div>
          </div>
        </div>

        <div className='absolute top-20 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-60 animate-bounce delay-1000'></div>
        <div className='absolute top-30 left-200 w-3 h-3 bg-orange-400 rounded-full opacity-60 animate-bounce delay-1500'></div>
        <div className='absolute top-60 left-260 w-6 h-6 bg-gray-400 rounded-full opacity-60 animate-bounce delay-2500'></div>
        <div className='absolute top-40 left-60 w-5 h-5 bg-black dark:bg-white rounded-full opacity-60 animate-bounce delay-1150'></div>
        <div className='absolute top-110 left-100 w-3 h-3 bg-red-400 rounded-full opacity-60 animate-bounce delay-2200'></div>
        <div className='absolute top-120 left-290 w-6 h-6 bg-green-600 rounded-full opacity-60 animate-bounce delay-1870'></div>
        <div className='absolute top-120 left-50 w-4 h-4 bg-purple-500 rounded-full opacity-60 animate-bounce'></div>
        <div className='absolute top-130 left-210 w-3 h-3 bg-yellow-300 rounded-full opacity-60 animate-bounce delay-2600'></div>
      </section>

      <About />
      <Projects />
      <Skills />
      <Contact />
    </>
  )
}

export default Hero;
