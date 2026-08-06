import { Box, IconButton, Button } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import EmailIcon from "@mui/icons-material/Email";

export default function ProfileActions() {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: { xs: "center", sm: "space-between" },
        alignItems: "center",
        gap: 2,
      }}
    >
      {/* LEFT: SOCIAL ICONS */}
      <Box sx={{ display: "flex", gap: 1 }}>
        <IconButton sx={{ color: "primary.main" }}>
          <GitHubIcon />
        </IconButton>

        <IconButton sx={{ color: "primary.main" }}>
          <LinkedInIcon />
        </IconButton>

        <IconButton sx={{ color: "primary.main" }}>
          <InstagramIcon />
        </IconButton>

        <IconButton sx={{ color: "primary.main" }}>
          <EmailIcon />
        </IconButton>
      </Box>

      {/* RIGHT: RESUME BUTTON */}
      <Button
        variant="contained"
        sx={{
          backgroundColor: "primary.main",
          color: "#0F172A",
          fontWeight: 700,
          px: 4,
          py: 1.2,
          borderRadius: 999, // fully rounded pill button
          textTransform: "none",
          width: { xs: "100%", sm: "auto" },
          "&:hover": {
            backgroundColor: "primary.dark",
          },
        }}
      >
        Download Resume
      </Button>
    </Box>
  );
}