import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { FieldValues, UseFormReturn } from 'react-hook-form';
import { toast } from 'sonner';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const lineBreak = (text?: string, className?: string) => {
  const textArr = text?.split('\n\n').map((item) => item.split('\n'));
  return textArr?.map((p, i) => (
    <span key={i} className={cn('block', className)}>
      {p.map((line, j) => (
        <span className="block" key={j}>
          {line}
          {j < p.length - 1 && <br />}
        </span>
      ))}
      {i < textArr.length - 1 && <br />}
    </span>
  ));
};

export const errorRenderer = <T extends FieldValues>(
  form: UseFormReturn<T>,
  key: keyof T,
  key2?: keyof T
) =>
  form.formState.errors[key] && (
    <div className="w-full mt-1 p-3 text-sm bg-error text-error-foreground text-center rounded-lg">
      {lineBreak(
        key2
          ? (((key as string) +
              ': ' +
              (form.formState.errors[key] as any)?.[key2]?.message) as string)
          : (form.formState.errors[key]?.message as string) ||
              ((form.formState.errors[key]?.root as any)?.message as string)
      )}
    </div>
  );
