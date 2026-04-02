import { createBrowserRouter } from 'react-router'
import Layout from '../layout/layout'
import ProductPage from '../../pages/product-page/product-page'
import OneProductPage from '../../pages/one-product-page/one-product-page'
import ProductTypePage from '../../pages/product-type-page/product-type-page'
import StockPage from '../../pages/stock/Stock-Page'
import Product_status from '../../pages/Product-status/Product_status'
import OneStockPage from '../../pages/one-stock-page/one-stock-page'
import MainPage from '../../pages/main-page/main-page'

const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <Layout/>,
            children: [
                {
                    path: '/',
                    element: <MainPage/>
                },
                {
                    path: '/products',
                    element: <ProductPage/>
                },
                {
                    path: `/products/:id`,
                    element: <OneProductPage/>
                },
                {
                    path: '/product-type',
                    element: <ProductTypePage/>
                },
                {
                    path: '/movements',
                    element: <StockPage/>
                },
                {
                    path: '/products/:productId/status',
                    element: <Product_status/>
                },
                {
                    path: '/movements/:id',
                    element: <OneStockPage/>
                }
            ]
        }
    ]
)

export default router