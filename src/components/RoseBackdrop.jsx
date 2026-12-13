export default function RoseBackdrop({ image }) {
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 bg-night" />

      <div aria-hidden="true" className="absolute inset-0 hidden md:block">
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center opacity-40 blur-3xl"
          style={{ backgroundImage: `url(${image})` }}
        />
        <div className="absolute inset-0 bg-night/50" />
      </div>

      <div aria-hidden="true" className="absolute inset-0 flex justify-center">
        <div className="relative h-full w-full max-w-[736px] overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "100% auto",
              backgroundPosition: "50% 0",
              backgroundRepeat: "repeat-y",
            }}
          />
          <div className="absolute inset-0 bg-night/25" />
          <div className="absolute inset-0 shadow-[inset_0_0_60px_25px_#1b2633]" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[70px]"
        style={{ background: "linear-gradient(180deg,#e6ecea,rgba(0,0,0,0))" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[70px]"
        style={{ background: "linear-gradient(0deg,#e6ecea,rgba(0,0,0,0))" }}
      />
    </>
  );
}
