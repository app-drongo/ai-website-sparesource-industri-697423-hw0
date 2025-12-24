import Search from '@/components/sections/catalog/Search'
import Productgrid from '@/components/sections/catalog/Productgrid'
import Sidebar from '@/components/sections/catalog/Sidebar'

export default function CatalogPage() {
  return (
    <>
      <Search />
      <Productgrid />
      <Sidebar />
    </>
  )
}