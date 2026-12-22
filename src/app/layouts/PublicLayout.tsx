import { Outlet } from 'react-router'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <SiteHeader />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-16 lg:pb-24">
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  )
}

export default PublicLayout
