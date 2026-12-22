import {Check, Copy} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {Divider} from '../components/Divider.jsx';
import {MediaImage} from '../components/MediaImage.jsx';
import {SHARED_ICONS} from '../data/assets.js';
import {
  CODE_GARAGE_ITEMS,
  DIARY_ENTRIES,
  NOTES_ITEMS,
  PROJECTS,
} from '../data/loader.js';
import {PROFILE, SOCIAL_LINKS} from '../data/profile.js';

export function HomePage({onNavigate}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [menuOpen]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="px-6 sm:px-10">
      {/* Hero Section */}
      <section className="max-w-[1000px] mx-auto">
        <Divider className="mt-2" />
        <div className="mt-12 md:mt-16 mb-8 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
          <div className="max-w-[450px] flex flex-col items-center lg:items-start text-center lg:text-left py-4 lg:py-16">
            <h1 className="font-mono-editorial text-[60px] sm:text-[80px] leading-none font-normal text-black mb-4">
              {PROFILE.greeting}
            </h1>
            <p className="font-jura text-[16px] sm:text-[20px] leading-relaxed text-neutral-900 sm:text-justify mb-4">
              {PROFILE.heroIntro}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="font-jura text-[19px] sm:text-[20px] text-black hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              Read More
            </button>
          </div>

          <div className="w-full max-w-[360px] border border-black rounded-[20px] p-3 bg-white flex flex-col items-center">
            <div
              className="w-full flex items-center justify-between px-3 py-1.5 mb-1 relative"
              ref={menuRef}
            >
              <h2 className="font-jura text-[22px] sm:text-[24px] font-normal text-black">
                {PROFILE.name}
              </h2>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Profile options"
                aria-expanded={menuOpen}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-neutral-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <MediaImage
                  src={SHARED_ICONS.verticalDot}
                  alt=""
                  className="w-5 h-5 object-contain"
                />
              </button>

              {menuOpen && (
                <div className="absolute right-2 top-11 z-20 w-52 bg-white border border-black shadow-[3px_3px_0px_#111111] py-1.5 font-jura text-sm">
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-neutral-100 text-black transition-colors"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Link copied' : 'Copy portfolio link'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate('about');
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-neutral-100 text-black transition-colors"
                  >
                    View full profile
                  </button>
                </div>
              )}
            </div>

            <div className="w-full aspect-square max-w-[300px] overflow-hidden bg-neutral-100">
              <MediaImage
                src={PROFILE.heroImage}
                alt="Portrait of Rishikesh Samant"
                className="w-full h-full object-cover object-top"
                fallbackLabel="Rishikesh Samant"
              />
            </div>

            <div className="flex items-center justify-center gap-4 pt-3 pb-1">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  title={`${link.name} (${link.handle})`}
                  className="w-[30px] h-[30px] inline-flex items-center justify-center hover:opacity-70 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  <MediaImage
                    src={link.icon}
                    alt={link.name}
                    className="w-full h-full object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section (Latest 3) */}
      <section className="max-w-[1000px] mx-auto text-center">
        <Divider />
        <div className="pt-8 flex flex-col items-center">
          <h2 className="font-mono-editorial text-[36px] sm:text-[40px] font-normal text-black mb-2">
            Projects
          </h2>
          <p className="font-jura italic text-[16px] text-neutral-800 max-w-[520px]">
            Sleepless nights, countless lines of code, and an ongoing process!
          </p>
        </div>

        <div className="mt-12 mb-16 flex flex-wrap justify-center items-center gap-6">
          {PROJECTS.slice(0, 3).map((project) => (
            <article
              key={project.slug}
              className="group relative w-[290px] sm:w-[300px] h-[290px] sm:h-[300px] cursor-pointer"
              onClick={() => onNavigate('projects', project.slug)}
            >
              <MediaImage
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover rounded-[5px]"
                fallbackLabel={project.title}
              />
              <div className="absolute left-2.5 right-2.5 -bottom-7 bg-white border border-neutral-200 shadow-[1px_1px_0px_#111111] p-5 text-left opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-200">
                <span className="block font-jura text-[14px] text-neutral-700">
                  {project.stack}
                </span>
                <h3 className="font-mono-editorial text-[26px] font-normal text-black leading-tight py-1">
                  {project.title}
                </h3>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onNavigate('projects', project.slug);
                  }}
                  className="font-jura text-[15px] text-black hover:underline underline-offset-4"
                >
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('projects')}
          className="mt-4 font-jura text-[18px] text-black hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          Read More
        </button>
      </section>

      {/* Code Garage Section (Latest 4) */}
      <section className="max-w-[1000px] mx-auto text-center">
        <Divider />
        <div className="pt-8 flex flex-col items-center">
          <h2 className="font-mono-editorial text-[36px] sm:text-[40px] font-normal text-black mb-2">
            Code Garage
          </h2>
          <p className="font-jura italic text-[16px] text-neutral-800 max-w-[520px]">
            Sometime creative and sometime fun, but truly worth showcasing.
          </p>
        </div>

        <div className="mt-10 mb-8 flex flex-wrap items-center justify-center gap-6 sm:gap-9">
          {CODE_GARAGE_ITEMS.slice(0, 4).map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => onNavigate('code-garage', item.slug)}
              className="w-[144px] h-[144px] border border-black p-4 flex flex-col items-center justify-between hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#111111] transition-all duration-150 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <div className="w-[96px] h-[80px] overflow-hidden">
                <MediaImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  fallbackLabel={item.cardLabel || item.title}
                />
              </div>
              <span className="font-mono-editorial text-[19px] text-black hover:underline underline-offset-4">
                {item.cardLabel || item.title}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('code-garage')}
          className="font-jura text-[18px] text-black hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          Read More
        </button>
      </section>

      {/* My Diary Section (Latest 3) */}
      <section className="max-w-[1000px] mx-auto text-center">
        <Divider />
        <div className="pt-8 flex flex-col items-center">
          <h2 className="font-mono-editorial text-[36px] sm:text-[40px] font-normal text-black mb-2">
            My Diary
          </h2>
          <p className="font-jura italic text-[16px] text-neutral-800 max-w-[500px]">
            Writing about yourself and your journey is best part - and I&apos;m
            no exception. Here are some of my great experiences and stories.
          </p>
        </div>

        <div className="mt-8 mb-6 flex flex-wrap justify-center items-stretch gap-6 sm:gap-10">
          {DIARY_ENTRIES.slice(0, 3).map((entry) => (
            <article
              key={entry.slug}
              className="w-[290px] sm:w-[300px] p-5 border-b border-black flex flex-col items-center text-center gap-4"
            >
              {entry.image && (
                <div className="w-[200px] h-[200px] overflow-hidden rounded-[4px]">
                  <MediaImage
                    src={entry.image}
                    alt={entry.title}
                    className="w-full h-full object-cover"
                    fallbackLabel={entry.title}
                  />
                </div>
              )}
              <div className="flex flex-col items-center flex-1">
                <h3 className="font-mono-editorial text-[28px] font-normal text-black mb-1">
                  {entry.title}
                </h3>
                <p className="font-jura text-[15px] text-neutral-800 leading-relaxed mb-3">
                  {entry.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('my-diary', entry.slug)}
                  className="mt-auto font-jura text-[16px] text-black hover:underline underline-offset-4"
                >
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onNavigate('my-diary')}
          className="mt-4 font-jura text-[18px] text-black hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          Read More
        </button>
      </section>

      {/* Notes Section (Latest 4) */}
      <section className="max-w-[1000px] mx-auto">
        <Divider />
        <div className="mt-16 mb-8 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-12">
          <div className="max-w-[340px] flex flex-col items-center text-center">
            <h2 className="font-mono-editorial text-[36px] sm:text-[40px] font-normal text-black mb-2">
              Notes
            </h2>
            <p className="font-jura italic text-[16px] text-neutral-800 leading-relaxed mb-4">
              When I&apos;m learning or brainstorming, pen and paper are my best
              friends—so here are some I would love to share with the world.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="font-jura text-[18px] text-black hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              Read More
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 w-full max-w-[480px]">
            {NOTES_ITEMS.slice(0, 4).map((note) => (
              <article
                key={note.slug}
                className="border border-black p-4 flex flex-col items-center justify-center text-center gap-2 bg-white hover:shadow-[3px_3px_0px_#111111] transition-shadow duration-150"
              >
                <h3 className="font-mono-editorial text-[22px] font-normal text-black">
                  {note.title}
                </h3>
                <p className="font-jura text-[15px] text-neutral-800">
                  {note.shortText || note.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('notes', note.slug)}
                  className="font-jura text-[16px] text-black hover:underline underline-offset-4 mt-1"
                >
                  Read More
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
