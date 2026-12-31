import FlagMark from "./FlagMark";

/**
 * Brand-blue fill with the emblem that sweeps up from the bottom of a card on hover (About and Digital Workplace).
 * The card needs `group relative overflow-hidden`; its content needs `relative` and `group-hover:text-white`.
 */
export default function CardFill() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-br from-electric to-navy transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 motion-reduce:transition-none"
    >
      <FlagMark className="absolute bottom-5 right-5 h-28 w-28 text-white/10" />
    </span>
  );
}
