import { useColorScheme } from "react-native";

export const Palette = {
  navy: "#001F3F",
  white: "#FFFFFF",
  lightGray: "#F5F5F5",
  darkGray: "#121212",
  accentBlue: "#3399FF",
  textBlack: "#1A1A1A",
  black: "#1E1E1E",
  textWhite: "#F0F0F0",
  gray: "#b0b0b6ff",
};

export const Theme = {
  light: {
    primary: Palette.accentBlue,
    secondary: Palette.white,
    third: Palette.white,
    text: Palette.textBlack,
    accent: Palette.accentBlue,
    background: Palette.lightGray,
    screen: Palette.white,
    button: Palette.white,
  },
  dark: {
    primary: Palette.navy,
    secondary: Palette.darkGray,
    third: Palette.black,
    text: Palette.textWhite,
    accent: Palette.accentBlue,
    background: Palette.darkGray,
    screen: Palette.gray,
    button: Palette.gray,
  },
};

export const useThemeColors = () => {
  const colorScheme = useColorScheme();
  return colorScheme === "dark" ? Theme.dark : Theme.light;
};

export const Fonts = {
  main: "Montserrat-Bold",
  sub: "Inter-Regular",
};
