import { SafeImage } from './SafeImage';

export type PackStageSize = 'sm' | 'md' | 'lg' | 'xl';

interface ProductPackStageProps {
  packImage?: string | null;
  cropFallbackImage: string;
  alt: string;
  title?: string;
  size?: PackStageSize;
  eager?: boolean;
  className?: string;
}

const STAGE_HEIGHT_CLASSES: Record<PackStageSize, string> = {
  sm: 'h-48 p-4',
  md: 'h-60 p-5',
  lg: 'h-72 p-6',
  xl: 'h-[400px] sm:h-[450px] p-8 sm:p-10',
};

/**
 * Uniform product pack showcase stage.
 * Renders every seed pouch or crop image inside an identical fixed-height
 * architectural light studio frame so product cards stay aligned across grids.
 */
export function ProductPackStage({
  packImage,
  cropFallbackImage,
  alt,
  title,
  size = 'lg',
  eager = false,
  className = '',
}: ProductPackStageProps) {
  const heightClass = STAGE_HEIGHT_CLASSES[size];

  if (packImage) {
    return (
      <div
        className={`relative w-full ${heightClass} bg-gradient-to-b from-[#FAFCFA] via-[#F4F8F4] to-[#EBF3ED] flex items-center justify-center overflow-hidden ${className}`}
      >
        {/* Subtle studio radial spotlight behind floating transparent pouch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_68%)]"
        />
        {/* Grounded contact shadow ellipse */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 w-[58%] h-3.5 rounded-full bg-[#064E3B]/[0.14] blur-[7px] transition-all duration-300 group-hover:w-[52%] group-hover:opacity-75"
        />
        <SafeImage
          src={packImage}
          alt={alt}
          title={title}
          loading={eager ? 'eager' : 'lazy'}
          className="relative z-10 h-full w-auto max-w-[84%] object-contain object-center drop-shadow-[0_16px_24px_rgba(6,78,59,0.16)] transition-transform duration-300 saas-transition group-hover:scale-[1.05] group-hover:-translate-y-1.5"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${heightClass} bg-[#F5F7F5] flex items-center justify-center overflow-hidden ${className}`}
    >
      <div className="w-full h-full rounded-xl overflow-hidden border border-[#E5E7EB] bg-white shadow-xs">
        <SafeImage
          src={cropFallbackImage}
          alt={alt}
          title={title}
          loading={eager ? 'eager' : 'lazy'}
          className="w-full h-full object-cover object-center transition-transform duration-300 saas-transition group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}
