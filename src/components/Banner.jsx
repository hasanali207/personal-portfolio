import { FaFacebookSquare } from 'react-icons/fa';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import heroimage from '../assets/img/hero_image-bg.png';
export default function Banner() {
  return (
    <>
      <section
        className="z-0 bg-[#0a192f] text-white p-4 lg:px-20 flex items-center w-full"
        id="header"
      >
        <div className="flex flex-col lg:flex-row justify-between items-center w-full py-10">
          <div className="">
            <h3
              data-aos="fade-up"
              data-aos-delay="600"
              className=" text-3xl lg:text-5xl font-bold text-[#ddd]"
            >
              I'm Hasan Ali
            </h3>
            <h1
              data-aos="fade-up"
              data-aos-delay="1000"
              className="text-4xl lg:text-6xl  leading-tight font-bold gradient-text mt-6"
            >
              Full Stack
            </h1>
            <h1
              data-aos="fade-up"
              data-aos-delay="1000"
              className="text-4xl lg:text-6xl  leading-tight font-bold gradient-text mt-2"
            >
              Web Developer
            </h1>

            <p
              data-aos="fade-up"
              data-aos-delay="1200"
              className=" w-full lg:w-[31rem] text-base text-left font-light text-[#ddd]  mt-6"
            >
              I break down complex user experience problems to create integrity
              focussed solutions that connect billions of people
            </p>
            <div className="">
              <div>
                <nav
                  data-aos="fade-left"
                  data-aos-delay="1400"
                  className="nav hidden lg:block"
                  aria-label="In-page jump links"
                >
                  <ul className=" py-4 w-max">
                    <li>
                      <a
                        className="group flex items-center py-3"
                        target="_blank"
                        href="https://drive.google.com/file/d/1jfuH4aMhUWt6U3XCSqv3Z0MXNl4rMOWn/view?usp=sharing"
                      >
                        <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none"></span>
                        <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">
                          Resume
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        className="group flex items-center py-3"
                        href="#experience"
                      >
                        <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none"></span>
                        <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">
                          Experience
                        </span>
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>

              <div className="flex   space-x-4 mt-6 lg:mt-0">
                <a
                  className="text-2xl text-white "
                  href="https://github.com/hasanali207/"
                >
                  <FaGithub />
                </a>
                <a
                  className="text-2xl text-white"
                  href="https://www.linkedin.com/in/hasanali207/"
                >
                  <FaLinkedin />
                </a>
                <a
                  className="text-2xl text-white"
                  href="https://www.facebook.com/hasanali142228/"
                >
                  <FaFacebookSquare />
                </a>
              </div>
            </div>
          </div>

          <div
            data-aos="fade-down-left"
            data-aos-delay="400"
            className="flex items-center mt-10 lg:mt-0 h-96 lg:w-96"
          >
            <img
              src={heroimage}
              alt="profile-pic gradient-border"
              className="align-middle rounded-3xl h-full  object-cover border-2-[#8750f7]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
