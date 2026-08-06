import { Box, Typography } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";

import JavascriptIcon from "@mui/icons-material/Javascript";
import DataObjectIcon from "@mui/icons-material/DataObject"; // for Node-like
import StorageIcon from "@mui/icons-material/Storage"; // MySQL

export default function SkillsCard() {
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
        <CodeIcon sx={{ color: "primary.main" }} />
        <Typography sx={{ fontSize: 22, fontWeight: 800 }}>
          Skills
        </Typography>
      </Box>

      {/* GRID */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: 2,
        }}
      >
        {/* React */}
        <Box sx={skillBox}>
          <CodeIcon sx={{ color: "#22C55E" }} />
          <Typography>React.js</Typography>
        </Box>

        {/* JavaScript */}
        <Box sx={skillBox}>
          <JavascriptIcon sx={{ color: "#F7DF1E" }} />
          <Typography>JavaScript</Typography>
        </Box>

        {/* Node.js */}
        <Box sx={skillBox}>
          <CodeIcon sx={{ color: "#22C55E" }} />
          <Typography>Node.js</Typography>
        </Box>

        {/* TypeScript */}
        <Box sx={skillBox}>
          <CodeIcon sx={{ color: "#3178C6" }} />
          <Typography>TypeScript</Typography>
        </Box>

        {/* MySQL */}
        <Box sx={skillBox}>
          <StorageIcon sx={{ color: "#00A1E0" }} />
          <Typography>MySQL</Typography>
        </Box>

        {/* Java */}
        <Box sx={skillBox}>
          <CodeIcon sx={{ color: "#F89820" }} />
          <Typography>Java</Typography>
        </Box>
      </Box>
    </Box>
  );
}

/* reusable style */
const skillBox = {
  display: "flex",
  alignItems: "center",
  gap: 1.5,
  p: 2,
  borderRadius: 2,
  backgroundColor: "#1E293B",
  border: "1px solid rgba(34,197,94,0.1)",
  cursor: "pointer",
  transition: "0.2s",
  "&:hover": {
    transform: "translateY(-3px)",
    borderColor: "#22C55E",
  },
};