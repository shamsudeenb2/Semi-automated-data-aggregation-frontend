'use client';

import {
  Select as ShadSelect,
  SelectContent,
  SelectItem as ShadSelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/component/chart/shadcn/select'; // Adjust path if needed
import { cn } from '@/app/lib/utils';

type SelectProps = {
  data:string[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  // children: React.ReactNode;
  // className?: string;
};

export function Select({
  data,
  value,
  onChange,
  placeholder = 'Select an option',
}: SelectProps) {
  return (
    <ShadSelect value={value} onValueChange={onChange}>
      <SelectTrigger className={cn('w-full', className)}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {data.map((state) => (
          <SelectItem key={state} value={state}>
            {state}
          </SelectItem>
        ))}
      </SelectContent>
    </ShadSelect>
  );
}

type SelectItemProps = {
  value: string;
  children: React.ReactNode;
};

export function SelectItem({ value, children }: SelectItemProps) {
  return <ShadSelectItem value={value}>{children}</ShadSelectItem>;
}
