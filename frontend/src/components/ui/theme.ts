import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        bgLight: { value: "#f1f6fbff" },
        bgDark: { value: "#0f1015" },
        darkBlue: { value:"#181923ff" },
        brand: {
          "500": { value: "tomato" },
        },
      },
    },
    semanticTokens: {
      colors: {
        danger: {
          value: { base: "{colors.bgLight}", _dark: "{colors.darkBlue}" },
        }
      },
    },
  },
})

export const system = createSystem(defaultConfig, config)