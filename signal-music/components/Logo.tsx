export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dims = size === 'lg' ? 'h-9' : size === 'sm' ? 'h-5' : 'h-7';
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className={`flex items-end gap-[3px] ${dims}`}>
        <span className="w-[3px] h-[40%] bg-lime animate-bar1 origin-bottom" />
        <span className="w-[3px] h-[70%] bg-lime animate-bar2 origin-bottom" />
        <span className="w-[3px] h-[100%] bg-lime animate-bar3 origin-bottom" />
        <span className="w-[3px] h-[55%] bg-lime animate-bar4 origin-bottom" />
      </div>
      <span className="font-display font-bold tracking-tight text-ink text-xl leading-none">
        SIGNAL
      </span>
    </div>
  );
}
