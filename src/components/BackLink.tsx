import Link from "next/link";
import type { ReactNode } from "react";
import { linkClasses } from "@/components/styles";

// The padding gives the small link a bigger tap area without moving the layout.
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={`${linkClasses} -my-2 self-start py-2 text-sm`}>
      ← {children}
    </Link>
  );
}
