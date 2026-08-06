import { Box, Typography, Divider } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";

export default function JourneyCard() {
  return (
    <Box
      sx={{
        maxWidth: 1100,
        mx: "auto",
        mt: { xs: 3, sm: 6 },
        backgroundColor: "background.paper",
        borderRadius: 3,
        p: { xs: 2.5, sm: 4 },
      }}
    >
      {/* TITLE */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
        <WorkIcon sx={{ color: "primary.main" }} />
        <Typography sx={{ fontSize: 22, fontWeight: 800 }}>
          Journey Professional
        </Typography>
      </Box>

      {/* ITEM 1 */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: { xs: 0.5, sm: 0 },
          py: 2,
        }}
      >
        <Box sx={{ textAlign: "left" }}>
          <Typography sx={{ fontWeight: 700 }}>
            Software Engineer - E2
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            Thinkitive Technology, Baner, Pune
          </Typography>
        </Box>

        <Typography sx={{ fontWeight: 600, color: "text.secondary" }}>
          2025 – Present
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

      {/* ITEM 2 */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: { xs: 0.5, sm: 0 },
          py: 2,
        }}
      >
        <Box sx={{ textAlign: "left" }}>
          <Typography sx={{ fontWeight: 700 }}>
            Frontend Developer
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            Suvidha Foundation, Remote
          </Typography>
        </Box>

        <Typography sx={{ fontWeight: 600, color: "text.secondary" }}>
          2022-2022
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)" }} />

      {/* ITEM 3 */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: { xs: 0.5, sm: 0 },
          py: 2,
        }}
      >
        <Box sx={{ textAlign: "left" }}>
          <Typography sx={{ fontWeight: 700 }}>
            Android Developer
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            Trilocode, Solapur
          </Typography>
        </Box>

        <Typography sx={{ fontWeight: 600, color: "text.secondary" }}>
          2019-2019
        </Typography>
      </Box>
    </Box>
  );
}