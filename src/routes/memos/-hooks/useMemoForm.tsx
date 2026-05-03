import { useRouter } from '@tanstack/react-router';
import { useState, type SubmitEvent } from 'react';
import { useLocalStorage } from 'react-use';
import { toast } from 'sonner';

import { MEMOS_KEY } from '@/constants/memo';

import type { Memo, MemoDto } from '../-types/Memo';

export function useMemoAdd() {
  const router = useRouter();

  const [_, setMemoList] = useLocalStorage<Memo[]>(MEMOS_KEY); // storage
  const [memo, setMemo] = useState<MemoDto>({ title: '', content: '' }); // ui

  function handleCancel() {
    router.history.back();
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!memo.title || !memo.content) return toast.warning('Title and content are required');

    setMemoList((prev: Memo[]) => [...prev, { id: Date.now(), ...memo, isComplete: false }]); // storage
    setMemo({ title: '', content: '' }); // ui
    toast.success('Memo added successfully'); // ui
  }

  return {
    memo,
    setMemo,

    handleSubmit,
    handleCancel,
  };
}

export function useMemoEdit({ id, ...dto }: Memo) {
  const router = useRouter();

  const [_, setMemoList] = useLocalStorage<Memo[]>(MEMOS_KEY); // storage
  const [memo, setMemo] = useState<MemoDto>(dto); // ui

  function handleCancel() {
    router.history.back();
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!memo.title || !memo.content) return toast.warning('Title and content are required');

    setMemoList((prev: Memo[]) =>
      prev.map((memoItem) => {
        if (memoItem.id === id) return { ...memoItem, ...memo };
        else return memoItem;
      }),
    ); // storage
    toast.success('Memo updated successfully'); // ui

    handleCancel();
  }

  return {
    memo,
    setMemo,

    handleSubmit,
    handleCancel,
  };
}
