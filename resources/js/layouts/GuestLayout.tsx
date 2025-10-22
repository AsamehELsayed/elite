import { ReactNode } from "react";
import { GuestNav } from "@/components/GuestNav";

interface GuestLayoutProps {
  children: ReactNode;
  showAdmin?: boolean;
}

export function GuestLayout({ children, showAdmin = false }: GuestLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <GuestNav showAdmin={showAdmin} />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2024 STORE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

