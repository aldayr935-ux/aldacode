type ServiceIconProps = {
  icon: string;
  icon2?: string;
  className?: string;
  strokeWidth?: number;
};

export default function ServiceIcon({
  icon,
  icon2,
  className = "w-6 h-6",
  strokeWidth = 1.5,
}: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#C9A84C"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={icon} />
      {icon2 && <path d={icon2} />}
    </svg>
  );
}
