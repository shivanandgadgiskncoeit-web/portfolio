import { Box, Typography, Divider } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import WorkIcon from "@mui/icons-material/Work";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

function StatItem({ icon, label, value }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
      <Box sx={{ color: "primary.main", display: "flex" }}>{icon}</Box>
      <Box sx={{ textAlign: "left" }}>
        <Typography sx={{ fontSize: 11, color: "text.secondary", lineHeight: 1.2 }}>
          {label}
        </Typography>
        <Typography sx={{ fontWeight: 600, fontSize: 14 }}>{value}</Typography>
      </Box>
    </Box>
  );
}

export default function ProfileHeader() {
  return (
    <Box sx={{ minWidth: 0 }}>
      {/* NAME */}
      <Typography sx={{ fontSize: { xs: 24, sm: 30 }, fontWeight: 800 }}>
        Shivanand Gadgi
      </Typography>

      {/* ROLE */}
      <Typography
        sx={{
          fontSize: { xs: 14, sm: 15 },
          color: "primary.main",
          fontWeight: 600,
          mt: 0.5,
        }}
      >
        Full Stack Developer • Node • React
      </Typography>

      {/* LOCATION + ROLE + EXPERIENCE */}
      <Box
        sx={{
          mt: 2.5,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: { xs: "center", sm: "flex-start" },
          alignItems: { xs: "flex-start", sm: "center" },
          mx: { xs: "auto", sm: 0 },
          width: { xs: "fit-content", sm: "auto" },
          gap: { xs: 1.5, sm: 3 },
        }}
      >
        <StatItem
          icon={<LocationOnIcon sx={{ fontSize: 18 }} />}
          label="Location"
          value="India 🇮🇳"
        />

        <Divider
          orientation="vertical"
          flexItem
          sx={{ display: { xs: "none", sm: "block" }, borderColor: "rgba(255,255,255,0.1)" }}
        />

        <StatItem
          icon={<WorkIcon sx={{ fontSize: 18 }} />}
          label="Role"
          value="Software Developer"
        />

        <Divider
          orientation="vertical"
          flexItem
          sx={{ display: { xs: "none", sm: "block" }, borderColor: "rgba(255,255,255,0.1)" }}
        />

        <StatItem
          icon={<AccessTimeIcon sx={{ fontSize: 18 }} />}
          label="Experience"
          value="1.5+ Years"
        />
      </Box>
    </Box>
  );
}
