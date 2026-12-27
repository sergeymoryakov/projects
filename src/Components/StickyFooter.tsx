import { ReactElement } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { COLORS } from "../theme";

export default function StickyFooter(): ReactElement {
    return (
        <Box
            component="footer"
            sx={{
                py: 2,
                mt: "auto",
                backgroundColor: COLORS.navy,
                color: COLORS.cloud,
            }}
        >
            <Container maxWidth={false}>
                <Typography variant="body1">SEPPO.digital</Typography>
                <Typography variant="body2" sx={{ color: COLORS.softGray }}>
                    © {new Date().getFullYear()} Helsinki, Finland
                </Typography>
            </Container>
        </Box>
    );
}
