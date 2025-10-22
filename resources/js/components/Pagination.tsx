import { router } from "@inertiajs/react";
import { Button } from "@/components/ui/button";

interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

interface PaginationProps {
  links: PaginationLink[];
  preserveScroll?: boolean;
}

export function Pagination({ links, preserveScroll = false }: PaginationProps) {
  const handlePageChange = (url: string | null) => {
    if (!url) return;
    router.get(url, {}, { preserveState: true, preserveScroll });
  };

  return (
    <div className="flex items-center justify-center gap-2">
      {links.map((link, index) => {
        if (link.label === "&laquo; Previous") {
          return (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(link.url)}
              disabled={!link.url}
            >
              Previous
            </Button>
          );
        }
        if (link.label === "Next &raquo;") {
          return (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(link.url)}
              disabled={!link.url}
            >
              Next
            </Button>
          );
        }
        return (
          <Button
            key={index}
            variant={link.active ? "default" : "outline"}
            size="sm"
            onClick={() => handlePageChange(link.url)}
            disabled={!link.url}
          >
            {link.label}
          </Button>
        );
      })}
    </div>
  );
}

