export function DovetailCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div
        className="absolute top-0 right-0 w-[18px] h-[18px] bg-amber-500/20 dark:bg-amber-400/15"
        style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
        aria-hidden="true"
      />
      <div
        style={{
          clipPath:
            'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%)',
        }}
      >
        {children}
      </div>
    </div>
  );
}
