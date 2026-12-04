import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { pageHref } from "@/constants/routes";

interface ListPaginationProps {
  readonly basePath: string;
  readonly page: number;
  readonly totalPages: number;
}

function visiblePages(page: number, totalPages: number) {
  const maxVisiblePages = 7;
  if (totalPages <= maxVisiblePages) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const start = Math.min(Math.max(page - 1, 2), totalPages - 3);
  return [1, start, start + 1, start + 2, totalPages];
}

export function ListPagination({ basePath, page, totalPages }: ListPaginationProps) {
  if (totalPages <= 1) return null;

  const pages = visiblePages(page, totalPages);
  return (
    <Pagination aria-label="Sayfalama">
      <PaginationContent className="flex-wrap justify-center">
        {page > 1 && (
          <PaginationItem>
            <PaginationPrevious
              href={pageHref(basePath, page - 1)}
              aria-label="Önceki sayfa"
              text="Önceki"
              rel="prev"
            />
          </PaginationItem>
        )}
        {pages.map((number, index) => {
          const previous = pages[index - 1];
          return (
            <PaginationItems
              key={number}
              number={number}
              gap={previous !== undefined && number > previous + 1}
              active={number === page}
              href={pageHref(basePath, number)}
            />
          );
        })}
        {page < totalPages && (
          <PaginationItem>
            <PaginationNext
              href={pageHref(basePath, page + 1)}
              aria-label="Sonraki sayfa"
              text="Sonraki"
              rel="next"
            />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}

interface PaginationItemsProps {
  readonly number: number;
  readonly gap: boolean;
  readonly active: boolean;
  readonly href: string;
}

function PaginationItems({ number, gap, active, href }: PaginationItemsProps) {
  return (
    <>
      {gap && (
        <PaginationItem aria-hidden="true">
          <PaginationEllipsis />
        </PaginationItem>
      )}
      <PaginationItem>
        <PaginationLink href={href} isActive={active} aria-label={`Sayfa ${number}`}>
          {number}
        </PaginationLink>
      </PaginationItem>
    </>
  );
}
