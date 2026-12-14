import Link from "next/link";
import { Layers3 } from "lucide-react";
export function Brand() {
  return (
    <Link className="brand" href="/">
      <span>
        <Layers3 size={23} />
      </span>
      SAT Studio
    </Link>
  );
}
