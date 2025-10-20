import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Card } from '../ui/card';
import { Check } from 'lucide-react';

interface SuccessInformProps {
  title: string;
  description?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  showCancel?: boolean;
  cancelMsg?: string;
  confirmMsg?: string;
}
const SuccessInform = ({
  title,
  description,
  onConfirm,
  onCancel,
  showCancel = true,
  cancelMsg = 'Cancel',
  confirmMsg = 'Confirm',
}: SuccessInformProps) => {
  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-full p-12 text-center">
        <div className="flex justify-center mb-8">
          <div className="w-32 h-32 rounded-full border-[10px] border-green-500 flex items-center justify-center">
            <Check className="w-16 h-16 text-green-500" strokeWidth={5} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-4">{title}</h1>
        {description && (
          <p className="text-gray-600 text-lg mb-12">{description}</p>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center items-center">
          {showCancel && (
            <button
              onClick={onCancel}
              className="px-6 py-3 text-gray-700 font-medium rounded hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {cancelMsg}
            </button>
          )}
          <button
            onClick={onConfirm}
            className="px-8 py-3 bg-gray-800 text-white font-medium rounded hover:bg-gray-600 transition-colors cursor-pointer"
          >
            {confirmMsg}
          </button>
        </div>
      </div>
    </div>
  );
};

export const SuccessDialog = ({
  title,
  description,
  onConfirm,
  onCancel,
  showCancel = true,
  cancelMsg = 'Cancel',
  confirmMsg = 'Confirm',
  isOpen,
  onOpenChange,
}: SuccessInformProps & {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-white w-auto max-w-[90vw]">
        <DialogHeader>
          <DialogTitle></DialogTitle>
        </DialogHeader>
        <SuccessInform
          title={title}
          description={description}
          onConfirm={onConfirm}
          onCancel={onCancel}
          showCancel={showCancel}
          cancelMsg={cancelMsg}
          confirmMsg={confirmMsg}
        />
      </DialogContent>
    </Dialog>
  );
};

export const SuccessCard = ({
  title,
  description,
  onConfirm,
  onCancel,
  showCancel = true,
  cancelMsg = 'Cancel',
  confirmMsg = 'Confirm',
}: SuccessInformProps) => {
  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full border-0 bg-transparent shadow-none">
        <SuccessInform
          title={title}
          description={description}
          onConfirm={onConfirm}
          onCancel={onCancel}
          showCancel={showCancel}
          cancelMsg={cancelMsg}
          confirmMsg={confirmMsg}
        />
      </Card>
    </div>
  );
};
