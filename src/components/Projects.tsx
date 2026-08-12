import React, { useState } from 'react';
import { PROJECT_GALLERY } from '../data/company';
import { ProjectItem } from '../types';
import { LightboxModal } from './LightboxModal';
import { Eye, Info, ArrowUpRight } from 'lucide-react';
import { Image } from './Image';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Kaikki');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = [
    'Kaikki',
    'Maanrakennus',
    'Infrarakentaminen',
    'Kaivuutyöt',
    'Pohjarakentaminen',
    'Maa- ja vesirakentaminen',
  ];

  const filteredProjects =
    activeCategory === 'Kaikki'
      ? PROJECT_GALLERY
      : PROJECT_GALLERY.filter((p) => p.categoryKey === activeCategory);

  return (
    <section id="tyokohteet" className="py-24 bg-white text-[#1A211D] scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF7F1] border border-[#69C98F]/30 text-[#2E7D55] text-xs font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#4CAF78]" />
              <span>Esimerkkejä palveluistamme</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1A211D] tracking-tight">
              Työkohteet & Palvelu-esimerkit
            </h2>
            <p className="text-base sm:text-lg text-[#556059]">
              Erilaisia ympäristöjä, sama tavoite – laadukas lopputulos.
            </p>
          </div>

          <div className="flex items-center gap-2.5 p-4 rounded-2xl bg-[#F7F9F7] border border-neutral-200/80 text-[#556059] text-xs shrink-0 max-w-xs shadow-2xs">
            <Info className="w-4 h-4 text-[#4CAF78] shrink-0" />
            <span>Kuvaukset edustavat Malistan Palvelun monipuolisia maarakennuspalveluja Kirkkonummella.</span>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-4.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#4CAF78] ${
                activeCategory === category
                  ? 'bg-[#4CAF78] text-white shadow-[0_4px_14px_rgba(76,175,120,0.3)]'
                  : 'bg-[#F7F9F7] text-[#556059] hover:text-[#1A211D] hover:bg-[#EEF7F1] border border-neutral-200/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group relative bg-[#F7F9F7] border border-neutral-200/80 hover:border-[#4CAF78]/50 rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 shadow-xs hover:shadow-[0_20px_40px_-15px_rgba(76,175,120,0.15)] hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 overflow-hidden bg-neutral-100">
                  <Image
                    src={project.imageUrl}
                    alt={project.altText || project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    wrapperClassName="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#2E7D55] text-xs font-bold uppercase tracking-wider shadow-sm border border-white/80">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 backdrop-blur-xs">
                    <div className="p-3.5 rounded-full bg-[#4CAF78] text-white shadow-lg transform group-hover:scale-110 transition-transform">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-bold text-[#1A211D] group-hover:text-[#2E7D55] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#556059] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0 flex items-center justify-between text-xs font-semibold text-[#556059]">
                <span>Malistan Palvelu</span>
                <span className="text-[#4CAF78] font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Avaa kuva <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
