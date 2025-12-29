

"use client";

import { useEffect, useState } from "react";
import useUsersStore from "../src/store/usersStore";
import { useRouter } from "next/navigation";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TextField, Button, Pagination, Box, Typography
} from "@mui/material";

export default function UsersPage() {
  const fetchUsers = useUsersStore((state) => state.fetchUsers);
  const users = useUsersStore((state) => state.users);
  const total = useUsersStore((state) => state.total);
  const limit = useUsersStore((state) => state.limit);
  const page = useUsersStore((state) => state.page);
const [debouncedSearch, setDebouncedSearch] = useState('');
  const [search, setSearch] = useState("");
  const router = useRouter();
  const totalPages = Math.ceil(total / limit);

 useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500); // 500ms debounce

    return () => {
      clearTimeout(handler); // cleanup previous timeout
    };
  }, [search]);

  // Fetch users when page or debounced search changes
  useEffect(() => {
    fetchUsers(page, debouncedSearch);
  }, [page, debouncedSearch]);

  const handleSearchChange = (e) => {
     setSearch(e.target.value.toLowerCase());
  };

  const handlePageChange = (event, value) => {
    fetchUsers(value - 1, search);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>Users List</Typography>

      <TextField
        label="Search Users"
        variant="outlined"
        fullWidth
        value={search}
        onChange={handleSearchChange}
        sx={{ mb: 3 }}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Gender</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Company</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.firstName} {user.lastName}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.gender}</TableCell>
                <TableCell>{user.phone}</TableCell>
                <TableCell>{user.company?.name}</TableCell>
                <TableCell>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => router.push(`/users/${user.id}`)}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
        <Pagination
          count={totalPages}
          page={page + 1}
          onChange={handlePageChange}
          color="primary"
        />
      </Box>
    </Box>
  );
}
