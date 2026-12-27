import { ReactElement } from "react";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Project } from "../data/data";

export default function MediaCard({
    project,
}: {
    project: Project;
}): ReactElement {
    return (
        <Card
            sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
            }}
        >
            <CardMedia
                component="img"
                loading="lazy"
                alt={`Screenshot of ${project.title}`}
                sx={{
                    aspectRatio: "16/9",
                    objectFit: "cover",
                    objectPosition: "50% 0%",
                    borderBottom: 1,
                    borderColor: "divider",
                }}
                image={`images/${project.image}`}
            />
            <CardContent
                sx={{
                    flexGrow: 1,
                }}
            >
                <Typography gutterBottom variant="h2">
                    {project.title}
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        mb: 1.5,
                    }}
                >
                    {project.description}
                </Typography>
                <Stack
                    direction="row"
                    sx={{
                        flexWrap: "wrap",
                        gap: 0.5,
                    }}
                >
                    {project.stack
                        .split("#")
                        .sort()
                        .map((tech, index) => (
                            <Chip
                                label={tech}
                                key={index}
                                size="small"
                                variant="outlined"
                            />
                        ))}
                </Stack>
            </CardContent>
            <CardActions sx={{ px: 2, pb: 2 }}>
                <Button
                    size="small"
                    variant="contained"
                    href={project.view}
                    target="_blank"
                    aria-label={`View ${project.title} (opens in a new tab)`}
                >
                    View
                </Button>
                <Button
                    size="small"
                    variant="outlined"
                    color="inherit"
                    href={project.code}
                    target="_blank"
                    aria-label={`Code of ${project.title} on GitHub (opens in a new tab)`}
                >
                    Code
                </Button>
            </CardActions>
        </Card>
    );
}
