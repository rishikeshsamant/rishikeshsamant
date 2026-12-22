import {MediaImage} from '../components/MediaImage.jsx';
import {formatPostDate, PROJECTS} from '../data/loader.js';

export function ProjectsPage({onNavigate}) {
  return (
    <section className="px-6 sm:px-10 py-10 max-w-[960px] mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 justify-items-center">
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="w-full max-w-[320px] min-h-[400px] bg-white shadow-[1px_1px_0px_#737373] border border-neutral-200 flex flex-col hover:shadow-[4px_4px_0px_#111111] transition-shadow duration-150"
          >
            {project.image && (
              <button
                type="button"
                onClick={() => onNavigate('projects', project.slug)}
                className="w-full h-[200px] overflow-hidden block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-black"
              >
                <MediaImage
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-200"
                  fallbackLabel={project.title}
                />
              </button>
            )}

            <div className="p-5 flex flex-col flex-1">
              <p className="font-jura text-[13px] text-neutral-500 mb-1">
                {formatPostDate(project.date)}
              </p>

              <h2 className="font-mono-editorial text-[22px] font-normal text-black mb-2">
                <button
                  type="button"
                  onClick={() => onNavigate('projects', project.slug)}
                  className="text-left hover:underline underline-offset-4"
                >
                  {project.title}
                </button>
              </h2>

              <p className="font-jura text-[15px] leading-relaxed text-neutral-800 mb-4 flex-1">
                {project.summary}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                <span className="font-jura text-[15px] text-neutral-900">
                  {project.stack}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('projects', project.slug)}
                  className="font-jura text-[15px] text-black hover:underline underline-offset-4"
                >
                  Read More
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
