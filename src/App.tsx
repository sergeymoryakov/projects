import { Box, CssBaseline, Container, Typography } from "@mui/material";

import Header from "./Components/Header";
import MediaCard from "./Components/MediaCard";
import StickyFooter from "./Components/StickyFooter";

import projects from "./data/data";

// Featured projects first (in the order of data.ts), then the rest by title
const visible = projects.filter((project) => project.display);
const sortedProjects = [
    ...visible.filter((project) => project.featured),
    ...visible
        .filter((project) => !project.featured)
        .sort((a, b) => a.title.localeCompare(b.title)),
];

function App() {
    return (
        <Box
            sx={{
                minWidth: "250px",
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
            }}
        >
            <CssBaseline />
            <Header />
            <Container component="main" maxWidth="xl" sx={{ mb: 4 }}>
                <Typography variant="h1" align="center" my={4}>
                    Our Projects
                </Typography>
                <Box
                    component="ul"
                    sx={{
                        listStyle: "none",
                        m: 0,
                        p: 0,
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "1fr 1fr",
                            md: "1fr 1fr 1fr",
                            lg: "1fr 1fr 1fr 1fr",
                        },
                        gap: 2,
                    }}
                >
                    {sortedProjects.map((project) => (
                        <li key={project.id}>
                            <MediaCard project={project} />
                        </li>
                    ))}
                </Box>
            </Container>
            <StickyFooter />
        </Box>
    );
}

export default App;
