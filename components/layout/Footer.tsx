export function Footer() {
  return (
    <footer className='bg-dark-950 border-t border-white/5 py-10'>
      <div className='container-max px-4 sm:px-6 lg:px-8
                      flex flex-col md:flex-row items-center justify-between gap-4'>
        <div>
          <span className='font-mono font-bold gradient-text text-lg'>AG</span>
          <span className='text-white/30 text-sm ml-2'>/ Frontend & Full-Stack Developer</span>
        </div>
        <p className='text-white/30 text-sm'>
          © {new Date().getFullYear()} Alina Gordiy. Built with Next.js & Three.js
        </p>
        <div className='flex gap-4'>
          <a href='https://github.com/linaua' target='_blank'
             className='text-white/40 hover:text-white transition-colors text-sm'>
             GitHub
          </a>
          <a href='https://www.linkedin.com/in/alina-g-19b4b0397?utm_source=share_via&utm_content=profile&utm_medium=member_ios' target='_blank'
             className='text-white/40 hover:text-white transition-colors text-sm'>
             LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
