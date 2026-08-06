import { Box, Typography, Divider } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";

export default function EducationCard() {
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
        <SchoolIcon sx={{ color: "primary.main" }} />
        <Typography sx={{ fontSize: 22, fontWeight: 800 }}>
          Education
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
            B.E. in Information Technology
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            Smt. Kashibai Navale College of Engineering, Pune
          </Typography>
        </Box>

        <Typography sx={{ fontWeight: 600, color: "text.secondary" }}>
          2020 – 2023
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
            Diploma In Computer Science
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            Government Polytechnic, Solapur
          </Typography>
        </Box>

        <Typography sx={{ fontWeight: 600, color: "text.secondary" }}>
          2017 – 2020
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
            S.S.C. (10th)
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
            Valentine Circle English Medium School, Solapur
          </Typography>
        </Box>

        <Typography sx={{ fontWeight: 600, color: "text.secondary" }}>
          Pass Out 2017
        </Typography>
      </Box>
    </Box>
  );
}