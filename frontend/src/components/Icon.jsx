const paths = {
  shield: "M12 3l7 3v5c0 5-3.4 9.7-7 11-3.6-1.3-7-6-7-11V6l7-3z",
  grid: "M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z",
  link: "M10 13a5 5 0 007.07 0l2.12-2.12a5 5 0 00-7.07-7.07L11 4.93M14 11a5 5 0 00-7.07 0L4.8 13.12a5 5 0 007.07 7.07L13 19.07",
  document: "M7 3h7l5 5v13H7V3zm7 0v5h5",
  key: "M14 14a5 5 0 10-4-4l-6 6v3h3l1-1h2v-2h2l2-2z",
  history: "M3 12a9 9 0 101.8-5.4M3 4v5h5M12 7v5l3 2",
  logout: "M10 17l5-5-5-5M15 12H3M21 4v16h-8",
  pulse: "M3 12h4l2-6 4 12 2-6h6",
  warning: "M12 3l10 18H2L12 3zm0 7v4m0 4h.01",
  check: "M20 6L9 17l-5-5",
  globe: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 0c3 3 3 17 0 20M2 12h20",
  lock: "M6 10V8a6 6 0 1112 0v2M5 10h14v11H5V10z",
  brain: "M9 3a4 4 0 00-4 4 4 4 0 000 8 4 4 0 004 4h6a4 4 0 004-4 4 4 0 000-8 4 4 0 00-4-4H9z",
  user: "M20 21a8 8 0 10-16 0M12 11a4 4 0 100-8 4 4 0 000 8z",
  trash: "M3 6h18M8 6V4h8v2m-9 0l1 15h8l1-15",
  download: "M12 3v12m0 0l-4-4m4 4l4-4M4 21h16",
  search: "M21 21l-4.3-4.3M11 19a8 8 0 100-16 8 8 0 000 16z",
  message: "M4 5h16v10H7l-3 3V5z",
};

function Icon({ name = "shield", className = "h-5 w-5", strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name] || paths.shield} />
    </svg>
  );
}

export default Icon;
