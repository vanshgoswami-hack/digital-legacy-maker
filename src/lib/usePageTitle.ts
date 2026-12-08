import { useEffect } from "react";

const BASE = "Digital Legacy Manager";

/** Set document.title from a client component. Server metadata in layout.tsx covers SSR. */
export function usePageTitle(page: string) {
  useEffect(() => {
    document.title = `${page} · ${BASE}`;
    return () => { document.title = BASE; };
  }, [page]);
}
