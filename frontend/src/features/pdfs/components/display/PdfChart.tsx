'use client';

import AnimatedNumber from '@/components/animated/AnimatedNumber';
import AnimatedText from '@/components/animated/AnimatedText';
import { EASING_CUBIC_IN, EASING_QUADRATIC_OUT } from '@/constants/ui';
import { cn } from '@/lib/utils';
import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { PropsWithChildren, useEffect, useMemo } from 'react';
import { PdfStatusType } from '../../types/pdf';

interface PdfChartProps {
  darkMode?: boolean;
}

// TODO: Remove hardcoded percentages
const PdfChart = ({ darkMode = false }: PdfChartProps) => {
  const { selectedProject } = useStore((state) => state.project);
  const { pdfs, fetchAll } = useStore((state) => state.pdf);

  // Get pdfs by status
  const inventory = useMemo(() => {
    return pdfs.filter((pdf) => pdf.status === PdfStatusType.READY);
  }, [pdfs]);

  const editing = useMemo(() => {
    return pdfs.filter(
      (pdf) =>
        pdf.status === PdfStatusType.EDIT_REQUESTED ||
        pdf.status === PdfStatusType.EDIT_COMPLETED ||
        pdf.status === PdfStatusType.ORDER_PENDING
    );
  }, [pdfs]);

  const completed = useMemo(() => {
    return pdfs.filter((pdf) => pdf.status === PdfStatusType.ORDER_COMPLETED);
  }, [pdfs]);

  // Calculate percentages
  const inventoryPercentage = useMemo(() => {
    return 30; // pdfs.length > 0 ? (inventory.length / pdfs.length) * 100 : 0;
  }, [inventory, pdfs]);

  const editingPercentage = useMemo(() => {
    return 5; // pdfs.length > 0 ? (editing.length / pdfs.length) * 100 : 0;
  }, [editing, pdfs]);

  const completedPercentage = useMemo(() => {
    return 65; //pdfs.length > 0 ? (completed.length / pdfs.length) * 100 : 0;
  }, [completed, pdfs]);

  // Fetch pdfs
  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div className="flex items-center gap-14 pb-12">
      <div className="relative w-full flex items-center gap-4">
        {/* Bars */}
        <PdfChartBar
          percentage={inventoryPercentage}
          label="Inventory"
          color={
            darkMode ? 'bg-white text-gray-500' : 'bg-gray-200 text-gray-500'
          }
          delay={0}
        />
        <PdfChartBar
          percentage={editingPercentage}
          label="Editing"
          color="bg-gray-500 text-white"
          delay={0.2}
        />
        <PdfChartBar
          percentage={completedPercentage}
          label="Completed"
          color="bg-primary text-white"
          delay={0.4}
        />

        {/* N-shaped curve + horizontal line */}
        <PdfChartCurve />
      </div>
      {/* Total project cost */}
      <PdfChartTotalCost totalCost={selectedProject?.totalCost || 1800000} />
    </div>
  );
};

const PdfChartLabel = ({
  delay,
  children,
  className,
}: PropsWithChildren<
  { delay: number } & React.HTMLAttributes<HTMLSpanElement>
>) => {
  return (
    <div className="overflow-hidden pl-3">
      <AnimatedText
        delay={delay}
        ease={EASING_QUADRATIC_OUT}
        className={cn('text-sm', className)}
        direction="left"
      >
        {children}
      </AnimatedText>
    </div>
  );
};

const PdfChartBar = ({
  percentage,
  label,
  color,
  className,
  delay = 0,
}: {
  percentage: number;
  label: string;
  color: string;
  delay?: number;
} & React.HTMLAttributes<HTMLDivElement>) => {
  const barWidth = `${percentage}%`;
  return (
    <div
      className={cn(
        'min-w-22 flex flex-col items-start gap-1 h-18 justify-center overflow-hidden',
        className
      )}
      style={{ width: barWidth }}
    >
      <PdfChartLabel delay={delay}>{label}</PdfChartLabel>
      <div className="rounded-full overflow-hidden w-full h-full">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          transition={{
            type: 'tween',
            duration: 1.2,
            delay,
            ease: EASING_QUADRATIC_OUT,
          }}
          className={cn(
            'w-full h-full rounded-full flex items-center justify-start pl-4 text-sm',
            color
          )}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: delay + 0.2 }}
          >
            {percentage}%
          </motion.span>
        </motion.div>
      </div>
    </div>
  );
};

const PdfChartCurve = () => {
  return (
    <div className="flex gap-4">
      <svg
        className="absolute top-[100%] left-0 w-[68%] h-18 -z-10"
        viewBox="0 0 100 20"
        preserveAspectRatio="xMinYMin meet"
      >
        <motion.path
          d="M0,0 Q0,6 6,6 H100"
          stroke="lightgray"
          strokeWidth={0.25}
          fill="transparent"
          strokeLinecap="round"
          transform="translate(7,0)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: EASING_CUBIC_IN }}
        />
      </svg>
      <div className="absolute top-[115%] right-[3%] flex gap-4 text-sm font-extralight">
        <AnimatedText delay={0.6} ease={EASING_QUADRATIC_OUT} direction="left">
          Percentage
        </AnimatedText>
        <AnimatedText
          delay={0.6}
          ease={EASING_QUADRATIC_OUT}
          direction="left"
          className="text-gray-500"
        >
          /
        </AnimatedText>
        <AnimatedText
          delay={0.6}
          ease={EASING_QUADRATIC_OUT}
          direction="left"
          className="text-gray-500"
        >
          Cost
        </AnimatedText>
      </div>
    </div>
  );
};

const PdfChartTotalCost = ({ totalCost }: { totalCost: number }) => {
  return (
    <div className="flex flex-col gap-2 shrink-0 text-sm overflow-hidden">
      <PdfChartLabel delay={0} className="p-0">
        Total Project Cost
      </PdfChartLabel>
      <span className="text-5xl font-extralight">
        <AnimatedNumber
          value={'$' + totalCost.toLocaleString()}
          duration={1.2}
        />
      </span>
    </div>
  );
};

export default PdfChart;
