import { useState } from "react";
import { Box, IconButton, Button, Snackbar, Alert } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import EmailIcon from "@mui/icons-material/Email";

const EMAIL_LINK = "https://mail.google.com/mail/?view=cm&fs=1&to=shivanandgadgi.skncoe.it@gmail.com";

export default function ProfileActions() {
  const [resumeToastOpen, setResumeToastOpen] = useState(false);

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
        <IconButton
          component="a"
          href="https://github.com/shivanandgadgiskncoeit-web"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: "primary.main" }}
        >
          <GitHubIcon />
        </IconButton>

        <IconButton
          component="a"
          href="https://www.linkedin.com/in/shivanand-gadgi-364057232"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: "primary.main" }}
        >
          <LinkedInIcon />
        </IconButton>

        <IconButton
          component="a"
          href="https://www.instagram.com/shivanand_5885?igsh=MWV6NW1leHFkMXRicA=="
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: "primary.main" }}
        >
          <InstagramIcon />
        </IconButton>

        <IconButton
          component="a"
          href={EMAIL_LINK}
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: "primary.main" }}
        >
          <EmailIcon />
        </IconButton>
      </Box>

      {/* RIGHT: RESUME BUTTON */}
      <Button
        variant="contained"
        onClick={() => setResumeToastOpen(true)}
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

      <Snackbar
        open={resumeToastOpen}
        autoHideDuration={6000}
        onClose={() => setResumeToastOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setResumeToastOpen(false)}
          severity="info"
          variant="filled"
          sx={{
            backgroundColor: "#0B1220",
            color: "#fff",
            border: "1px solid rgba(34,197,94,0.35)",
            boxShadow: "0 16px 40px -8px rgba(0,0,0,0.8), 0 0 20px rgba(34,197,94,0.15)",
            "& .MuiAlert-icon": { color: "primary.main" },
          }}
        >
          Resume's getting a final polish ✨ — happy to send it directly, just{" "}
          <Box
            component="a"
            href={EMAIL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: "primary.main", fontWeight: 700, textDecoration: "underline" }}
          >
            email me
          </Box>
          .
        </Alert>
      </Snackbar>
    </Box>
  );
}
