export default function Section({
  id,
  className = "",
  contentClassName = "",
  children,
}) {
  return (
    <section id={id} className={`relative w-full ${className}`}>
      <div
        className={`relative z-10 mx-auto flex w-full max-w-[520px] flex-col items-center gap-6 px-[22px] py-[74px] text-center ${contentClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
