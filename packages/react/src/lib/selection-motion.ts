import { CSS_MOTION } from '@m3ui/motion';
import { usePrefersReducedMotion } from './use-reduced-motion.js';

const { duration, easing } = CSS_MOTION;
const colors = ['background-color', 'border-color', 'color']
  .map((property) => `${property} ${duration.short2} ${easing.standard}`)
  .join(', ');

export function useSelectionMotion() {
  const reduced = usePrefersReducedMotion();
  return {
    reduced,
    transition: (...properties: string[]) =>
      reduced
        ? 'none'
        : [
            colors,
            ...properties.map((property) => `${property} ${duration.short4} ${easing.emphasized}`),
          ].join(', '),
  };
}
