import Breadcrumbs from '@/components/sections/category/Breadcrumbs'
import About from '@/components/sections/category/About'
import Productgrid from '@/components/sections/category/Productgrid'
import Faq from '@/components/sections/category/Faq'

export default function CategoryPage() {
  return (
    <>
      <Breadcrumbs />
      <About />
      <Productgrid />
      <Faq />
    </>
  )
}