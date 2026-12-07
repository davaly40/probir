type LogoLockupProps = {
  className?: string;
  alt?: string;
};

export function LogoLockup({ className = "h-8", alt = "" }: LogoLockupProps) {
  return <img src="/logo.png" alt={alt} className={`block w-auto ${className}`} />;
}
