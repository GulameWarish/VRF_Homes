import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import api from '../../services/api';

const VERIFIED_FALLBACK_PROJECTS = [
  {
    name: 'Smart Bazaar Retail Hypermarket — High-Static Ducted AC & Jet Nozzle System',
    slug: 'smart-bazaar-retail-hypermarket-ducted-ac',
    category: 'Commercial',
    location: 'Ernakulam & Kochi, Kerala',
    coverImage: '/images/commercial/hypermarket-ceiling-hvac.jpg'
  },
  {
    name: 'Marine Drive Kochi Commercial Tower — Haier Inverter Duct AC Installation',
    slug: 'marine-drive-kochi-haier-duct-ac',
    category: 'Commercial',
    location: 'Marine Drive, Kochi, Kerala',
    coverImage: '/images/projects/haier/haier-duct-ac-bank.jpg'
  },
  {
    name: 'Poojapura Trivandrum Commercial Center — Haier Heavy-Duty Duct AC Project',
    slug: 'poojapura-trivandrum-haier-duct-ac',
    category: 'Commercial',
    location: 'Thiruvananthapuram, Kerala',
    coverImage: '/images/projects/haier/haier-condenser-line.jpg'
  }
];

export default function SelectedProjectsSection() {
  const [projects, setProjects] = useState(VERIFIED_FALLBACK_PROJECTS);

  useEffect(() => {
    let active = true;
    const loadProjects = async () => {
      try {
        const res = await api.get('/projects?limit=3');
        if (active && res.data?.success && Array.isArray(res.data.data) && res.data.data.length > 0) {
          setProjects(res.data.data.slice(0, 3));
        }
      } catch {
        // Keep verified fallback projects when API is unavailable
      }
    };
    loadProjects();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#0865E8] mb-2">
              SELECTED PROJECTS
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#101B32] font-normal">
              Verified Installations
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#101B32] hover:text-[#0865E8] transition-colors"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <article key={project._id || project.slug} className="group flex flex-col">
              <Link
                to={`/projects/${project.slug}`}
                className="block bg-[#F7F8FA] border border-[#E5E7EB] overflow-hidden aspect-[4/3] mb-4"
              >
                <img
                  src={project.coverImage || project.images?.[0] || '/images/commercial/hypermarket-ceiling-hvac.jpg'}
                  alt={project.name || project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </Link>

              <div className="flex items-center gap-2 text-xs text-[#5B6475] mb-1.5">
                <span className="uppercase tracking-wider font-medium text-[#0865E8]">
                  {project.category || project.projectType || 'HVAC Project'}
                </span>
                {project.location && (
                  <>
                    <span aria-hidden="true">•</span>
                    <span>{project.location}</span>
                  </>
                )}
              </div>

              <h3 className="text-base sm:text-lg font-semibold text-[#101B32] leading-snug mb-3 flex-1">
                <Link
                  to={`/projects/${project.slug}`}
                  className="hover:text-[#0865E8] transition-colors"
                >
                  {project.name || project.title}
                </Link>
              </h3>

              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#101B32] hover:text-[#0865E8] transition-colors"
              >
                <span>View Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
