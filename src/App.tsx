import { useEffect, useMemo, useState } from 'react';
import {
  Autocomplete,
  Box,
  Card,
  TextField,
  Typography,
  CircularProgress,
} from '@mui/material';
import type { User } from './types';
import { formatDisplayName } from './formatUserName';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(USERS_URL);
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data = (await res.json()) as User[];

        if (!alive) return;
        setUsers(data);
      } catch (e) {
        if (!alive) return;
        setError(e instanceof Error ? e.message : 'Unknown error');
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();

    return () => {
      alive = false;
    };
  }, []);

  const options = useMemo(() => {
    // alphabetical by last name (based on formatted display)
    return [...users].sort((a, b) =>
      formatDisplayName(a.name).localeCompare(formatDisplayName(b.name))
    );
  }, [users]);

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
      }}
    >
      <Card sx={{ width: 500, p: 4, boxShadow: 3 }}>
        <Typography variant="h5" fontWeight={600} gutterBottom>
          React Developer Assessment
        </Typography>

        <Autocomplete
          options={options}
          value={selected}
          onChange={(_, newValue) => setSelected(newValue)}
          getOptionLabel={(u) => formatDisplayName(u.name)}
          isOptionEqualToValue={(a, b) => a.id === b.id}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Name"
              fullWidth
              error={Boolean(error)}
              helperText={error ?? ' '}
              InputProps={{
                ...params.InputProps,
                endAdornment: (
                  <>
                    {loading ? <CircularProgress size={18} /> : null}
                    {params.InputProps.endAdornment}
                  </>
                ),
              }}
            />
          )}
          sx={{ mt: 2 }}
        />

        {selected && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="subtitle1" fontWeight={600}>
              Address
            </Typography>

            <Typography sx={{ mt: 1 }}>
              {selected.address.street}
              <br />
              {selected.address.suite}
              <br />
              {selected.address.city} {selected.address.zipcode}
            </Typography>
          </Box>
        )}
      </Card>
    </Box>
  );
}

export default App;
