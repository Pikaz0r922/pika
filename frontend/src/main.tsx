import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'
import { Provider } from "@/components/ui/provider"
import {AppLayout} from "./AppLayout"
import {RouterProvider, createRouter} from "@tanstack/react-router"
import {routeTree } from "./routeTree.gen"
const router = createRouter({routeTree})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider>
      <AppLayout>
    <RouterProvider router={router} />
    </AppLayout>
    </Provider>
  </StrictMode>,
)
