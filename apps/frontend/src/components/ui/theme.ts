import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        bgLight: { value: "#f1f6fbff" },
        bgDark: { value: "#0f1015" },
        darkBlue: { value:"#181923ff" },
        darkShadow: { value:"#2a2b34" },
        lightShadow:{value: "#d3e1ff"},
        brand: {
          "500": { value: "tomato" },
        },
      },
    },
    semanticTokens: {
      colors: {
        danger: {
          value: { base: "{colors.bgLight}", _dark: "{colors.darkBlue}" },
        },
        shadow: {
          value: { base: "{colors.lightShadow}", _dark: "{colors.darkShadow}" },
        }
      },
    },
  },
})

export const system = createSystem(defaultConfig, config)