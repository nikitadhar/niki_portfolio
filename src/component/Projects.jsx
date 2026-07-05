import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Stack,
} from "@mui/material";

import {
  GitHub,
  Launch,
} from "@mui/icons-material";

export default function Projects() {
  const projects = [
    {
      name: "AI Document Signing System",
      description:
        "A secure MERN application that allows users to upload PDF documents, digitally sign them, generate AI-powered document summaries, and manage signed documents with JWT authentication.",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900",
      tech: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Material UI",
      ],
      github: "#",
      live: "https://creative-sunburst-161669.netlify.app/",
    },
    {
      name: "Hiring Process Management",
      description:
        "Recruitment management platform with role-based authentication, interview scheduling, candidate tracking, and AI-powered hiring workflow.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900",
      tech: [
        "React",
        "Redux",
        "Node.js",
        "MongoDB",
      ],
      github: "#",
      live: "#",
    },
    {
      name: "Notes Sharing Platform",
      description:
        "A responsive platform where students can upload, search, and download academic notes with user authentication and category filters.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
      tech: [
        "React",
        "Express",
        "MongoDB",
        "Tailwind CSS",
      ],
      github: "#",
      live: "https://notessharingap.netlify.app/",
    },
  ];

  return (
    <Box
      id="projects"
      sx={{
        py: 8,
        px: { xs: 2, md: 8 },
      }}
    >
      <Typography
        variant="h3"
        align="center"
        fontWeight="bold"
        mb={2}
      >
        Featured Projects
      </Typography>

      <Typography
        align="center"
        // color="text.secondary"
        mb={6}
      >
        Here are some of the projects I've built using modern web technologies.
      </Typography>

      <Box
        display="grid"
        gridTemplateColumns={{
          xs: "1fr",
          md: "repeat(2,1fr)",
          lg: "repeat(3,1fr)",
        }}
        gap={4}
      >
        {projects.map((project) => (
          <Card
            key={project.name}
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              bgcolor: "#161B22",
              color: "white",
              transition: ".35s",
              "&:hover": {
                transform: "translateY(-10px)",
                boxShadow: "0 20px 40px rgba(0,0,0,.4)",
              },
            }}
          >
            <Box
              component="img"
              src={project.image}
              alt={project.name}
              sx={{
                width: "100%",
                height: 220,
                objectFit: "cover",
              }}
            />

            <CardContent>
              <Typography
                variant="h5"
                fontWeight="bold"
                gutterBottom
              >
                {project.name}
              </Typography>

              <Typography
                variant="body2"
                color="grey.400"
                mb={3}
              >
                {project.description}
              </Typography>

              <Stack
                direction="row"
                flexWrap="wrap"
                gap={1}
                mb={3}
              >
                {project.tech.map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    size="small"
                    sx={{
                      bgcolor: "#24292f",
                      color: "white",
                    }}
                  />
                ))}
              </Stack>

              <Stack
                direction="row"
                spacing={2}
              >
                <Button
                  variant="contained"
                  startIcon={<Launch />}
                  href={project.live}
                  target="_blank"
                  fullWidth
                >
                  {/* Live Demo */}
                </Button>

                <Button
                  variant="outlined"
                  startIcon={<GitHub />}
                  href={project.github}
                  target="_blank"
                  color="inherit"
                  fullWidth
                >
                  {/* GitHub */}
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}