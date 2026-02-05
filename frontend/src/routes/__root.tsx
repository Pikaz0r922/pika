import * as React from 'react'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { Header } from "@/widget/header/Header.tsx"
import styles from "./root.module.scss"

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {


  return (
    <React.Fragment>
      <Header />
      <div className={styles.container}>
      <Outlet />
      </div>
    </React.Fragment>
  )
}
