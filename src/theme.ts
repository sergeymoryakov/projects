import { createTheme } from "@mui/material/styles";

// Values from the UI kit v0.2 (navy, orange, light gray page)
export const COLORS = {
    navy: "#0b1a2d",
    cloud: "#f8f9fa", // text on navy
    mist: "#e9eef4", // page background
    white: "#ffffff",
    orange: "#ff9f1c", // never as text on a light background
    orangeDark: "#b45309", // links on white cards, focus outline on light
    steel: "#4a5568", // secondary text on light
    softGray: "#cbd5e0", // secondary text on navy, card borders
};

const theme = createTheme({
    palette: {
        // Navy text on orange: white would be too hard to read
        primary: {
            main: COLORS.orange,
            dark: COLORS.orange,
            contrastText: COLORS.navy,
        },
        background: { default: COLORS.mist, paper: COLORS.white },
        text: { primary: COLORS.navy, secondary: COLORS.steel },
        divider: COLORS.softGray,
    },
    shape: { borderRadius: 6 },
    typography: {
        fontFamily: '"Inter", -apple-system, "Segoe UI", sans-serif',
        h1: {
            fontSize: "clamp(1.75rem, 7vw, 2.5rem)",
            fontWeight: 800,
            lineHeight: 1.15,
        },
        h2: { fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.3 },
        button: { fontWeight: 600, textTransform: "none" },
    },
    components: {
        // Always-visible outline for keyboard users
        MuiButtonBase: {
            styleOverrides: {
                root: {
                    "&.Mui-focusVisible": {
                        outline: `3px solid ${COLORS.orangeDark}`,
                        outlineOffset: 2,
                    },
                },
            },
        },
        MuiCard: {
            defaultProps: { variant: "outlined" },
            styleOverrides: { root: { borderRadius: 12 } },
        },
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
                root: { "&:hover": { textDecoration: "underline" } },
            },
        },
    },
});

export default theme;
