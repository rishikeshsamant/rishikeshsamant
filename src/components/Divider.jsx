export function Divider({className = 'mt-24'}) {
  return (
    <hr
      className={`border-0 border-t border-neutral-400/80 w-full max-w-[1000px] mx-auto ${className}`}
    />
  );
}
