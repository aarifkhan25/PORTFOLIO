import { useEffect } from 'react';
import AOS from 'aos';
import { skills } from '../data/skills'

function Skills() {
  useEffect(() => {
    AOS.init();
  }, [])

  return (
    <section className="py-10 px-2 bg-gray-50 dark:bg-slate-900">
      <div className="">
        <div className="transition-all">
          <h2 data-aos="fade-up" data-aos-anchor-placement="top-center" className='text-4xl font-bold mb-12 mt-5 sm:mt-0 text-center'>Skills</h2>
          <div className="grid grid-cols-2 justify-center items-center md:grid-cols-4 lg:grid-cols-5 md:gap-10">
            {
              skills.map((skill, index) => {
                return <div data-aos='zoom-out' data-aos-delay='800' className="flex flex-col justify-center items-center h-50 w-50 gap-2" key={index}>
                  <img src={skill.logo} alt="" className='w-25 h-25 hover:w-30 hover:h-30' />
                  <p className='text-gray-500 dark:text-slate-300 font-semibold hover:text-gray-700 dark:hover:text-white'>{skill.name}</p>
                </div>
              })
            }
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills