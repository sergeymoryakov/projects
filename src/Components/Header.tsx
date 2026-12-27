import { ReactElement } from "react";
import { AppBar, IconButton, Toolbar } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";

import Logo from "./Logo";
import { URL_GITHUB_ACCOUNT } from "../data/variables";
import { COLORS } from "../theme";

function Header(): ReactElement {
    return (
        <>
            <AppBar
                position="relative"
                elevation={0}
                sx={{ backgroundColor: COLORS.navy, color: COLORS.cloud }}
            >
                <Toolbar
                    sx={{
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                    }}
                >
                    <Logo></Logo>
                    <IconButton
                        LinkComponent="a"
                        href={URL_GITHUB_ACCOUNT}
                        target="_blank"
                        aria-label="github url"
                        sx={{ color: COLORS.cloud }}
                    >
                        <GitHubIcon />
                    </IconButton>
                </Toolbar>
            </AppBar>
        </>
    );
}

export default Header;
