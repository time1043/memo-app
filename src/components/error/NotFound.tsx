import type { NotFoundRouteProps } from '@tanstack/react-router';

import { Box, Button, Container, Typography } from '@mui/material';
import { Link } from '@tanstack/react-router';

import { Route } from '@/routes';

// https://tanstack.com/router/v1/docs/api/router/notFoundComponentComponent
function NotFound({ data }: NotFoundRouteProps) {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <Typography variant="h1" color="primary" fontWeight="bold">
          404
        </Typography>
        <Typography variant="h5" gutterBottom>
          Oops! Page Not Found
        </Typography>
        <Typography variant="body1" sx={{ mb: 4 }}>
          {typeof data === 'string'
            ? data
            : 'The page you are looking for might have been moved, deleted, or never existed.'}
        </Typography>
        <Button variant="contained" component={Link} to={Route.to} size="large">
          Back to Home
        </Button>
        {/* <Button variant="contained" size="large">
          <Link to="/" style={{ color: colors.blue[50], textDecoration: 'none' }}>
            Back to Home
          </Link>
        </Button> */}
      </Box>
    </Container>
  );
}

export default NotFound;
