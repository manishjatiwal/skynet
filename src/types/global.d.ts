import type { LazyExoticComponent, ComponentType } from 'react'
export {}

declare global {
    const __CLIENT__: boolean
    const __SERVER__: boolean

    interface Action {
        type: string
        payload: any
    }

    interface SkynetRoute {
        path: string
        Component: LazyExoticComponent<ComponentType<any>>
    }

    interface Window {
        assetManifest: {
            links: string[]
        }
    }
}
