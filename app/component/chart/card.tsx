'use client';

import { ReactNode } from 'react';
import { cn } from '@/app/lib/utils';

type CardProps = {
  children: ReactNode;
  className?: string;
  title: string;
  value: string[] | number;
  icon?: ReactNode;
};

export function Card({ children, className, title, value, icon }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl shadow-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4',
        className
      )}
    >
      <h4 className="text-xl text-gray-500 dark:text-gray-400">{title}</h4>
      <div className="flex items-center justify-between max-w-md h-[150px] overflow-y-auto">
       <div>
         <ul>{value?.map((s) => <li key={s}><p className="text-sm font-semibold text-gray-900 dark:text-white">{s}</p></li>)}</ul>
       </div>
      {icon && <div className="text-3xl text-blue-500">{icon}</div>}
    </div>
    </div>
  );
}

type CardContentProps = {
  title: string;
  value: string | number;
  icon?: ReactNode;
};

export function CardContent({ title, value, icon }: CardContentProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h4 className="text-sm text-gray-500 dark:text-gray-400">{title}</h4>
        <p className="text-xl font-semibold text-gray-900 dark:text-white">{value}</p>
      </div>
      {icon && <div className="text-3xl text-blue-500">{icon}</div>}
    </div>
  );
}
