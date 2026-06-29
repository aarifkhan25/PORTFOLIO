import Ai_Resume_Builder from '/project/Ai-Resume-Builder.png'
import Task_Management from '/project/Task-Management.png'
import Ai_Code_Skeleton_Generator from '/project/Ai-Code-Skeleton-Generator.png'
import HireTopCoder from '/project/HireTopCoder.png';
export const projects = [
  {
      id:1,
      image:HireTopCoder,
      title:'Hire Top Coder',
      description:'HireTopCoder is the curated marketplace to discover, explore and hire elite digital experts in 24 hours.',
     tech:['Next Js','Tailwind Css', 'Framer Motion'],
     github:'https://github.com/aarifkhan25/hire-top-coder',
     demo:"https://hire-top-coder.vercel.app/"
    },
   {
    id:2,
    title:'AI Resume Builder',
    image:Ai_Resume_Builder,
    description:'Created an intelligent resume builder for freshers using React, Tailwind CSS, and The Gemini API for smart content generation.Integrated Clerk for secure authentication, providing a seamless and personalized resume creation experience.',
   tech:['React Js','Gemini API',  'Clerk'],
   github:'https://github.com/aarifkhan25/Ai-Resume-Builder',
   demo:"https://ai-resume-builder123.netlify.app/"
  },
 
  {
    id:3,
    image:Task_Management,
    title:'Task Management System',
    description:'Implemented a login page, tasks manage by Users,add tasks, edit, delete, update and restore our tasks . Ensured a user-friendly interface for efficient task management.',
   tech:['React','React icons', 'Tailwind CSS'],
   github:'https://github.com/aarifkhan25',
   demo:"https://tasks-managementt-app.netlify.app/"
  },
   {
    id:4,
    image:Ai_Code_Skeleton_Generator,
    title:'AI Code Skeleton Generator',
    description:'AI Skeleton Generator uses the Gemini API to instantly create React.js skeleton UI layouts It features an integrated Monaco Editor for real-time code refining and seamless live previews.',
   tech:['React','monaco-editor', 'Gemini API'],
   github:'https://github.com/aarifkhan25/AI-Code-Skeleton-Generator',
   demo:"https://ai-code-skeleten-generator.netlify.app/"
  },
  
 ,
  
]