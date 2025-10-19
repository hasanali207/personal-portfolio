import img1 from '../assets/html.png';
import img2 from '../assets/css.png';
import img3 from '../assets/tailwind.png';
import img4 from '../assets/wordpress.png';
import img5 from '../assets/react.png';
import img6 from '../assets/node.png';
import img7 from '../assets/mongodb.png';
import img8 from '../assets/typescript.png';
import img9 from '../assets/nextjs.png';
import img10 from '../assets/mongoose.png';
import img11 from '../assets/mysql.png';
import img12 from '../assets/php.png';
import img13 from '../assets/sql.png';

const skills = [
  { name: 'HTML', img: img1, aos: 'fade-right', delay: 100 },
  { name: 'CSS3', img: img2, aos: 'fade-right', delay: 200 },
  { name: 'TAILWIND', img: img3, aos: 'fade-right', delay: 300 },
  { name: 'React', img: img5, aos: 'fade-right', delay: 400 },
  { name: 'NodeJS', img: img6, aos: 'fade-right', delay: 500 },
  { name: 'MONGODB', img: img7, aos: 'fade-right', delay: 600 },
  { name: 'SQL', img: img13, aos: 'fade-left', delay: 300 },
  { name: 'Mongoose', img: img10, aos: 'fade-left', delay: 300 },
  { name: 'NEXTJS', img: img9, aos: 'fade-left', delay: 200 },
  { name: 'TYPESCRIPT', img: img8, aos: 'fade-left', delay: 100 },
  { name: 'PHP', img: img12, aos: 'fade-left', delay: 60 },
  { name: 'MYSQL', img: img11, aos: 'fade-left', delay: 60 },
  { name: 'WORDPRESS', img: img4, aos: 'fade-left', delay: 60 },
];

export default function Skills() {
  return (
    <div className="pt-0 lg:pt-6 px-4 lg:px-0  w-full relative">
      {/* Heading */}
      <div className="flex flex-col justify-center items-center mb-10">
        <h1 className="text-4xl lg:text-5xl leading-tight font-bold gradient-text py-4">
          My Skills
        </h1>
        <p className="text-[#ddd] text-sm lg:text-lg text-center max-w-sm lg:max-w-xl break-words">
          We put your ideas and thus your wishes in the form of a unique web
          project that inspires you and your customers.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="flex flex-wrap justify-center gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            data-aos={skill.aos}
            data-aos-delay={skill.delay}
            className="flex flex-col justify-center items-center bg-[#111827] p-6 rounded-2xl shadow-lg 
                       hover:shadow-purple-500/40 transition-all duration-300 transform hover:scale-105 w-40"
          >
            <div className="flex justify-center items-center w-20 h-20">
              <img
                className="w-20 h-20 object-contain"
                src={skill.img}
                alt={skill.name}
              />
            </div>
            <p className="text-lg mt-4 text-[#8750f7] font-medium tracking-wide">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
