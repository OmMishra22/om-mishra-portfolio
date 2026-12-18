
import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { Layout } from '@/components/layout/Layout'
import Home from '@/pages/Home'

const SecurePayPage = lazy(() => import('@/pages/SecurePayPage'))
const NotFound = lazy(() => import('@/pages/NotFound'))

export default function App() {
  return (
    <>
      <Suspense fallback={
        <div
          className="container"
          style={{ padding: '120px 24px' }}
          aria-busy="true"
        >
          Loading…
        </div>
      }>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route
              path="projects/obiscf"
              element={<Navigate to="/#projects" replace />}
            />
            <Route
              path="projects/securepay-core"
              element={<SecurePayPage />}
            />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>

      <Analytics />
    </>
  )
}
