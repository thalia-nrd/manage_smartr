'use client';
import { useState } from 'react';
import { DisplayPdfType } from '../../types/pdf';
import { PdfCart } from '../display/PdfCart';
import { PdfGrid } from '../display/PdfGrid';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { SuccessCard } from '@/components/common/Success';
import { useOrderMutations } from '@/features/orders/hooks/useOrder';
import { useStore } from '@/store';
import { toast } from 'sonner';

const ReadyToOrderTab = ({ pdfs }: { pdfs: DisplayPdfType[] }) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [dialogStep, setDialogStep] = useState<
    'calendar' | 'confirm' | 'success'
  >('calendar');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { create } = useOrderMutations();
  const selectedProject = useStore((state) => state.project.selectedProject);
  const { cartPdfIds, addToCart, removeFromCart, clearCart } = useStore(
    (state) => state.cart
  );

  const pdfsMap = new Map(pdfs.map((pdf) => [pdf.id, pdf]));
  const pdfList = pdfs.filter((pdf) => !cartPdfIds.includes(pdf.id));

  const handleDrop = (id: string) => {
    if (!cartPdfIds.includes(id)) {
      addToCart(id);
    }
  };

  const handleRemove = (id: string) => {
    removeFromCart(id);
  };

  const handleDateConfirm = () => {
    if (selectedDate) {
      setDialogStep('confirm');
    }
  };

  const handleOrderConfirm = async () => {
    if (!selectedProject?.id) {
      console.error('No selected project selected. Cannot create order.');
      return;
    }
    setIsLoading(true);
    try {
      await create.mutateAsync({
        projectId: selectedProject.id,
        pdfIds: cartPdfIds,
        deliveryDate: selectedDate,
      });

      setDialogStep('success');
    } catch (error) {
      console.error('Order error:', error);
      toast.error('Fail to Order');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setTimeout(() => {
      setDialogStep('calendar');
      setSelectedDate(undefined);
    }, 200);
  };

  const handleSuccessClose = () => {
    clearCart();
    setIsDialogOpen(false);
    setTimeout(() => {
      setDialogStep('calendar');
      setSelectedDate(undefined);
    }, 200);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 bg-transparent">
        <PdfGrid pdfs={pdfList} />
        <PdfCart
          addedPdfIds={cartPdfIds}
          pdfsMap={pdfsMap}
          onRemove={handleRemove}
          onDrop={handleDrop}
        />
      </div>
      <div className="flex justify-end">
        {cartPdfIds.length > 0 && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size={'md'} className="bg-black">
                Confirm Next Delivery
              </Button>
            </DialogTrigger>
            <DialogContent className="w-auto max-w-fit">
              {/* Step 1: Calendar */}
              {dialogStep === 'calendar' && (
                <>
                  <DialogHeader>
                    <DialogTitle>Select a Delivery Date</DialogTitle>
                  </DialogHeader>
                  <div className="flex justify-center py-4">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date()}
                      initialFocus
                    />
                  </div>
                  <DialogFooter className="gap-2 sm:gap-0">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCloseDialog}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      onClick={handleDateConfirm}
                      disabled={!selectedDate}
                      className="bg-black"
                    >
                      Confirm the Date
                    </Button>
                  </DialogFooter>
                </>
              )}

              {/* Step 2: Confirm Order */}
              {dialogStep === 'confirm' && (
                <>
                  <DialogHeader>
                    <DialogTitle>Confirm Your Order</DialogTitle>
                  </DialogHeader>
                  <div className="py-6 space-y-6">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-3">
                        To: Walls
                      </h3>
                      <div className="grid grid-cols-3 gap-3">
                        <PdfGrid
                          pdfs={cartPdfIds
                            .map((id) => pdfsMap.get(id))
                            .filter((pdf): pdf is DisplayPdfType => !!pdf)}
                        />
                      </div>
                    </div>
                    {selectedDate && (
                      <div>
                        <h3 className="text-sm font-medium text-gray-500 mb-2">
                          Delivery Date
                        </h3>
                        <p className="text-sm">
                          {formatDate(selectedDate)} (
                          {Math.ceil(
                            (selectedDate.getTime() - new Date().getTime()) /
                              (1000 * 60 * 60 * 24)
                          )}{' '}
                          days)
                        </p>
                      </div>
                    )}
                  </div>
                  <DialogFooter className="gap-2 sm:gap-0">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCloseDialog}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      onClick={handleOrderConfirm}
                      disabled={isLoading}
                      className="bg-black"
                    >
                      {isLoading ? 'Processing...' : 'Confirm the Order'}
                    </Button>
                  </DialogFooter>
                </>
              )}

              {/* Step 3: Success */}
              {dialogStep === 'success' && (
                <SuccessCard
                  title={'We received your order request.'}
                  showCancel={false}
                  confirmMsg={'Go Back'}
                  onConfirm={handleSuccessClose}
                  className="w-auto max-w-fit"
                />
              )}
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
};

export default ReadyToOrderTab;
