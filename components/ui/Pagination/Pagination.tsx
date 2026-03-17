import Link from 'next/link';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;

  // Build an array of page numbers to display, e.g. [1, 2, 3, '...', 8]
  const pages: (number | '...')[] = [];
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return (
    <nav
      className="mt-12 flex items-center justify-center gap-2"
      aria-label="Paginación de propiedades"
    >
      {/* Previous */}
      {currentPage > 1 ? (
        <Link
          href={`?page=${currentPage - 1}`}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-nordic-dark/10 bg-white text-nordic-muted shadow-sm transition-all hover:border-mosque hover:text-mosque hover:shadow-md"
          aria-label="Página anterior"
        >
          <span className="material-icons text-xl">chevron_left</span>
        </Link>
      ) : (
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-nordic-dark/5 bg-white/50 text-nordic-muted/40 cursor-not-allowed">
          <span className="material-icons text-xl">chevron_left</span>
        </span>
      )}

      {/* Page numbers */}
      {pages.map((page, idx) =>
        page === '...' ? (
          <span
            key={`ellipsis-${idx}`}
            className="flex h-10 w-10 items-center justify-center text-nordic-muted"
          >
            …
          </span>
        ) : page === currentPage ? (
          <span
            key={page}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-nordic-dark text-white text-sm font-medium shadow-lg shadow-nordic-dark/10"
            aria-current="page"
          >
            {page}
          </span>
        ) : (
          <Link
            key={page}
            href={`?page=${page}`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-nordic-dark/10 bg-white text-nordic-muted text-sm font-medium shadow-sm transition-all hover:border-mosque hover:text-mosque hover:shadow-md"
          >
            {page}
          </Link>
        )
      )}

      {/* Next */}
      {currentPage < totalPages ? (
        <Link
          href={`?page=${currentPage + 1}`}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-nordic-dark/10 bg-white text-nordic-muted shadow-sm transition-all hover:border-mosque hover:text-mosque hover:shadow-md"
          aria-label="Página siguiente"
        >
          <span className="material-icons text-xl">chevron_right</span>
        </Link>
      ) : (
        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-nordic-dark/5 bg-white/50 text-nordic-muted/40 cursor-not-allowed">
          <span className="material-icons text-xl">chevron_right</span>
        </span>
      )}
    </nav>
  );
}
