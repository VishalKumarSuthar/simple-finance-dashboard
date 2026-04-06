import { clsx } from 'clsx';

export default function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={clsx(
        'card p-6',
        hover && 'hover:shadow-md hover:-translate-y-0.5 transition-all duration-200',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
