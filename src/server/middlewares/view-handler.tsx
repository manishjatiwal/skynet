import { renderToPipeableStream } from 'react-dom/server'
import type { Request, Response } from 'express'
import App from 'app/index'
import Html from 'app/html'

// @ts-ignore: Because it dosen't pre exist in repo at the time of deployment.
import manifest from '../manifest.json'
import { StaticRouter } from 'react-router'

async function render(request: Request, response: Response) {
    const { pipe } = renderToPipeableStream(
        <Html assets={{ links: [manifest['main.css']] }}>
            <StaticRouter location={request.path}>
                <App />
            </StaticRouter>
        </Html>,
        {
            bootstrapScripts: [manifest['main.js'], manifest['external.js']],
            onShellReady() {
                response.setHeader('content-type', 'text/html')
                pipe(response)
            }
        }
    )
}

export default render
