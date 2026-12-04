import React from 'react';
import ProjectCard from '@/components/ui/project-card';
import { Project } from '@/types';

import { projects } from "@/data/projects";

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            My <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 to-secondary-500">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Showcasing my recent work and the technologies I've been working with
          </p>
        </div>

        {/* Projects Grid - First project is featured */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-auto">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isFeatured={index === 0}
            />
          ))}
        </div>

        {/* View more projects button */}
        <div className="text-center mt-16 animate-fadeInUp animate-delay-300">
          <a
            href="https://github.com/Antagonist01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 text-lg rounded-full bg-black dark:bg-primary-800 text-white font-medium border-2 border-primary-500 shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/50 transition-all duration-300 hover:bg-primary-900 hover:scale-105"
          >
            View More Projects on GitHub
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 ml-3"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
