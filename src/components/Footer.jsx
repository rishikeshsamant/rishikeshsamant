import {Divider} from './Divider.jsx';

export function Footer() {
  return (
    <footer className="w-full px-6 sm:px-10 mt-16 pb-4">
      <Divider className="mt-0" />
      <div className="py-4 flex items-center justify-center text-center font-jura text-[13px] sm:text-[15px] text-neutral-900">
        <span>
          &#47;&#42; Crafted with pinch of{' '}
          <span className="text-red-600 mx-1" aria-label="love">
            &#10084;
          </span>{' '}
          and some dose of code! &#42;&#47;
        </span>
      </div>
    </footer>
  );
}
