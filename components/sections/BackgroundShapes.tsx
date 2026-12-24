export function BackgroundShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -end-20 -top-20 size-72 animate-float rounded-full shadow-raised" />
      <div className="absolute -start-24 top-1/3 size-56 animate-float-slow rounded-full bg-accent/10 blur-2xl" />
      <div className="absolute bottom-10 end-1/3 size-20 animate-float rounded-neu-lg shadow-inset [animation-delay:-6s]" />
      <div className="absolute bottom-1/4 start-1/2 size-10 animate-float-slow rounded-full shadow-raised-sm [animation-delay:-3s]" />
    </div>
  );
}
