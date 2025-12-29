"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useAuthStore from "../src/store/authStore";
import Link from "next/link";
import {
  Box,
  Typography,
  Button,
  Stack,
  Paper
} from "@mui/material";

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setHydrated(true), 50);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (hydrated && !user?.accessToken) {
      router.push("/login");
    }
  }, [hydrated, user, router]);

  if (!hydrated) return <Typography>Loading...</Typography>;
  if (!user) return <Typography>Redirecting to login...</Typography>;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Paper elevation={3} sx={{ p: 5, textAlign: "center", minWidth: 300 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {user.firstName} 👋
        </Typography>

        <Typography variant="body1" sx={{ mb: 4 }}>
          Choose a section to continue
        </Typography>

        <Stack spacing={2}>
          <Button
            variant="contained"
            size="large"
            component={Link}
            href="/users"
          >
            Manage Users
          </Button>

          <Button
            variant="outlined"
            size="large"
            component={Link}
            href="/products"
          >
            Manage Products
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
