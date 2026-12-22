import {MediaImage} from '../components/MediaImage.jsx';
import {PROFILE, SOCIAL_LINKS} from '../data/profile.js';

export function AboutPage() {
  return (
    <div className="px-6 sm:px-10 pb-8">
      {/* Intro Hero */}
      <section className="max-w-[700px] mx-auto min-h-[340px] sm:min-h-[420px] flex flex-col items-center justify-center text-center py-12">
        <h1 className="font-display font-extrabold text-[38px] sm:text-[64px] md:text-[74px] leading-[1.06] tracking-tight text-black">
          {PROFILE.aboutHeadline}
        </h1>
        <h2 className="font-display font-medium text-[20px] sm:text-[25px] text-black mt-3">
          {PROFILE.aboutSubheadline}
        </h2>
        <p className="font-jura text-[15px] sm:text-[16px] leading-relaxed text-neutral-800 max-w-[420px] mt-4">
          {PROFILE.aboutLead}
        </p>
      </section>

      {/* Asymmetrical Bento Grid */}
      <section className="max-w-[880px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[50px] gap-5">
          {/* Tile 1: About Me */}
          <article className="bg-[#edf0f2] p-7 sm:p-8 flex flex-col items-center justify-center text-center lg:col-start-2 lg:col-end-9 lg:row-start-1 lg:row-end-5">
            <h2 className="font-mono-editorial text-[34px] sm:text-[42px] font-normal text-black leading-tight">
              About Me
            </h2>
            <h3 className="font-mono-editorial text-[20px] sm:text-[22px] font-normal text-neutral-700 mt-1">
              {PROFILE.role}
            </h3>
            <p className="font-jura text-[16px] sm:text-[18px] leading-relaxed text-neutral-800 max-w-[440px] my-4">
              {PROFILE.aboutBio}
            </p>
            <div className="flex items-center justify-center gap-3 mt-1">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="w-[26px] h-[26px] inline-flex items-center justify-center hover:opacity-70 transition-opacity"
                >
                  <MediaImage
                    src={link.icon}
                    alt={link.name}
                    className="w-full h-full object-contain"
                  />
                </a>
              ))}
            </div>
          </article>

          {/* Tile 5: Currently Learning */}
          <article className="bg-[#edf0f2] p-6 sm:p-7 flex flex-col justify-center lg:col-start-9 lg:col-end-13 lg:row-start-3 lg:row-end-7">
            <h2 className="font-mono-editorial text-[20px] sm:text-[22px] font-normal text-black leading-snug mb-3">
              What I am learning right now?
            </h2>
            <p className="font-jura text-[16px] sm:text-[17px] leading-relaxed text-neutral-800">
              {PROFILE.currentlyLearning}
            </p>
          </article>

          {/* Tile 2: Skills & Tools */}
          <article className="bg-[#edf0f2] p-7 sm:p-8 flex flex-col justify-center md:col-span-2 lg:col-start-1 lg:col-end-9 lg:row-start-5 lg:row-end-11">
            <h2 className="font-mono-editorial text-[18px] sm:text-[20px] font-normal text-black mb-6 text-center lg:text-left">
              Languages, Frameworks, and Tools I Work With
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
              <div className="space-y-4 font-jura text-[16px] sm:text-[17px] text-neutral-800 text-left w-full sm:w-auto">
                <div>
                  <p className="font-semibold text-black">
                    Programming Languages
                  </p>
                  <p>{PROFILE.skills.languages}</p>
                </div>
                <div>
                  <p className="font-semibold text-black">
                    Frameworks &amp; Libraries
                  </p>
                  <p>{PROFILE.skills.frameworks}</p>
                </div>
                <div>
                  <p className="font-semibold text-black">Tools</p>
                  <p>{PROFILE.skills.tools}</p>
                </div>
              </div>

              <div className="w-full sm:w-[200px] h-[200px] shrink-0 overflow-hidden">
                <MediaImage
                  src={PROFILE.aboutStarsImage}
                  alt="Night sky stars"
                  className="w-full h-full object-cover"
                  fallbackLabel="Night sky"
                />
              </div>
            </div>
          </article>

          {/* Tile 6: Reflection */}
          <article className="bg-[#edf0f2] p-6 sm:p-7 flex items-center justify-center lg:col-start-9 lg:col-end-13 lg:row-start-7 lg:row-end-11">
            <p className="font-jura text-[16px] sm:text-[17px] leading-relaxed text-neutral-800">
              {PROFILE.reflection}
            </p>
          </article>

          {/* Tile 3: Quote */}
          <article className="bg-[#edf0f2] p-6 sm:p-7 flex items-center justify-center lg:col-start-1 lg:col-end-5 lg:row-start-11 lg:row-end-14">
            <p className="font-jura text-[16px] sm:text-[17px] leading-relaxed text-neutral-800">
              &ldquo;{PROFILE.quoteLeft}&rdquo;
            </p>
          </article>

          {/* Tile 4: Photo + Quick Lines */}
          <article className="bg-[#edf0f2] p-6 flex flex-col items-center justify-center lg:col-start-5 lg:col-end-10 lg:row-start-11 lg:row-end-15">
            <div className="w-full max-w-[260px] h-[145px] overflow-hidden mb-4">
              <MediaImage
                src={PROFILE.aboutMountainImage}
                alt="Misty mountain peak"
                className="w-full h-full object-cover"
                fallbackLabel="Mountain peak"
              />
            </div>
            <ul className="space-y-1 font-jura text-[16px] text-neutral-800 text-left">
              {PROFILE.photoNotes.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul>
          </article>

          {/* Tile 7: Closing Note */}
          <article className="bg-[#edf0f2] p-6 flex items-center justify-center lg:col-start-10 lg:col-end-13 lg:row-start-11 lg:row-end-13">
            <p className="font-jura text-[16px] sm:text-[17px] leading-relaxed text-neutral-800 text-center lg:text-left">
              {PROFILE.closingNote}
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
