import { Box, colors } from '@mui/material';
import List from '@mui/material/List';
import { Link } from '@tanstack/react-router';

import { useMemoList } from '@/hooks/memo/useMemoList';

import MemoListItem from './MemoListItem';
import MemoSearch from './MemoSearch';

type MemoSearchProps = {
  q?: string;
};

// https://mui.com/material-ui/react-list/#align-list-items
function MemoList({ q }: MemoSearchProps) {
  const {
    filteredMemoList,
    searchText,
    setSearchText,
    handleSearch,
    handleReset,
    handleToggle,
    handleRemove,
  } = useMemoList({ q });

  return (
    <>
      <MemoSearch
        {...{ searchText, setSearchText }}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
        {filteredMemoList &&
          filteredMemoList.map((memoItem) => (
            <MemoListItem
              {...{ memoItem }}
              onToggle={handleToggle}
              onRemove={handleRemove}
              key={memoItem.id}
            />
          ))}
        {(!filteredMemoList || filteredMemoList.length === 0) && (
          <Box sx={{ padding: 1, textAlign: 'center' }}>
            Not found, try to{' '}
            <Link to="/memos/add" style={{ color: colors.blue[600], textDecoration: 'underline' }}>
              add one
            </Link>
          </Box>
        )}
      </List>
    </>
  );
}

export default MemoList;
