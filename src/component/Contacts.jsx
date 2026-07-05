import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  Email,
  Phone,
  LocationOn,
  GitHub,
  LinkedIn,
  Send,
} from "@mui/icons-material";

export default function Contact() {
  return (
    <Box
      sx={{
        py: 10,
        bgcolor: "#0D1117",
        minHeight: "100vh",
      }}
      id="contacts"
    >
      <Container maxWidth="lg">
        {/* Heading */}

        <Box textAlign="center" mb={8}>
          <Typography
            variant="h3"
            fontWeight="bold"
            color="white"
            gutterBottom
          >
            Get In Touch
          </Typography>

          <Typography
            color="gray"
            maxWidth={650}
            mx="auto"
          >
            I'm currently open to full-time opportunities, internships,
            freelance projects, and collaborations. Feel free to reach out—I’d
            love to connect with you.
          </Typography>
        </Box>

        <Grid container spacing={5} justifyContent={"center"} >
          {/* Left Side */}

          {/* <Grid item xs={12} md={5}> */}
             <Grid item xs={12} md={5}>
            <Card
              sx={{
                bgcolor: "#161B22",
                color: "white",
                borderRadius: 4,
                height: "100%",
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mb={4}
                >
                  Contact Information
                </Typography>

                <Stack spacing={4}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Email sx={{ color: "#58A6FF", fontSize: 30 }} />
                    <Box>
                      <Typography fontWeight={600}>Email</Typography>
                      <Typography color="gray">
                        nikitadhar142017@gmail.com
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <Phone sx={{ color: "#58A6FF", fontSize: 30 }} />
                    <Box>
                      <Typography fontWeight={600}>Phone</Typography>
                      <Typography color="gray">
                        +91 78282 41959
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">
                    <LocationOn sx={{ color: "#58A6FF", fontSize: 30 }} />
                    <Box>
                      <Typography fontWeight={600}>Location</Typography>
                      <Typography color="gray">
                        Madhya Pradesh, India
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>

                <Typography
                  variant="h6"
                  mt={6}
                  mb={2}
                >
                  Connect with Me
                </Typography>

                <Stack direction="row" spacing={3}>
                  <GitHub
                    sx={{
                      fontSize: 35,
                      cursor: "pointer",
                      "&:hover": { color: "#58A6FF" },
                    }}
                  />

                  <LinkedIn
                    sx={{
                      fontSize: 35,
                      cursor: "pointer",
                      "&:hover": { color: "#58A6FF" },
                    }}
                  />
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Right Side */}

          {/* <Grid item xs={12} md={7}>
            <Card
              sx={{
                bgcolor: "#161B22",
                borderRadius: 4,
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography
                  variant="h5"
                  color="white"
                  fontWeight="bold"
                  mb={4}
                >
                  Send a Message
                </Typography>

                <Stack spacing={3}>
                  <TextField
                    fullWidth
                    label="Your Name"
                    variant="outlined"
                  />

                  <TextField
                    fullWidth
                    label="Email Address"
                    variant="outlined"
                  />

                  <TextField
                    fullWidth
                    label="Subject"
                    variant="outlined"
                  />

                  <TextField
                    fullWidth
                    multiline
                    rows={6}
                    label="Message"
                  />

                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<Send />}
                    sx={{
                      py: 1.5,
                      bgcolor: "#238636",
                      fontWeight: "bold",
                      borderRadius: 3,
                      "&:hover": {
                        bgcolor: "#2EA043",
                      },
                    }}
                  >
                    Send Message
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid> */}
        </Grid>
      </Container>
    </Box>
  );
}