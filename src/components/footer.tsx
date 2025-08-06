import Link from "next/link";
import { Coffee } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Coffee className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built for Café AURA. All rights reserved. &copy; {new Date().getFullYear()}
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
          <Link href="#" className="hover:text-foreground">Instagram</Link>
          <Link href="#" className="hover:text-foreground">Facebook</Link>
          <Link href="#" className="hover:text-foreground">Twitter</Link>
        </div>
      </div>
    </footer>
  );
}
