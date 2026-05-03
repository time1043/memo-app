import type { ChangeEvent, Dispatch, SetStateAction, SubmitEvent } from 'react';

import { Box, Button, Stack, TextField } from '@mui/material';

import type { MemoDto } from '../../-types/Memo';

type MemoFormProps = {
  memo: MemoDto;
  // setMemo: (memo: MemoDto) => void;
  setMemo: Dispatch<SetStateAction<MemoDto>>;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
  onCancel: () => void;
};

// https://v7.mui.com/material-ui/react-text-field/#multiline
function MemoForm({ memo, setMemo, onSubmit, onCancel }: MemoFormProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    // setMemo({ ...memo, [name]: value });
    setMemo((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <Box component="form" onSubmit={onSubmit} sx={{ padding: 1 }}>
      <Stack spacing={2}>
        <TextField
          label="Title"
          variant="outlined"
          fullWidth
          name="title"
          value={memo.title}
          onChange={handleChange}
          // onChange={(e) => setMemo({ ...memo, title: e.target.value })}
        />
        <TextField
          label="Content"
          multiline
          fullWidth
          name="content"
          value={memo.content}
          onChange={handleChange}
          // onChange={(e) => setMemo({ ...memo, content: e.target.value })}
        />

        <Stack direction="row" spacing={2} sx={{ justifyContent: 'flex-end' }}>
          <Button onClick={onCancel}>Cancel</Button>
          <Button type="submit" variant="contained">
            Submit
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}

export default MemoForm;
