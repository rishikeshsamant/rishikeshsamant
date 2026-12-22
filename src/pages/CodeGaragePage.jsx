import {MediaImage} from '../components/MediaImage.jsx';
import {
  CODE_GARAGE_INTRO,
  CODE_GARAGE_ITEMS,
  formatPostDate,
} from '../data/loader.js';

export function CodeGaragePage({onNavigate}) {
  return (
    <div className="px-6 sm:px-10 py-8 max-w-[960px] mx-auto">
      <section className="mb-12">
        <h1 className="font-mono-editorial text-[34px] sm:text-[44px] font-normal text-black mb-4">
          Code Garage
        </h1>
        <p className="font-jura text-[18px] sm:text-[22px] leading-relaxed text-neutral-900 max-w-[780px]">
          {CODE_GARAGE_INTRO}
        </p>
        <h2 className="font-mono-editorial text-[24px] sm:text-[26px] font-normal text-black mt-14 text-center md:text-left">
          Code Garage Creations
        </h2>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center pb-8">
        {CODE_GARAGE_ITEMS.map((item) => (
          <article
            key={item.slug}
            className="w-full max-w-[260px] h-[340px] bg-white shadow-[1px_1px_0px_#737373] border border-neutral-200 flex flex-col items-center justify-center p-6 hover:shadow-[4px_4px_0px_#111111] transition-shadow duration-150"
          >
            {item.image && (
              <button
                type="button"
                onClick={() => onNavigate('code-garage', item.slug)}
                className="w-[150px] h-[150px] overflow-hidden mb-4 block"
              >
                <MediaImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-200"
                  fallbackLabel={item.cardLabel || item.title}
                />
              </button>
            )}

            <h3 className="font-mono-editorial text-[26px] font-normal text-black text-center mb-1">
              {item.cardLabel || item.title}
            </h3>

            <p className="font-jura text-[13px] text-neutral-500 mb-3">
              {formatPostDate(item.date)}
            </p>

            <button
              type="button"
              onClick={() => onNavigate('code-garage', item.slug)}
              className="font-jura text-[15px] text-black px-4 py-1.5 hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Read More
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
