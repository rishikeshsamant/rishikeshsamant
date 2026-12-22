import {DIARY_ENTRIES, formatPostDate} from '../data/loader.js';

export function MyDiaryPage({onNavigate}) {
  return (
    <div className="px-6 sm:px-10 py-8 max-w-[900px] mx-auto">
      <section className="flex flex-col items-center justify-center text-center my-8 mb-14">
        <h1 className="font-mono-editorial font-bold text-[42px] sm:text-[60px] text-black leading-tight">
          My Diary
        </h1>
        <h2 className="font-mono-editorial italic font-normal text-[18px] sm:text-[28px] text-neutral-800 mt-1">
          Stories, Moments and Memories...
        </h2>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 justify-items-center pb-6">
        {DIARY_ENTRIES.map((entry) => (
          <article
            key={entry.slug}
            className="w-full max-w-[320px] min-h-[300px] bg-white shadow-[0px_1px_0px_#737373] p-6 flex flex-col items-center justify-center text-center hover:shadow-[0px_2px_0px_#111111] transition-shadow duration-150"
          >
            <h3 className="font-mono-editorial text-[36px] font-normal text-black mb-3">
              {entry.title}
            </h3>
            <p className="font-jura text-[17px] leading-snug text-neutral-800 mb-4 max-w-[260px]">
              {entry.summary}
            </p>
            <p className="font-jura text-[15px] text-neutral-700 mb-4">
              Date: {formatPostDate(entry.date)}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('my-diary', entry.slug)}
              className="font-jura text-[17px] text-black hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Read More
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
