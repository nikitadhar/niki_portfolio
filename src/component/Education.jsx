import {
  Card,
  CardContent,
  Typography,
  Stack,
  Box,
  Chip,
} from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";

export default function Education() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      duration: "2024 – 2026",
      institute: "Bansal Institute of Science & Technology",
      status: "Pursuing",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      duration: "2016 – 2019",
      institute: "Barkatullah University",
      status: "Completed",
    },
  ];

  return (
    <Box
      id="education"
      sx={{
        py: 8,
        px: { xs: 2, md: 10 },
      }}
    >
      <Typography
        variant="h4"
        fontWeight="bold"
        textAlign="center"
        gutterBottom
      >
        Education
      </Typography>

      <Typography
        // color="text.secondary"
        textAlign="center"
        mb={5}
      >
        My academic journey that laid the foundation for my software
        development career.
      </Typography>

      <Stack spacing={3}>
        {education.map((item, index) => (
          <Card
            key={index}
            elevation={4}
            sx={{
              borderRadius: 3,
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-5px)",
                boxShadow: 8,
              },
            }}
          >
            <CardContent>
              <Stack
                direction="row"
                spacing={2}
                alignItems="flex-start"
              >
                <SchoolIcon
                  sx={{
                    fontSize: 40,
                    color: "primary.main",
                    mt: 0.5,
                  }}
                />

                <Box flex={1}>
                  <Typography variant="h6" fontWeight="bold">
                    {item.degree}
                  </Typography>

                  <Typography color="text.secondary">
                    {item.institute}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ mt: 1 }}
                  >
                    {item.duration}
                  </Typography>

                  <Chip
                    label={item.status}
                    color={
                      item.status === "Pursuing"
                        ? "primary"
                        : "success"
                    }
                    size="small"
                    sx={{ mt: 2 }}
                  />
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}