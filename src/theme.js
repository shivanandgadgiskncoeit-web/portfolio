import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0F172A",
      paper: "#1E293B",
    },
    primary: {
      main: "#22C55E",
    },
    success: {
      main: "#16A34A",
    },
    text: {
      primary: "#ffffff",
    },
  },
});

export default theme;