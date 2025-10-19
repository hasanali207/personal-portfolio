import { useEffect, useState } from 'react';
import { FaAngleDoubleDown, FaExternalLinkAlt } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import Preloader from '../components/Preloader ';

const RecentWorks = ({ handleLoadingClick }) => {
  const [projects, setProjects] = useState([]);
  const [visibleCount, setVisibleCount] = useState(3);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/projects.json')
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error('Error fetching data:', err));
  }, []);

  const getShortText = (text, wordLimit) => {
    const words = text.split(' ');
    return words.length <= wordLimit
      ? text
      : words.slice(0, wordLimit).join(' ') + ' ...';
  };

  const handlePreloaderAndNavigate = async (id) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsLoading(false);
    window.scrollTo(0, 0);
    navigate(`/portfolio/${id}`);
  };

  const handleLoadMore = async () => {
    setVisibleCount((prev) => prev + 3); // increment visible projects
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setIsLoading(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="recent-works max-w-7xl mx-auto py-12" id="projects">
      {isLoading && <Preloader />}

      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-indigo-500">
          My Recent Works
        </h1>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="text-center text-gray-400">
          <p>No projects found.</p>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 px-4 lg:px-0">
          {projects.slice(0, visibleCount).map((project) => (
            <div
              key={project.id}
              className="bg-[#1a1a1a] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Thumbnail */}
              <div className="overflow-hidden group">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {getShortText(
                      typeof project.description === 'string'
                        ? project.description
                        : project.description.title,
                      25
                    )}
                  </p>

                  {/* Technologies */}
                  {Array.isArray(project.technologies) && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="bg-[#2a2a2a] text-gray-300 text-xs px-3 py-1 rounded-full hover:bg-purple-700 transition-all duration-300"
                        >
                          {tech.title}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Links & View Details */}
                <div className="flex justify-between items-center mt-6">
                  <div className="flex gap-4 text-white text-xl">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-purple-500 transition-colors duration-300"
                        title="Live Site"
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-purple-500 transition-colors duration-300"
                        title="GitHub"
                      >
                        <FaGithub />
                      </a>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      handlePreloaderAndNavigate(project.id);
                      handleLoadingClick();
                    }}
                    className="px-4 py-2 text-sm rounded-md bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white transition-transform transform hover:scale-105"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Load More */}
      {visibleCount < projects.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={handleLoadMore}
            className="flex items-center gap-2 px-6 py-3 border border-gray-500 text-gray-300 rounded-full hover:border-purple-500 hover:text-purple-500 transition-all duration-300"
          >
            See More <FaAngleDoubleDown />
          </button>
        </div>
      )}
    </section>
  );
};

export default RecentWorks;
