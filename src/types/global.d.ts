import type { LazyExoticComponent, ComponentType } from 'react'
export {}

declare global {
    const __CLIENT__: boolean
    const __SERVER__: boolean

    interface Window {
        assetManifest: {
            links: string[]
        }
    }

    interface SkynetRoute {
        path: string
        Component: LazyExoticComponent<ComponentType<any>>
    }
}
