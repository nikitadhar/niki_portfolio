import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
} from "@mui/material";

import {
  FaHtml5,
  FaCss3Alt,
  FaSass,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaPython,
  FaFigma,
} from "react-icons/fa";

import {
  SiJavascript,
  SiRedux,
  SiTailwindcss,
  SiMui,
  SiExpress,
  SiMongodb,
  SiDjango,
  SiTypescript,
  SiPostman,
  // SiVisualstudiocode ,
} from "react-icons/si";
import { VscVscode } from 'react-icons/vsc';

export default function Skills() {
  const skills = [
    {
      title: "Frontend",
      color: "#4F46E5",
      skills: [
        { name: "HTML", icon: <FaHtml5 /> },
        { name: "CSS", icon: <FaCss3Alt /> },
        { name: "SASS", icon: <FaSass /> },
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "React", icon: <FaReact /> },
        { name: "Redux", icon: <SiRedux /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss /> },
        { name: "Material UI", icon: <SiMui /> },
      ],
    },
    {
      title: "Backend",
      color: "#059669",
      skills: [
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "Express.js", icon: <SiExpress /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "Django", icon: <SiDjango /> },
      ],
    },
    {
      title: "Languages",
      color: "#D97706",
      skills: [
        { name: "JavaScript", icon: <SiJavascript /> },
        { name: "TypeScript", icon: <SiTypescript /> },
        { name: "Python", icon: <FaPython /> },
        { name: "C", icon: "C" },
      ],
    },
    {
      title: "Tools",
      color: "#DC2626",
      skills: [
        { name: "GitHub", icon: <FaGithub /> },
        { name: "VS Code", icon: <VscVscode  /> },
        { name: "Postman", icon: <SiPostman /> },
        { name: "Figma", icon: <FaFigma /> },
      ],
    },
  ];

  return (
    <Box
      id="skills"
      sx={{
        py: 8,
        px: { xs: 2, md: 8 },
      }}
    >
      <Typography
       variant="h4"
        fontWeight="bold"
        textAlign="center"
        gutterBottom
      >
        Skills
      </Typography>

      <Typography
        align="center"
        mb={6}
        // color="text.secondary"
        maxWidth="700px"
        mx="auto"
      >
        A collection of technologies, frameworks, and tools I use to build
        responsive, scalable, and modern web applications.
      </Typography>

      <Box
        display="grid"
        gridTemplateColumns={{
          xs: "1fr",
          md: "1fr 1fr",
        }}
        gap={4}
      >
        {skills.map((category) => (
          <Card
            key={category.title}
            sx={{
              borderRadius: 4,
              bgcolor: "#161B22",
              color: "white",
              borderTop: `4px solid ${category.color}`,
              transition: ".3s",
              "&:hover": {
                transform: "translateY(-8px)",
                boxShadow: "0 12px 30px rgba(0,0,0,.4)",
              },
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                fontWeight="bold"
                mb={3}
                color={category.color}
              >
                {category.title}
              </Typography>

              <Box
                display="flex"
                flexWrap="wrap"
                gap={1.5}
              >
                {category.skills.map((skill) => (
                  <Chip
                    key={skill.name}
                    icon={skill.icon}
                    label={skill.name}
                    sx={{
                      bgcolor: "#222831",
                      color: "white",
                      fontWeight: 500,
                      px: 1,
                      py: 2.5,
                      transition: ".3s",
                      "&:hover": {
                        bgcolor: category.color,
                        color: "white",
                        transform: "scale(1.08)",
                      },
                      "& .MuiChip-icon": {
                        color: "inherit",
                      },
                    }}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}