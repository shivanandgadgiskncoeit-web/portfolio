import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Box, Typography } from "@mui/material";
import ProfileCard from './components/ProfileCard'
import AboutCard from './components/AboutCard'
import EducationCard from './components/EducationCard'
import JourneyCard from './components/JourneyCard'
import SkillsCard from './components/SkillsCard'
import ProjectCard from './components/ProjectCard'

function App() {
  return (
    <Box sx={{ backgroundColor: "background.default", minHeight: "100vh", p: { xs: 1.5, sm: 3 } }}>
      <ProfileCard />
      <EducationCard />
      <JourneyCard/>
      <SkillsCard/>
      <ProjectCard/>
      <AboutCard />
    </Box>
  );
}
export default App
