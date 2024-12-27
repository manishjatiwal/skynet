import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import routes from './list'

function AppRoutes() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <Routes>
                {routes.map(({ path, componentPath }) => {
                    console.log(componentPath)
                    const Component = lazy(() => import(`../pages${componentPath}`))
                    return <Route path={path} element={<Component />} />
                })}
            </Routes>
        </Suspense>
    )
}

export default AppRoutes
