import DeleteIcon from '@mui/icons-material/Delete';
import { Checkbox, IconButton, ListItemButton, ListItemIcon } from '@mui/material';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';

import ConfirmDialog from '@/components/ConfirmDialog';

import type { Memo } from '../../-types/Memo';

type MemoListItemProps = {
  memoItem: Memo;
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
};

function MemoListItem({ memoItem, onToggle, onRemove }: MemoListItemProps) {
  const navigate = useNavigate();
  const [dialogOpen, setDialogOpen] = useState(false); // ui

  function handleCheckboxChange(e: React.ChangeEvent<HTMLInputElement>) {
    // Event bubbling
    e.stopPropagation();
    onToggle(memoItem.id);
  }

  function handleRemoveClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    setDialogOpen(true); // ui
  }

  function handleConfirmRemove() {
    onRemove(memoItem.id); // storage
    setDialogOpen(false); // ui
  }

  return (
    <>
      <ListItem
        disablePadding
        disableGutters
        secondaryAction={
          <IconButton aria-label="comment" onClick={handleRemoveClick}>
            <DeleteIcon />
          </IconButton>
        }
        onClick={() =>
          navigate({ to: '/memos/$memoId', params: { memoId: memoItem.id.toString() } })
        }
      >
        <ListItemButton dense>
          <ListItemIcon>
            <Checkbox
              edge="end"
              onClick={(e) => e.stopPropagation()}
              onChange={handleCheckboxChange}
              checked={memoItem.isComplete}
            />
          </ListItemIcon>
          <ListItemText primary={memoItem.title} secondary={memoItem.content} />
        </ListItemButton>
      </ListItem>
      <Divider variant="middle" component="li" />

      <ConfirmDialog
        open={dialogOpen}
        title="Confirm Delete"
        message={`Are you sure you want to delete "${memoItem.title}"?`}
        onConfirm={handleConfirmRemove}
        onCancel={() => setDialogOpen(false)}
      />
    </>
  );
}

export default MemoListItem;
