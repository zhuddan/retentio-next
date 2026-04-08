import clsx from 'clsx';
import { APP_NAME } from '@/config/app';

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div
      aria-label="App Logo"
      className={clsx('app-logo items-center text-primary flex gap-1 justify-center font-bold text-lg', className)}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        className="size-8"
        viewBox="0 0 24 24"
      >
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5">
          <path d="M21 7.353v9.294a.6.6 0 0 1-.309.525l-8.4 4.666a.6.6 0 0 1-.582 0l-8.4-4.666A.6.6 0 0 1 3 16.647V7.353a.6.6 0 0 1 .309-.524l8.4-4.667a.6.6 0 0 1 .582 0l8.4 4.667a.6.6 0 0 1 .309.524" />
          <path d="m3.528 7.294l8.18 4.544a.6.6 0 0 0 .583 0l8.209-4.56M12 21v-9" />
        </g>
      </svg>
      <span className="text-md">
        {APP_NAME}
      </span>
    </div>
  );
}
