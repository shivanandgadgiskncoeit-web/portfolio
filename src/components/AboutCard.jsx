import { Box, Typography } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const HIGHLIGHTS = [
  "Full-Stack Developer with 1.5 years of experience building scalable, user-focused web applications",
  "Core stack: Node.js, Express.js, React.js, TypeScript, MySQL, and AWS",
  "Strong focus on REST APIs, backend development, database-driven applications, and cloud solutions",
  "Built secure, maintainable backend services and reusable React applications",
  "Hands-on with AWS services — SQS, Lambda, S3, and CloudWatch",
  "Uses AI in the dev workflow — Claude + MCP for Jira integration, plus personalized Markdown-based review guidelines built from real PR feedback to self-review code before submitting PRs",
  "Passionate about writing clean, scalable code and continuously improving technical skills",
];

export default function AboutCard() {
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
        <PersonIcon sx={{ color: "primary.main" }} />
        <Typography sx={{ fontSize: 22, fontWeight: 800 }}>
          About Me
        </Typography>
      </Box>

      {/* HIGHLIGHTS */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {HIGHLIGHTS.map((point) => (
          <Box
            key={point}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 1.5,
              textAlign: "left",
            }}
          >
            <CheckCircleIcon sx={{ color: "primary.main", fontSize: 18, mt: 0.3, flexShrink: 0 }} />
            <Typography sx={{ color: "text.secondary", lineHeight: 1.6 }}>
              {point}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
