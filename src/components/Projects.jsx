import { useEffect } from 'react';
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard.jsx';
import AOS from 'aos';

function Projects() {
  useEffect(() => {
    AOS.init();
  }, [])

  return (
    <section className="py-10 px-6 bg-white dark:bg-slate-950" id='projects'>
      <div className="">
        <div className="transition-all">
          <h2 data-aos="fade-down" data-aos-offset="200" className='text-4xl mt-5 sm:mt-0 font-bold mb-12 text-center'>Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-15 lg:gap-8">
            {
              projects.map((project) => <ProjectCard key={project.id} project={project} />)
            }
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
