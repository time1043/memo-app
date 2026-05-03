import { createFileRoute, notFound } from '@tanstack/react-router';

import type { Memo } from '@/types/Memo';

import { MEMOS_KEY } from '@/constants/memo';
import MemoForm from '@/features/memo/form/MemoForm';
import { useMemoEdit } from '@/hooks/memo/useMemoForm';
import NotFound from '@/ui/error/NotFound';

// https://tanstack.com/router/latest/docs/guide/path-params#path-params-in-loaders
// https://tanstack.com/router/latest/docs/guide/path-params#path-params-in-components
export const Route = createFileRoute('/memos/$memoId')({
  component: RouteComponent,
  notFoundComponent: NotFound,
  loader: async ({ params }) => {
    const { memoId } = params;

    // const [memoList, _] = useLocalStorage<Memo[]>(MEMOS_KEY); // storage
    const raw = localStorage.getItem(MEMOS_KEY);
    const memoList: Memo[] = raw ? JSON.parse(raw) : [];

    const memo = memoList?.find((memoItem) => memoItem.id === Number(memoId));
    if (!memo) throw notFound({ data: `Memo with id ${memoId} not found` });
    return memo;
  },
});

// https://tanstack.com/router/latest/docs/guide/path-params
// https://tanstack.com/router/latest/docs/guide/path-params#navigating-with-path-params
function RouteComponent() {
  // const { memoId } = Route.useParams();
  const { id, ...dto } = Route.useLoaderData();

  const { memo, setMemo, handleSubmit, handleCancel } = useMemoEdit({ id, ...dto });

  return <MemoForm {...{ memo, setMemo }} onSubmit={handleSubmit} onCancel={handleCancel} />;
}
