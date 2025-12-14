import whatsapp from '../assets/socials/whatsapp.png'
import github from '../assets/socials/github.png'
import twitter from '../assets/socials/twitter.png'
import linkedin from '../assets/socials/linkedin.png'


const Footer = () => {
  return (
  <section className='md:max-w-[1550px] mx-auto bg-black md:rounded-lg mt-25 mb-4'>
     <div className='py-10 md:px-12 px-6 flex flex-col gap-5'>
      <div className='md:max-w-[800px] mx-auto text-center pb-5 border-b border-gray-200'>
         <p className='md:text-[80px] text-[35px] font-[700] text-white'>iBuild & iDevelop</p>
      </div>
      {/* social media links */}
      <div className='md:max-w-[600px] mx-auto text-center py-4 px-5 bg-white rounded-lg'>
         <div className='flex flex-row gap-10 justify-center'>
         <a href="https://github.com/Agent-0070" className='text-white'>
          <img src={github} alt='icon' className=' md:w-15 md:h-15 h-10 w-10 object-contain' />
         </a>
         <a href="https://x.com/kingdrake0" className='text-wh'>
          <img src={twitter} alt='icon' className=' md:w-15 md:h-15 h-10 w-10 object-contain' />
         </a>
         <a href="https://www.linkedin.com/in/timothy-idowu-536aa33a0" className='text-white'>
          <img src={linkedin} alt='icon' className=' md:w-15 md:h-15  h-10 w-10object-contain' />
         </a>
         <a
          href="https://wa.me/2349028495703"
          target="_blank"
          rel="noopener noreferrer"
          className='text-white'
         >
          <img src={whatsapp} alt='icon' className=' md:w-15 md:h-15 h-10 w-10 object-contain' />
         </a>
      </div>
      </div>
     </div>
  </section>
  );
};

export default Footer;
