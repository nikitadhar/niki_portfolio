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
        { name: "HTML", icon: <FaHtml5 />,yr:"5 years" },
        { name: "CSS", icon: <FaCss3Alt />,yr:"5 years" },
        { name: "SASS", icon: <FaSass />,yr:"4 years" },
        { name: "JavaScript", icon: <SiJavascript />,yr:"4 years" },
        { name: "React", icon: <FaReact />, yr:"4 years" },
        { name: "Redux", icon: <SiRedux /> , yr:"4 years"},
        { name: "Tailwind CSS", icon: <SiTailwindcss />, yr:"4 years" },
        { name: "Material UI", icon: <SiMui />, yr:"4 years" },
      ],
    },
    {
      title: "Backend",
      color: "#059669",
      skills: [
        { name: "Node.js", icon: <FaNodeJs />, yr:"4 years" },
        { name: "Express.js", icon: <SiExpress />, yr:"4 years" },
        { name: "MongoDB", icon: <SiMongodb />, yr:"4 years" },
        { name: "Django", icon: <SiDjango />, yr:"7 Months" },
      ],
    },
    {
      title: "Languages",
      color: "#D97706",
      skills: [
        { name: "JavaScript", icon: <SiJavascript />, yr:"4 years" },
        { name: "TypeScript", icon: <SiTypescript />, yr:"2 years" },
        { name: "Python", icon: <FaPython />, yr:"4 years" },
        { name: "C", icon: "C", yr:"4 years"},
      ],
    },
    {
      title: "Tools",
      color: "#DC2626",
      skills: [
        { name: "GitHub", icon: <FaGithub />, yr:"4 years" },
        { name: "VS Code", icon: <VscVscode  />, yr:"4 years" },
        { name: "Postman", icon: <SiPostman />, yr:"4 years" },
        { name: "Figma", icon: <FaFigma /> , yr:"4 years"},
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
    md: "repeat(2, 1fr)",
  }}
  gap={4}
>
  {skills.map((category) => (
    <Card
      key={category.title}
      sx={{
        height: "100%",
        bgcolor: "#161B22",
        color: "#fff",
        borderRadius: "20px",
        border: "1px solid rgba(255,255,255,.08)",
        borderTop: `5px solid ${category.color}`,
        transition: "all .35s ease",
        boxShadow: "0 8px 25px rgba(0,0,0,.25)",

        "&:hover": {
          transform: "translateY(-10px)",
          boxShadow: `0 18px 40px ${category.color}33`,
        },
      }}
    >
      <CardContent sx={{ p: 4 }}>
        <Typography
          variant="h5"
          fontWeight={700}
          mb={3}
          sx={{
            color: category.color,
            letterSpacing: 0.5,
          }}
        >
          {category.title}
        </Typography>

        <Box
          display="flex"
          flexWrap="wrap"
          gap={2}
        >
          {category.skills.map((skill) => (
            <Chip
              key={skill.name}
              icon={skill.icon}
              label={
                <Box
                  display="flex"
                  flexDirection="column"
                  alignItems="flex-start"
                  lineHeight={1.2}
                >
                  <Typography
                    variant="body2"
                    fontWeight={600}
                    color="inherit"
                  >
                    {skill.name}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="inherit"
                    sx={{ opacity: 0.75 }}
                  >
                    {skill.yr}
                  </Typography>
                </Box>
              }
              sx={{
                height: 58,
                px: 1.5,
                borderRadius: "14px",
                bgcolor: "#222831",
                color: "#fff",
                border: "1px solid rgba(255,255,255,.08)",
                transition: "all .3s ease",

                "&:hover": {
                  bgcolor: category.color,
                  transform: "translateY(-3px) scale(1.04)",
                  boxShadow: `0 10px 20px ${category.color}55`,
                },

                "& .MuiChip-icon": {
                  color: "inherit",
                  fontSize: 22,
                  ml: 0.5,
                },

                "& .MuiChip-label": {
                  display: "flex",
                  py: 1,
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