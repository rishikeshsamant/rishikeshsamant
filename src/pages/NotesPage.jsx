import {MediaImage} from '../components/MediaImage.jsx';
import {SHARED_ICONS} from '../data/assets.js';
import {formatPostDate, NOTES_ITEMS} from '../data/loader.js';

export function NotesPage({onNavigate}) {
  return (
    <section className="px-6 sm:px-10 py-12 max-w-[840px] mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-20 gap-y-16 justify-items-center">
        {NOTES_ITEMS.map((note) => (
          <article
            key={note.slug}
            className="w-full max-w-[260px] h-[340px] border-t border-b border-neutral-500 shadow-[1px_0px_0px_#737373] bg-white px-6 py-8 flex flex-col items-center justify-between text-center hover:shadow-[3px_3px_0px_#111111] transition-shadow duration-150"
          >
            <div>
              <div className="flex items-center justify-center gap-2.5">
                <div className="w-[22px] h-[22px] shrink-0">
                  <MediaImage
                    src={SHARED_ICONS.penTool}
                    alt=""
                    className="w-full h-full object-contain"
                  />
                </div>
                <h2 className="font-mono-editorial text-[28px] font-normal text-black">
                  {note.title}
                </h2>
              </div>
              <p className="font-jura text-[13px] text-neutral-500 mt-1">
                {formatPostDate(note.date)}
              </p>
            </div>

            <p className="font-jura text-[15px] leading-relaxed text-neutral-800">
              {note.summary}
            </p>

            <button
              type="button"
              onClick={() => onNavigate('notes', note.slug)}
              className="font-jura text-[17px] text-black hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Read More
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
