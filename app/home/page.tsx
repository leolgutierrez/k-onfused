"use client";

import { AppBar, Toolbar, IconButton, Avatar, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen flex flex-col">
      <AppBar position="static" sx={{ backgroundColor: "#1E293B" }}>
        <Toolbar>
          <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            DmGames
          </Typography>

          <Avatar alt="User Avatar" />
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="xl"
        className="flex-1 bg-black flex flex-col justify-center items-center"
      >
<Link href="/game">
  <Box
    className="
      flex flex-col items-center bg-[#303436] rounded-xl p-6
      w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl
      cursor-pointer transition-transform duration-300 hover:scale-105
    "
  >
    <Typography
      variant="h3"
      className="text-white tittle-font text-center mb-4 no-underline"
    >
      K-onfused
    </Typography>

    <img
      src="/keyboard-green.png"
      alt="Keyboard logo"
      className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56"
    />
  </Box>
</Link>

      </Container>
    </div>
  );
}
