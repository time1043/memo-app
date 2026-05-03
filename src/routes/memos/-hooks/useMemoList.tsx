import { useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type SubmitEvent } from 'react';
import { useLocalStorage } from 'react-use';
import { toast } from 'sonner';

import { MEMOS_KEY } from '@/constants/memo';

import type { Memo } from '../-types/Memo';

import { mockMemoList } from '../-mock/memo';

export function useMemoList({ q }: { q?: string }) {
  const navigate = useNavigate();

  // const [memoList, setMemoList] = useState<Memo[]>(mockMemoList);
  const [memoList, setMemoList] = useLocalStorage<Memo[]>(MEMOS_KEY, mockMemoList);
  const [filteredMemoList, setFilteredMemoList] = useState<Memo[]>(memoList || []);

  const [searchText, setSearchText] = useState<string>(q || '');

  useEffect(() => {
    if (q) filterMemoList();
    if (q === '') navigate({ to: '.' });
  }, []);

  function filterMemoList() {
    const newList = memoList?.filter((memoItem) =>
      memoItem.title.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilteredMemoList(newList || []); // ui
  }

  function handleSearch(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    filterMemoList();
    navigate({ to: '.', search: { q: searchText } }); // router
  }

  function handleReset() {
    setSearchText(''); // ui
    setFilteredMemoList(memoList || []); // ui
  }

  function handleToggle(id: number) {
    const newList = memoList?.map((memo) =>
      memo.id === id ? { ...memo, isComplete: !memo.isComplete } : memo,
    );
    setMemoList(newList || []); // storage
    setFilteredMemoList(newList || []); // ui
  }

  function handleRemove(id: number) {
    const filteredMemoList = memoList?.filter((memoItem) => memoItem.id !== id);
    setMemoList(filteredMemoList || []); // storage
    setFilteredMemoList(filteredMemoList || []); // ui
    toast.success('Memo removed successfully'); // ui
  }

  return {
    // memoList,
    // setMemoList,

    filteredMemoList,
    // setFilteredMemoList,

    searchText,
    setSearchText,

    handleSearch,
    handleReset,
    handleToggle,
    handleRemove,
  };
}
