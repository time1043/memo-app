import { createFileRoute } from '@tanstack/react-router';

import MemoForm from '@/features/memo/form/MemoForm';
import { useMemoAdd } from '@/hooks/memo/useMemoForm';

export const Route = createFileRoute('/memos/add')({ component: RouteComponent });

function RouteComponent() {
  const { memo, setMemo, handleSubmit, handleCancel } = useMemoAdd();

  return <MemoForm {...{ memo, setMemo }} onSubmit={handleSubmit} onCancel={handleCancel} />;
}
