import { Component, lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'

const routes = [
    {
        path: '/',
        getComponent: () => import(/* webpackChunkName: "portfolio" */ './pages/portfolio')
    },
    {
        path: '/todo',
        getComponent: () => import(/* webpackChunkName: "todo" */ './pages/todo')
    }
]

function AppRoutes() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                {routes.map(({ path, getComponent }) => {
                    const Component = lazy(getComponent)
                    return <Route key={path} path={path} element={<Component />} />
                })}
            </Routes>
        </Suspense>
    )
}

export default AppRoutes
