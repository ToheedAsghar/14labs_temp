// The design's own line icons. Decorative: the text beside them carries the meaning.
const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

export const ArrowIcon = ({ size = 16 }) => (
  <svg {...line} width={size} height={size} viewBox="0 0 18 18" strokeWidth="2"><path d="M3 9h12M10 4l5 5-5 5" /></svg>
);

export const ChevronIcon = ({ size = 12 }) => (
  <svg {...line} width={size} height={size} viewBox="0 0 12 12" strokeWidth="1.8"><path d="M2.2 4.2L6 8l3.8-3.8" /></svg>
);

export const MenuIcon = () => (
  <svg {...line} width="20" height="20" viewBox="0 0 20 20" strokeWidth="1.9"><path d="M2.5 6h15M2.5 14h15" /></svg>
);

export const CloseIcon = () => (
  <svg {...line} width="20" height="20" viewBox="0 0 20 20" strokeWidth="1.9"><path d="M4 4l12 12M16 4L4 16" /></svg>
);

// Marks of the four research fields, by topic.
const fieldPaths = {
  energy: <><circle cx="10" cy="10" r="3.4" /><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.4 4.4l1.4 1.4M14.2 14.2l1.4 1.4M4.4 15.6l1.4-1.4M14.2 5.8l1.4-1.4" /></>,
  materials: <path d="M10 2.4l6.6 3.8v7.6L10 17.6l-6.6-3.8V6.2zM10 10l6.6-3.8M10 10L3.4 6.2M10 10v7.6" />,
  environment: <path d="M2.5 7.4h9.2a2.4 2.4 0 1 0-2.3-3M2.5 10.6h13a2.3 2.3 0 1 1-2.2 3M2.5 13.8h6.2a1.9 1.9 0 1 1-1.8 2.5" />,
  agriculture: <path d="M10 17.8V8.4M10 11.6c-4 0-6-2-6-5.6c4 0 6 2 6 5.6zM10 9.4c0-3.8 2-5.8 6-5.8c0 3.8-2 5.8-6 5.8z" />,
};

export const FieldIcon = ({ topic }) => (
  <svg {...line} width="20" height="20" viewBox="0 0 20 20" strokeWidth="1.6">{fieldPaths[topic]}</svg>
);
