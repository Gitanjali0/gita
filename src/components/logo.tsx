import { GraduationCap } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="ScoreSage Home">
      <GraduationCap className="h-7 w-7 text-primary" />
      <span className="font-headline text-2xl font-bold text-primary-foreground bg-primary px-2 py-1 rounded-md">
        ScoreSage
      </span>
    </Link>
  );
}
