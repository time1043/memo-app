import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { useNavigate } from '@tanstack/react-router';

// https://mui.com/material-ui/react-app-bar/
// https://mui.com/material-ui/react-typography/#api
function Navbar() {
  const navigate = useNavigate();

  return (
    <>
      {/* for placeholder */}
      <Toolbar />
      <AppBar position="fixed">
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1 }}
            onClick={() => navigate({ to: '/' })}
          >
            Memo App
          </Typography>
        </Toolbar>
      </AppBar>
    </>
  );
}

export default Navbar;
