import { type ReactNode, useState } from "react";

import {
  LockOutlined,
  MailOutlined,
  PersonOutlined,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import {
  Box,
  Button,
  Checkbox,
  createTheme,
  CssBaseline,
  FormControlLabel,
  GlobalStyles,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  ThemeProvider,
  Typography,
} from "@mui/material";

const ink = "#24175c";
const violet = "#5b3df5";
const amber = "#ffb627";
const ease = "0.7s cubic-bezier(.7,0,.2,1)";

const theme = createTheme({
  palette: { primary: { main: violet } },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: "Outfit, system-ui, sans-serif",
    button: { textTransform: "none", fontWeight: 600, fontSize: "1rem" },
  },
});

const adorn = (icon: ReactNode, end?: ReactNode) => ({
  input: {
    startAdornment: <InputAdornment position="start">{icon}</InputAdornment>,
    endAdornment: end && <InputAdornment position="end">{end}</InputAdornment>,
  },
});

function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const toggle = () => {
    setIsSignUp(!isSignUp);
    setPassword("");
    setShow(false);
  };

  const eye = (
    <IconButton
      aria-label={show ? "Hide password" : "Show password"}
      onClick={() => setShow(!show)}
      edge="end"
    >
      {show ? <VisibilityOff /> : <Visibility />}
    </IconButton>
  );

  const half = (x: string) => ({
    position: { md: "absolute" },
    top: 0,
    bottom: 0,
    left: 0,
    width: { md: "50%" },
    transform: { md: `translateX(${x})` },
    transition: `transform ${ease}`,
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles
        styles={`
          @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&display=swap');
          #root { width: 100%; max-width: none; margin: 0; padding: 0; }
          body { display: block; }
          @keyframes rise { from { opacity: 0; transform: translateY(12px); } }
          @media (prefers-reduced-motion: reduce) {
            * { animation: none !important; transition: none !important; }
          }
        `}
      />
      <Box
        sx={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          p: 2,
          background: `linear-gradient(135deg, ${ink}, ${violet})`,
        }}
      >
        <Box
          sx={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            width: "100%",
            maxWidth: 920,
            minHeight: { md: 620 },
            bgcolor: "#fff",
            borderRadius: 6,
            overflow: "hidden",
            boxShadow: "0 30px 80px rgba(10,0,50,.45)",
          }}
        >
          <Box
            sx={{
              ...half(isSignUp ? "0%" : "100%"),
              zIndex: 1,
              overflow: "hidden",
              bgcolor: ink,
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              p: { xs: 4, md: 6 },
            }}
          >
            <Box
              sx={{
                position: "absolute",
                width: 260,
                height: 260,
                borderRadius: "50%",
                bgcolor: amber,
                top: -110,
                right: isSignUp ? "60%" : -80,
                transition: `right ${ease}`,
                boxShadow: `0 0 0 40px ${amber}33, 0 0 0 80px ${amber}1a`,
              }}
            />
            <Box
              key={String(isSignUp)}
              sx={{ position: "relative", animation: "rise .6s .2s both" }}
            >
              <Typography variant="h3" component="p">
                {isSignUp
                  ? "Good to have you here"
                  : "Nice to see you again Shreyas"}
              </Typography>
              <Typography sx={{ mt: 2, mb: 4, opacity: 0.8 }}>
                {isSignUp
                  ? "Already have an account?"
                  : "Don’t have an account yet?"}
              </Typography>
              <Button
                variant="outlined"
                color="inherit"
                onClick={toggle}
                sx={{
                  px: 4,
                  borderRadius: 10,
                  "&:hover": { bgcolor: "#fff", color: ink },
                }}
              >
                {isSignUp ? "Log in" : "Create account"}
              </Button>
            </Box>
          </Box>

          <Box
            sx={{
              ...half(isSignUp ? "100%" : "0%"),
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              p: { xs: 4, md: 6 },
            }}
          >
            <Stack
              key={String(isSignUp)}
              spacing={2}
              sx={{ "& > *": { animation: "rise .5s .25s both" } }}
            >
              <Typography variant="h4" component="h1" color={ink}>
                {isSignUp ? "Create account" : "Log in"}
              </Typography>
              {isSignUp && (
                <TextField
                  label="Full name"
                  slotProps={adorn(<PersonOutlined />)}
                />
              )}
              <TextField
                value={email}
                label="Email"
                type="email"
                slotProps={adorn(<MailOutlined />)}
                onChange={(e) => setEmail(e.target.value)}
              />
              <TextField
                label="Password"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                slotProps={adorn(<LockOutlined />, eye)}
              />

              {isSignUp ? (
                <TextField
                  label="Confirm password"
                  type={show ? "text" : "password"}
                  slotProps={adorn(<LockOutlined />)}
                />
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <FormControlLabel
                    control={<Checkbox />}
                    label="Remember me"
                  />
                  <Link component="button" underline="hover">
                    Forgot password?
                  </Link>
                </Box>
              )}
              <Button
                variant="contained"
                size="large"
                sx={{
                  py: 1.5,
                  borderRadius: 10,
                  transition: "transform .2s, box-shadow .2s",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: `0 10px 24px ${violet}66`,
                  },
                }}
              >
                {isSignUp ? "Create account" : "Log in"}
              </Button>
            </Stack>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default Login;
