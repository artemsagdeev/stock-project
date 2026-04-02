import type { JSX } from "react"
import { Link, Outlet } from "react-router"


function Layout() : JSX.Element {
return (
    <>
    <header style={{display : 'flex', justifyContent : 'space-around'}}>
        <Link to={'/products'} style={{textDecoration : 'none'}}>Продукты</Link>
        <Link to={'/product-type'} style={{textDecoration : 'none'}}>Тип продуктов</Link>
        <Link to={'/movements'} style={{textDecoration : 'none'}}>Документы движения</Link>
    </header>
    <main>
        <Outlet/>
    </main>
    </>
)
}

export default Layout
