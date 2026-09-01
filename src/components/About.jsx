import stackImage from '../assets/about/vivek-avatar.jpg';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const AwsIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#FF9900" d="M36.4 66.7c0 1.6.2 2.9.5 3.8.3.9.7 2 1.3 3.1.2.3.3.6.3.9 0 .4-.2.8-.7 1.2l-2.4 1.6c-.3.2-.6.3-.9.3-.4 0-.7-.2-1.1-.5-.5-.6-.9-1.2-1.3-1.8-.3-.6-.7-1.3-1.1-2.2-2.8 3.3-6.3 5-10.5 5-3 0-5.4-.9-7.1-2.6-1.7-1.7-2.6-4-2.6-6.9 0-3 1.1-5.5 3.2-7.3 2.1-1.8 5-2.8 8.6-2.8 1.2 0 2.4.1 3.7.3 1.3.2 2.6.4 4 .8v-2.6c0-2.8-.6-4.7-1.7-5.9-1.2-1.2-3.1-1.7-5.9-1.7-1.3 0-2.6.2-3.9.5-1.3.3-2.6.7-3.9 1.2-.6.3-1 .4-1.3.5-.3.1-.5.1-.6.1-.5 0-.8-.4-.8-1.1v-1.8c0-.6.1-1 .2-1.2.1-.3.4-.5.8-.8 1.3-.7 2.9-1.2 4.7-1.6 1.8-.5 3.8-.7 5.9-.7 4.5 0 7.7 1 9.8 3.1 2 2 3 5.1 3 9.3v12.3zm-14.5 5.4c1.2 0 2.4-.2 3.7-.6 1.3-.4 2.5-1.2 3.5-2.3.6-.7 1.1-1.5 1.3-2.4.2-.9.4-2 .4-3.3v-1.6c-1-.3-2.1-.5-3.2-.6-1.1-.1-2.2-.2-3.3-.2-2.4 0-4.1.5-5.3 1.4-1.2.9-1.8 2.3-1.8 4.1 0 1.7.4 3 1.3 3.9.9.8 2.1 1.3 3.6 1.3zm28.6 3.9c-.6 0-1-.1-1.3-.3-.3-.2-.5-.6-.7-1.3l-7.8-25.6c-.2-.7-.3-1.1-.3-1.4 0-.5.3-.8.8-.8h3.2c.6 0 1 .1 1.3.3.3.2.5.6.6 1.3l5.6 22 5.2-22c.1-.6.3-1 .6-1.3.3-.2.7-.3 1.3-.3h2.6c.6 0 1 .1 1.3.3.3.2.6.6.6 1.3l5.3 22.3 5.7-22.3c.2-.6.4-1 .6-1.3.3-.2.7-.3 1.3-.3h3.1c.5 0 .8.3.8.8 0 .1 0 .3-.1.5-.1.2-.1.4-.2.7l-8 25.6c-.2.7-.4 1.1-.7 1.3-.3.2-.7.3-1.3.3h-2.8c-.6 0-1-.1-1.3-.4-.3-.3-.6-.6-.7-1.3l-5.1-21.4-5.2 21.3c-.1.6-.4 1-.7 1.3-.3.3-.7.4-1.3.4h-2.7zm45.8.9c-2 0-4-.2-5.9-.7-1.9-.5-3.4-1-4.4-1.6-.6-.3-1-.7-1.1-1-.1-.3-.2-.7-.2-1v-1.9c0-.7.3-1.1.8-1.1.2 0 .4 0 .6.1.2.1.5.2.8.4 1.1.5 2.3.9 3.6 1.2 1.3.3 2.6.4 3.9.4 2.1 0 3.6-.4 4.7-1.1 1.1-.7 1.7-1.7 1.7-3 0-.9-.3-1.6-.9-2.2-.6-.6-1.7-1.1-3.3-1.6l-4.7-1.5c-2.4-.7-4.1-1.8-5.2-3.2-1.1-1.4-1.6-2.9-1.6-4.6 0-1.3.3-2.5 1-3.5.6-1 1.5-1.9 2.5-2.5 1-.7 2.2-1.2 3.6-1.6 1.4-.3 2.8-.5 4.3-.5.7 0 1.5 0 2.2.1.8.1 1.5.3 2.1.4.7.2 1.3.3 1.9.5.6.2 1 .4 1.3.6.5.3.9.6 1.1.9.2.3.3.6.3 1.1v1.7c0 .7-.3 1.1-.8 1.1-.3 0-.7-.1-1.2-.4-1.8-.9-3.9-1.3-6.2-1.3-1.9 0-3.4.3-4.4 1-1 .6-1.5 1.6-1.5 2.9 0 .9.3 1.6 1 2.2.7.6 1.9 1.2 3.7 1.7l4.6 1.5c2.4.7 4 1.7 5 3 1 1.3 1.5 2.8 1.5 4.5 0 1.4-.3 2.6-.9 3.7-.6 1.1-1.4 2-2.5 2.7-1 .7-2.3 1.2-3.7 1.6-1.5.4-3.1.5-4.8.5z"/>
      <path fill="#252F3E" d="M115.6 100.3c-14 10.3-34.3 15.8-51.8 15.8-24.5 0-46.6-9.1-63.3-24.1-1.3-1.2-.1-2.8 1.4-1.9 18 10.5 40.3 16.8 63.3 16.8 15.5 0 32.6-3.2 48.3-9.9 2.4-1 4.3 1.6 2.1 3.3z"/>
      <path fill="#252F3E" d="M121.4 93.6c-1.8-2.3-11.9-1.1-16.4-.5-1.4.2-1.6-1-.3-1.9 8-5.6 21.2-4 22.7-2.1 1.5 1.9-.4 15.1-8 21.4-1.2 1-2.3.4-1.8-.9 1.7-4.3 5.6-13.8 3.8-16z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">AWS</span>
  </div>
);

const DockerIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#0091E2" d="M124.8 51.7c-.4-.3-4.2-3.2-12.3-3.2-2.1 0-4.3.2-6.4.6-1.6-10.9-10.6-16.2-11-16.4l-2.2-1.3-1.4 2.1c-1.8 2.7-3.1 5.7-3.9 8.9-1.5 6.1-.6 11.9 2.5 16.8-3.7 2.1-9.7 2.6-11 2.6H4.2c-2.3 0-4.2 1.9-4.2 4.2 0 7.9 1.3 15.8 4.6 22.6 3.8 7.7 9.5 13.3 16.9 16.4 8.4 3.5 22 5.6 37.4 5.6 6.9 0 13.9-.5 20.7-1.6 9.6-1.5 18.8-4.6 26.6-9.9 6.5-4.4 11.8-10.1 15.7-16.9 6.4-11.1 6.8-22.2 6.8-24.6v-2.6l-2.1-1.3z"/>
      <path fill="#fff" d="M13.5 62.1h11.1v-10H13.5v10zm15.7 0h11.1v-10H29.2v10zm15.9 0h11.1v-10H45.1v10zm15.8 0h11.1v-10H60.9v10zm0-15.6h11.1v-10H60.9v10zm-15.8 0h11.1v-10H45.1v10zm-15.9 0h11.1v-10H29.2v10zm31.7-15.6h11.1v-10H60.9v10zm15.9 31.2h11.1v-10H76.8v10z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Docker</span>
  </div>
);

const TerraformIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#5C4EE5" d="M45.1 24.6L23 12v25.5l22.1 12.6z"/>
      <path fill="#5C4EE5" d="M47.6 51.4L69.7 38.8V64.3L47.6 76.9z"/>
      <path fill="#5C4EE5" d="M72.2 38.8L94.3 51.4V76.9L72.2 64.3z"/>
      <path fill="#5C4EE5" d="M47.6 79.6l22.1 12.6v25.5L47.6 105.1z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Terraform</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Vivek Sonawane — Cloud Engineer" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex items-center gap-10 mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <AwsIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <DockerIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <TerraformIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
