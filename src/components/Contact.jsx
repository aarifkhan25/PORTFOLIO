import { useEffect } from 'react';
import AOS from 'aos';
import { LuLinkedin } from "react-icons/lu";
import { FiGithub } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";
import { contactLinks } from '../data/contact.js'

function Contact() {
  useEffect(() => {
    AOS.init();
  }, [])

  return (
    <section className="py-16 px-6 bg-white dark:bg-slate-950" id='contact'>
      <div className="max-w-4xl mx-auto text-center">
        <div className="">
          <h2 className="text-4xl font-bold mb-8 mt-5 sm:mt-0">Hire Me</h2>
          <p className="text-xl text-gray-600 dark:text-slate-300 mb-12 max-w-2xl mx-auto">I'm always interested in new opportunities. Feel free to reach me.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8"><a href={contactLinks[0].href} className={`flex items-center justify-center w-full sm:w-auto ${contactLinks[0].className}`}><MdOutlineEmail className='w-6 h-6 mr-1' /><span>{contactLinks[0].label}</span></a>
            <div className="flex gap-4 sm:gap-8">
              <a href={contactLinks[1].href} className={`flex items-center justify-center flex-1 sm:flex-none ${contactLinks[1].className}`}> <FiGithub className='w-5 h-5 mr-0.5' />{contactLinks[1].label}</a>
              <a href={contactLinks[2].href} className={`flex items-center justify-center flex-1 sm:flex-none ${contactLinks[2].className}`}> <LuLinkedin className='w-5 h-5 mr-0.5' />{contactLinks[2].label}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact