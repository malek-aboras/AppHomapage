interface AvatarProps {
  initials: string;
  color: string;
  size?: 'xs' | 'sm' | 'md';
  title?: string;
}

const SIZE = { xs: 'w-5 h-5 text-[10px]', sm: 'w-7 h-7 text-xs', md: 'w-8 h-8 text-sm' };

export function Avatar({ initials, color, size = 'sm', title }: AvatarProps) {
  return (
    <div
      className={`${SIZE[size]} rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0`}
      style={{ backgroundColor: color }}
      title={title}
    >
      {initials}
    </div>
  );
}
