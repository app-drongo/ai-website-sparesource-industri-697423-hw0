import Breadcrumbs from '@/components/sections/product-detail/Breadcrumbs'
import Gallery from '@/components/sections/product-detail/Gallery'
import About from '@/components/sections/product-detail/About'
import Download from '@/components/sections/product-detail/Download'

export default function ProductDetailPage() {
  return (
    <>
      <Breadcrumbs />
      <Gallery />
      <About />
      <Download />
    </>
  )
}