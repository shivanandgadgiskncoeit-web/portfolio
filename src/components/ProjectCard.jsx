import { Box, Typography, Divider } from "@mui/material";
import FolderIcon from "@mui/icons-material/Folder";

const PROJECTS = [
  {
    title: "Armory Cisotronix",
    dateRange: "10 Feb 2025 – 6 July 2026",
    images: ["/image1.png", "/image2.png", "/image3.png"],
    description:
      "The ‘Armory’ software provides cybersecurity services that help organizations continuously check for security risks by simulating attacker behavior. Scan and monitor the company’s external assets (like websites, IPs, domains) for data leaks, vulnerabilities, or misconfigurations. Prioritize security risks and give actionable insights using AI. Provide “War Room” services (simulated cyberattacks) to test the organization’s defenses.",
    skills: ["Node.js", "React", "TypeScript", "JavaScript", "MySQL", "AWS [SQS, Lambda, S3 Bucket]"],
  },
  {
    title: "Line Leader",
    dateRange: "7 July 2026 – Current",
    images: ["/image4.png", "/image5.png", "/image6.png"],
    description:
      "A multi-tenant SaaS CRM built for childcare organizations to manage the full family lifecycle — from lead capture and enrollment through billing, communications, staffing, and reporting. Each client (childcare provider) runs on an isolated MySQL database, resolved at runtime, so no cross-tenant data mixing. Handles children's/family PII and payment data (not a healthcare/HIPAA system — no clinical records).",
    skills: ["React", "JavaScript", "Node.js", "MySQL"],
  },
];

function ProjectEntry({ project }) {
  return (
    <Box>
      {/* SCREENSHOTS FIRST */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
          gap: 2,
        }}
      >
        {project.images.map((src) => (
          <Box
            key={src}
            sx={{
              p: 0.75,
              borderRadius: 2.5,
              backgroundColor: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            <Box sx={{ borderRadius: 1.5, overflow: "hidden" }}>
              <Box
                component="img"
                src={src}
                sx={{
                  display: "block",
                  width: "100%",
                  height: { xs: 200, sm: 180 },
                  objectFit: "cover",
                  transition: "transform 0.3s ease",
                  cursor: "pointer",
                  "&:hover": {
                    transform: "scale(1.08)",
                  },
                }}
              />
            </Box>
          </Box>
        ))}
      </Box>

      {/* TITLE (NOW BELOW IMAGES) */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { xs: "flex-start", sm: "baseline" },
          justifyContent: "space-between",
          gap: 1,
          mt: 3,
        }}
      >
        <Typography sx={{ fontSize: 20, fontWeight: 700, textAlign: "left" }}>
          {project.title}
        </Typography>
        <Box
          sx={{
            px: 2,
            py: 0.7,
            borderRadius: 999,
            backgroundColor: "rgba(34,197,94,0.15)",
            color: "#22C55E",
            fontSize: 13,
            fontWeight: 600,
            border: "1px solid rgba(34,197,94,0.3)",
            whiteSpace: "nowrap",
          }}
        >
          {project.dateRange}
        </Box>
      </Box>

      {/* DESCRIPTION */}
      <Typography sx={{ color: "text.secondary", mt: 1, textAlign: "left" }}>
        {project.description}
      </Typography>

      {/* SKILLS */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.2, mt: 2 }}>
        {project.skills.map((skill) => (
          <Box
            key={skill}
            sx={{
              px: 2,
              py: 0.7,
              borderRadius: 999,
              backgroundColor: "rgba(34,197,94,0.15)",
              color: "#22C55E",
              fontSize: 13,
              fontWeight: 600,
              border: "1px solid rgba(34,197,94,0.3)",
            }}
          >
            {skill}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default function ProjectCard() {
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
      {/* TITLE HEADER (optional small section title) */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
        <FolderIcon sx={{ color: "primary.main" }} />
        <Typography sx={{ fontSize: 22, fontWeight: 800 }}>Projects</Typography>
      </Box>

      {PROJECTS.map((project, i) => (
        <Box key={project.title}>
          {i > 0 && <Divider sx={{ my: 4, borderColor: "rgba(255,255,255,0.08)" }} />}
          <ProjectEntry project={project} />
        </Box>
      ))}
    </Box>
  );
}
