import { createFileRoute } from '@tanstack/react-router';

import MemoList from '@/features/memo/list/MemoList';

type memoListSearchParams = {
  q?: string;
};

export const Route = createFileRoute('/memos/')({
  component: RouteComponent,
  validateSearch: (search: Record<string, string>): memoListSearchParams => ({ q: search.q }),
});

// https://tanstack.com/router/latest/docs/guide/search-params#writing-search-params
// https://tanstack.com/router/latest/docs/guide/search-params#reading-search-params
function RouteComponent() {
  const { q } = Route.useSearch();

  return <MemoList {...{ q }} />;
}
