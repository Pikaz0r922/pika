import { Box } from "@chakra-ui/react"

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box
      minH="100dvh"
      w="100%"
      bg={{ base: "bgLight", _dark: "bgDark" }}
    >
      {children}
    </Box>
  )
}