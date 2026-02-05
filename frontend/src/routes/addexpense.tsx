import { Box } from '@chakra-ui/react'
import { createFileRoute } from '@tanstack/react-router'
import styles from "./addexpense.module.scss" 

export const Route = createFileRoute('/addexpense')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Box>
  <h2 className={styles.text}>Добавить расход</h2>
  
  </Box>
}
