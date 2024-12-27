import { hydrateRoot } from 'react-dom/client'
import App from 'app/index'
import Html from 'app/html'
import { BrowserRouter } from 'react-router'
hydrateRoot(
    document,
    <Html assets={window.assetManifest}>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </Html>
)
