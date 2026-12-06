import { Link } from "react-router";
import { Plane } from "lucide-react";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-foreground">
      <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-blush/80 to-sky text-primary-glow shadow-sm ring-1 ring-white/80">
        <Plane className="size-4" />
      </span>
      <span className="truncate">Flight Price Notifier</span>
    </Link>
  );
}
