import { ReactElement } from "react";
import { Box, Typography } from "@mui/material";
import { COLORS } from "../theme";

function Logo(): ReactElement {
    return (
        <Typography component="div" sx={{ fontSize: "1.25rem", fontWeight: 800 }}>
            SEPPO
            <Box component="span" sx={{ color: COLORS.orange }}>
                .
            </Box>
            digital
        </Typography>
    );
}

export default Logo;
