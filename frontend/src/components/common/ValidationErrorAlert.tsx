'use client';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface ValidationError {
  id: string;
  message: string;
  timestamp: Date;
}

interface ValidationErrorAlertProps {
  errors: ValidationError[];
  onDismiss?: (errorId: string) => void;
  onDismissAll?: () => void;
  className?: string;
}

const ValidationErrorAlert = ({
  errors,
  onDismiss,
  onDismissAll,
  className = '',
}: ValidationErrorAlertProps) => {
  if (errors.length === 0) {
    return null;
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {errors.length > 1 && onDismissAll && (
        <div className="flex justify-end">
          <Button
            onClick={onDismissAll}
            variant="ghost"
            size="sm"
            className="text-xs text-gray-600 hover:text-gray-900"
          >
            Clear all
          </Button>
        </div>
      )}
      {errors.map((error) => (
        <Alert key={error.id} variant="destructive" className="relative pr-12">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-sm">
            {error.message}
          </AlertDescription>
          {onDismiss && (
            <Button
              onClick={() => onDismiss(error.id)}
              variant="ghost"
              size="sm"
              className="absolute right-2 top-2 h-6 w-6 p-0 hover:bg-red-100"
              aria-label="Dismiss error"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </Alert>
      ))}
    </div>
  );
};

export default ValidationErrorAlert;
