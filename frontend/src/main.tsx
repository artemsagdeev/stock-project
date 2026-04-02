import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import router from './app/router/router'
import QueryProvider from './app/provider/query-provider'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Toaster } from 'react-hot-toast'


createRoot(document.getElementById('root')!).render(
  <QueryProvider>
    <ReactQueryDevtools/>
    <Toaster position="top-right" reverseOrder={false}/>
    <RouterProvider router={router}></RouterProvider>
  </QueryProvider>
)
