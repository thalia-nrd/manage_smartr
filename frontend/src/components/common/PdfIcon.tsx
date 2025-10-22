import Image from 'next/image';
import BluePdf from '@/asset/pdf-icon-blue.svg';
import RedPdf from '@/asset/pdf-icon-red.svg';

type PdfIconProps = {
  size: 'xl' | 'lg' | 'md' | 'sm' | 'xs';
  color: 'blue' | 'red';
  className?: string;
};

export function PdfIcon({ size, color, className }: PdfIconProps) {
  const sizeMap = {
    xl: { width: 96, height: 108 },
    lg: { width: 48, height: 54 },
    md: { width: 32, height: 36 },
    sm: { width: 24, height: 27 },
    xs: { width: 16, height: 18 },
  }[size];

  const pdfImageMap = {
    red: RedPdf,
    blue: BluePdf,
  }[color];

  return (
    <Image
      src={pdfImageMap}
      alt="PDF icon"
      width={sizeMap.width}
      height={sizeMap.height}
      className={className}
    />
  );
}
