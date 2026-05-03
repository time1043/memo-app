import AddIcon from '@mui/icons-material/Add';
import ChecklistIcon from '@mui/icons-material/Checklist';
import HomeIcon from '@mui/icons-material/Home';
import { Toolbar } from '@mui/material';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { useLocation, useNavigate } from '@tanstack/react-router';
import { useEffect, useState, type ReactNode, type SyntheticEvent } from 'react';

import type { FileRouteTypes } from '@/routeTree.gen';

// type RoutePath = keyof RegisteredRouter['routesByPath'];
// type RoutePath = FileRouteTypes["fullPaths"]; // fullPaths, for example /memos/
type RoutePath = FileRouteTypes['to']; // to, for example /memos

type NavItem = { label: string; value: RoutePath; icon: ReactNode };

const navItems: NavItem[] = [
  { label: 'Home', value: '/', icon: <HomeIcon /> },
  { label: 'List', value: '/memos', icon: <ChecklistIcon /> },
  { label: 'Add', value: '/memos/add', icon: <AddIcon /> },
];

// https://mui.com/material-ui/react-bottom-navigation/#fixed-positioning
// https://mui.com/material-ui/react-app-bar/#fixed-placement
// https://mui.com/material-ui/material-icons/
function ButtomNav() {
  const pathname = useLocation().pathname as RoutePath;
  const navigate = useNavigate();

  const [value, setValue] = useState<RoutePath>(pathname);

  useEffect(() => {
    setValue(pathname);
  }, [pathname]);

  function handleChange(_event: SyntheticEvent, newValue: RoutePath) {
    setValue(newValue);
    navigate({ to: newValue });
  }

  return (
    <>
      {/* for placeholder */}
      <Toolbar />
      <BottomNavigation
        sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }}
        value={value}
        onChange={handleChange}
      >
        {navItems.map((item) => (
          <BottomNavigationAction {...item} key={item.value} />
        ))}
        {/* <BottomNavigationAction label="Home" value="/" icon={<HomeIcon />} />
        <BottomNavigationAction label="List" value="/memos" icon={<ChecklistIcon />} />
        <BottomNavigationAction label="Add" value="/memos/add" icon={<AddIcon />} /> */}
      </BottomNavigation>
    </>
  );
}

export default ButtomNav;
