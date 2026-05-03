import type { SubmitEvent } from 'react';

import { Search } from '@mui/icons-material';
import { Box, Button, TextField } from '@mui/material';

type MemoSearchProps = {
  searchText: string;
  setSearchText: (text: string) => void;
  onSearch: (event: SubmitEvent<HTMLFormElement>) => void;
  onReset: () => void;
};

function MemoSearch({ searchText, setSearchText, onSearch, onReset }: MemoSearchProps) {
  return (
    <Box component="form" onSubmit={onSearch} sx={{ display: 'flex', alignItems: 'flex-end' }}>
      <Search sx={{ color: 'action.active', mr: 1, my: 0.5 }} />
      <TextField
        id="input-with-sx"
        label="Search"
        variant="standard"
        fullWidth
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      <Button onClick={onReset}>Reset</Button>
      <Button type="submit" variant="contained">
        Search
      </Button>
    </Box>
  );
}

export default MemoSearch;

// import SearchIcon from '@mui/icons-material/Search';
// import InputBase from '@mui/material/InputBase';
// import { alpha, styled } from '@mui/material/styles';

// const Search = styled('div')(({ theme }) => ({
//   position: 'relative',
//   borderRadius: theme.shape.borderRadius,
//   backgroundColor: alpha(theme.palette.common.white, 0.15),
//   '&:hover': {
//     backgroundColor: alpha(theme.palette.common.white, 0.25),
//   },
//   marginRight: theme.spacing(2),
//   marginLeft: 0,
//   width: '100%',
//   [theme.breakpoints.up('sm')]: {
//     marginLeft: theme.spacing(3),
//     width: 'auto',
//   },
// }));

// const SearchIconWrapper = styled('div')(({ theme }) => ({
//   padding: theme.spacing(0, 2),
//   height: '100%',
//   position: 'absolute',
//   pointerEvents: 'none',
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'center',
// }));

// const StyledInputBase = styled(InputBase)(({ theme }) => ({
//   color: 'inherit',
//   width: '100%',
//   '& .MuiInputBase-input': {
//     padding: theme.spacing(1, 1, 1, 0),
//     // vertical padding + font size from searchIcon
//     paddingLeft: `calc(1em + ${theme.spacing(4)})`,
//     transition: theme.transitions.create('width'),
//     width: '100%',
//     [theme.breakpoints.up('md')]: {
//       width: '20ch',
//     },
//   },
// }));

// export default function MemoSearch() {
//   return (
//     <Search>
//       <SearchIconWrapper>
//         <SearchIcon />
//       </SearchIconWrapper>
//       <StyledInputBase placeholder="Search…" inputProps={{ 'aria-label': 'search' }} />
//     </Search>
//   );
// }
