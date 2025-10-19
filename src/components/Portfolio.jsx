import { useEffect, useState } from 'react';
import { FaAngleDoubleDown, FaExternalLinkAlt } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import Preloader from './Preloader ';

const Portfolio = ({ handleLoadingClick }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [projects, setProjects] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [zoomEffect, setZoomEffect] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/projects.json')
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch((err) => console.error('Error fetching projects:', err));
  }, []);

  const categories = ['All', 'WordPress', 'React', 'Nextjs'];

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisibleCount(4);
    setZoomEffect(false);
    setTimeout(() => setZoomEffect(true), 200);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setVisibleCount(4);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const getShortText = (text, wordLimit) => {
    // If text is an object, try to convert to string
    if (typeof text === 'object') {
      if (text.general && text.general.purpose) {
        text = text.general.purpose; // take the purpose field
      } else if (text.title) {
        text = text.title; // fallback
      } else {
        text = JSON.stringify(text); // fallback for any object
      }
    }

    if (typeof text !== 'string') return ''; // final fallback
    const words = text.split(' ');
    return words.length <= wordLimit
      ? text
      : words.slice(0, wordLimit).join(' ') + ' ...';
  };

  const handlePreloaderAndNavigate = async (id) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    window.scrollTo(0, 0);
    navigate(`/portfolio/${id}`);
  };

  const filteredProjects = projects.filter((project) => {
    const matchCategory =
      activeCategory === 'All' || project.category === activeCategory;
    const matchSearch = project.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <section
      className="recent-works portfolio mt-0 px-4 md:px-8 py-12"
      id="projects"
    >
      {isLoading && <Preloader />}

      {/* Category & Search */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
        <select
          value={activeCategory}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="border border-[#8750f7] bg-transparent text-white px-4 py-2 rounded-md hover:border-purple-500 transition-all"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat} className="text-white bg-[#0a192f]">
              {cat}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Search projects..."
          className="border border-[#8750f7] bg-transparent text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
        />
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProjects.length === 0 ? (
          <div className="col-span-full flex justify-center text-red-400">
            <h1>No projects found. Try another tab or search.</h1>
          </div>
        ) : (
          filteredProjects.slice(0, visibleCount).map((project) => (
            <div
              key={project.id}
              className={`project-card ${zoomEffect ? 'zoom-in' : ''} rounded-xl overflow-hidden shadow-lg bg-[#112240] p-4 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Thumbnail */}
              <div className="overflow-hidden rounded-lg group">
                <img
                  className="object-cover w-full h-[260px] group-hover:scale-105 transition-transform duration-500"
                  src={project.thumbnail}
                  alt={project.title}
                />
              </div>

              {/* Title + Description */}
              <h3 className="text-white mt-4 font-semibold">{project.title}</h3>
              <p className="text-gray-400 mt-2 text-sm">
                {getShortText(project.description, 25)}
              </p>

              {/* Technologies */}
              {Array.isArray(project.technologies) && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-[#1a1a1a] text-gray-300 text-xs px-2 py-1 rounded-full hover:bg-purple-700 transition-all duration-300"
                    >
                      {tech.title}
                    </span>
                  ))}
                </div>
              )}

              {/* Links & View Details */}
              <div className="flex justify-between items-center pt-6">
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
                  className="px-3 py-1 text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-md transition-transform transform hover:scale-105"
                >
                  View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Load More */}
      {visibleCount < filteredProjects.length && (
        <div className="flex justify-center mt-10">
          <button
            onClick={handleLoadMore}
            className="flex items-center gap-2 py-2 px-6 text-sm bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-full font-semibold transition-all duration-300"
          >
            See More <FaAngleDoubleDown />
          </button>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
