import { useEffect } from 'react'
import { FiLinkedin } from "react-icons/fi";
import { FiGithub } from "react-icons/fi";
import { SiGmail } from "react-icons/si";
import { IoCodeSlash } from "react-icons/io5";
import { FcSmartphoneTablet, FcLineChart } from "react-icons/fc";
import AOS from 'aos';

function About() {
  const features = [{ icon: <IoCodeSlash className="w-8 h-8 mb-4" />, title: 'Clean Code', desc: 'Writing maintainable, scalable code following best practices' },
  { icon: <FcSmartphoneTablet className="w-8 h-8 mb-4" />, title: 'Responsive Design', desc: 'Creating websites that look great on all devices' },
  { icon: <FcLineChart className="w-8 h-8 mb-4" />, title: 'Performance Optimization', desc: 'Ensuring fast load times and smooth interactions' }
  ]

  useEffect(() => {
    AOS.init();
  }, [])

  return (
    <section className="py-16 px-6 bg-gray-50 dark:bg-slate-900" id='about'>
      <div className="w-full">
        <div className="transition-all duration-1000 delay-200">
          <h2 data-aos="fade-up-down" data-aos-offset="200" className="text-4xl font-bold mt-5 sm:mt-0 mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-10 md:gap-5 lg:gap-12 items-center">
            <div data-aos="fade-up-right" data-aos-delay='600'>
              <h1 className='md:text-[19px] lg:text-xl font-bold'>Internship</h1>
              <p className="text-gray-700 dark:text-slate-300 md:text-[15.5px] lg:text-[16px] mb-4">• Complete 6 Month Internship training from <span className='font-semibold'>Ypsilon IT Solutions</span>, Indore.,<br /> With a primary focus on React.js development. Worked on building dynamic and responsive web applications, implementing reusable components, optimizing performance, and integrating APIs.</p>
              <p className='text-gray-700 dark:text-slate-300 md:text-[15.5px] lg:text-[16px] mb-4'>• Work 2 Month As React JS Trainee In Mxpertz Infolabs Old Palasia Indore.</p>
              <h2 className='md:text-[19px] lg:text-xl font-bold'>Education</h2>
              <p className="md:text-[15.5px] lg:text-[16px] text-gray-700 dark:text-slate-300 mb-4">Compete B-tech from Shri Dadaji institute technology and Science Khandwa in Data Science Stream.</p>
              <div className="flex space-x-4">
                <FiGithub className='w-6 h-6 text-gray-600 dark:text-slate-300 hover:text-black dark:hover:text-white cursor-pointer transition-colors' title='GitHub' />
                <FiLinkedin className='w-6 h-6 text-gray-600 dark:text-slate-300 hover:text-blue-600 cursor-pointer transition-colors' title='LinkedIn' />
                <SiGmail className='w-6 h-6 text-gray-600 dark:text-slate-300 hover:text-red-500 cursor-pointer transition-colors' title='Mail' />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-3 lg:gap-6">{
              features.map((feature, index) => {
                return <div key={index} data-aos='zoom-out' data-aos-delay='1000' className="bg-white dark:bg-slate-800 p-5 md:p-3 lg:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600 hover:bg-gray-100 dark:hover:bg-slate-700">{feature.icon}
                  <h3 className="font-semibold mb-2">{feature.title}</h3><p className="text-sm text-gray-600 dark:text-slate-300">{feature.desc}</p></div>
              })
            }</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
