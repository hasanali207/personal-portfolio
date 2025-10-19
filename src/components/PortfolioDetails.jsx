import { useState } from 'react';
import { Link, useLoaderData, useParams } from 'react-router-dom';
import Contact from '../Pages/Contact';
import RecentWorks from './RecentWorks';
import Preloader from './Preloader ';

export default function PortfolioDetails() {
  const projects = useLoaderData();
  const { id } = useParams();
  const idInt = parseInt(id);
  const project = projects.find((item) => item.id === idInt);
  const [loading, setLoading] = useState(false);

  const handleLoadingClick = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    window.scrollTo(0, 0);
  };

  if (!project)
    return <p className="text-center text-red-500 mt-10">Project not found.</p>;

  return (
    <div className="text-white min-h-screen">
      {loading && <Preloader />}

      <div className="max-w-7xl mx-auto px-5 lg:px-0 py-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Section */}
          <div className="w-full lg:w-[60%] space-y-6">
            <div className="overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <img
                className="w-full object-cover transform hover:scale-105 transition-transform duration-500"
                src={project.thumbnail}
                alt={project.title}
              />
            </div>

            <div className="p-6 rounded-xl shadow-md space-y-4">
              <h1 className="text-3xl lg:text-4xl font-bold text-white">
                {project.title}
              </h1>

              {/* Handle both string and object description */}
              {typeof project.description === 'string' ? (
                <p className="text-[#ccc]">{project.description}</p>
              ) : (
                <>
                  {project.description.title && (
                    <p className="text-[#ccc]">{project.description.title}</p>
                  )}
                  {project.description.general && (
                    <div className="text-[#bbb] space-y-1">
                      <p>
                        <span className="font-semibold">Website:</span>{' '}
                        {project.description.general.websiteName || '-'}
                      </p>
                      <p>
                        <span className="font-semibold">Platform:</span>{' '}
                        {project.description.general.platform || '-'}
                      </p>
                      <p>
                        <span className="font-semibold">Purpose:</span>{' '}
                        {project.description.general.purpose || '-'}
                      </p>
                    </div>
                  )}

                  {/* Features */}
                  {project.description.features && (
                    <div>
                      <h3 className="font-semibold mt-3 text-[#fff]">
                        Features:
                      </h3>
                      <ul className="list-disc list-inside text-[#aaa] space-y-1">
                        {project.description.features.map((feature, idx) => (
                          <li key={idx}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Right Section */}
          <div className="w-full lg:w-[40%] flex flex-col gap-8">
            {/* Links */}
            <div className="p-6 rounded-xl shadow-md space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  to={project.liveLink || '#'}
                  target="_blank"
                  className="btn bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold py-2 rounded-lg text-center transition-transform transform hover:scale-105"
                >
                  Live Site
                </Link>

                <Link
                  to={project.clientLink || '#'}
                  target="_blank"
                  className={`btn py-2 rounded-lg text-center font-semibold transition-transform transform hover:scale-105 ${
                    project.clientLink
                      ? 'bg-gradient-to-r from-green-600 to-teal-500 hover:from-green-500 hover:to-teal-400'
                      : 'bg-gray-500 cursor-not-allowed opacity-50'
                  }`}
                >
                  Client GitHub
                </Link>

                <Link
                  to={project.serverLink || '#'}
                  target="_blank"
                  className={`btn py-2 rounded-lg text-center font-semibold transition-transform transform hover:scale-105 ${
                    project.serverLink
                      ? 'bg-gradient-to-r from-orange-600 to-red-500 hover:from-orange-500 hover:to-red-400'
                      : 'bg-gray-500 cursor-not-allowed opacity-50'
                  }`}
                >
                  Server GitHub
                </Link>
              </div>
            </div>

            {/* Technologies */}
            <div className="p-6 rounded-xl shadow-md">
              {/* Frontend */}
              {project.technicalDetails?.frontend?.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3 text-purple-400">
                    Frontend
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {project.technicalDetails.frontend.map((tech, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 border border-gray-700 rounded-xl px-4 py-2 bg-[#1a1a1a] hover:bg-[#222] transition-transform duration-300 hover:scale-105 cursor-pointer"
                      >
                        <img
                          src={tech.url}
                          alt={tech.title}
                          title={tech.title}
                          className="h-10 w-10 object-contain"
                        />
                        <span className="text-white font-medium text-sm">
                          {tech.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Backend */}
              {project.technicalDetails?.backend?.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-3 text-green-400">
                    Backend
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {project.technicalDetails.backend.map((tech, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 border border-gray-700 rounded-xl px-4 py-2 bg-[#1a1a1a] hover:bg-[#222] transition-transform duration-300 hover:scale-105 cursor-pointer"
                      >
                        <img
                          src={tech.url}
                          alt={tech.title}
                          title={tech.title}
                          className="h-10 w-10 object-contain"
                        />
                        <span className="text-white font-medium text-sm">
                          {tech.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Database */}
              {project.technicalDetails?.database?.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-yellow-400">
                    Database
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {project.technicalDetails.database.map((tech, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 border border-gray-700 rounded-xl px-4 py-2 bg-[#1a1a1a] hover:bg-[#222] transition-transform duration-300 hover:scale-105 cursor-pointer"
                      >
                        <img
                          src={tech.url}
                          alt={tech.title}
                          title={tech.title}
                          className="h-10 w-10 object-contain"
                        />
                        <span className="text-white font-medium text-sm">
                          {tech.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
