import { Box } from "@mui/material";
import ProfileHeader from "./ProfileHeader";
import ProfileActions from "./ProfileActions";

export default function ProfileCard() {
  return (
    <Box
      sx={{
        maxWidth: 1100,
        mx: "auto",
        mt: { xs: 3, sm: 6 },
        backgroundColor: "background.paper",
        borderRadius: 3,
        p: { xs: 3, sm: 4 },
        boxShadow: "0 20px 40px -16px rgba(0,0,0,0.6)",
      }}
    >
      {/* AVATAR + INFO */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "stretch", sm: "center" },
          textAlign: { xs: "center", sm: "left" },
          gap: 3,
        }}
      >
        <Box
          component="img"
          src="/profile.jpg"
          alt="Shivanand Gadgi"
          sx={{
            width: { xs: 120, sm: 140 },
            height: { xs: 120, sm: 140 },
            flexShrink: 0,
            alignSelf: "center",
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid rgba(255,255,255,0.25)",
          }}
        />

        <ProfileHeader />
      </Box>

      {/* ACTIONS */}
      <Box sx={{ mt: 4 }}>
        <ProfileActions />
      </Box>
    </Box>
  );
}
