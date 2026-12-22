import { Outlet } from 'react-router'
import SiteHeader from './SiteHeader'

function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-16">
        <Outlet />
      </main>
    </div>
  )
}

export default AuthLayout
