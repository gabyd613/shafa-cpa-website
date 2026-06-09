import type { Service } from "@/lib/services";

type Props = {
  slug: Service["slug"];
  className?: string;
};

export function ServiceIcon({ slug, className }: Props) {
  const shared = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (slug) {
    case "tax-preparation":
      return (
        <svg {...shared}>
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <path d="M14 2v6h6M8 13h8M8 17h5" />
          <path d="M9 9h2" />
        </svg>
      );
    case "bookkeeping":
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M6 16l3-4 3 3 4-6 3 5" />
        </svg>
      );
    case "payroll":
      return (
        <svg {...shared}>
          <circle cx="12" cy="8" r="3" />
          <path d="M6 20v-1a4 4 0 014-4h4a4 4 0 014 4v1" />
          <path d="M16 11h4M18 9v4" />
        </svg>
      );
    case "advisory":
      return (
        <svg {...shared}>
          <path d="M12 3l2.4 4.8 5.4.8-3.9 3.8.9 5.3L12 15.8 7.2 17.7l.9-5.3-3.9-3.8 5.4-.8L12 3z" />
        </svg>
      );
    default:
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}
