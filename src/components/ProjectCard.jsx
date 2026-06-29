import { useEffect } from 'react';
import AOS from 'aos';
import { FaGithub } from "react-icons/fa6";
import { RiArrowRightUpBoxLine } from "react-icons/ri";

function ProjectCard({ project }) {
  const { image, title, demo, description, github, tech } = project;

  useEffect(() => {
    AOS.init();
  }, [])

  return (
    <div data-aos="flip-left" data-aos-easing="ease-out-cubic" data-aos-duration="1000" className='group bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:translate-y-1 flex flex-col h-full'>
      <div className="h-45 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center">
        <img className='h-full w-full' src={image} alt="" />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-[16px] font-semibold mb-2 group-hover:text-gray-600 dark:group-hover:text-slate-200 transition-colors">{title}</h3>
        <p className="text-gray-600 dark:text-slate-300 mb-4 text-[14px] leading-relaxed flex-grow">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">{tech.map((tech, techIndex) => (<span key={techIndex} className='px-2 py-1 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-slate-200 rounded-full hover:text-black dark:hover:text-white text-xs hover:font-semibold'>{tech}</span>))}</div>
        <div className="flex space-x-4 mt-auto"><a href={github} target='blank' className="flex items-center text-gray-600 dark:text-slate-300 hover:text-black dark:hover:text-white transition-colors text-sm hover:font-semibold"><FaGithub className='w-4 h-4 mr-1' />Code</a>
          <a href={demo} target='blank' className="flex items-center text-gray-600 dark:text-slate-300 hover:text-black dark:hover:text-white transition-colors text-sm hover:font-semibold"><RiArrowRightUpBoxLine className='w-4 h-4 mr-1' />Demo</a></div>
      </div>
    </div>
  )
}

export default ProjectCard
