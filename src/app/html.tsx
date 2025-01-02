type Props = {
    assets: any
    children: React.ReactNode
}
function HtmlWrapper({ assets, children }: Props) {
    const { links = [] } = assets
    return (
        <html lang='en'>
            <head>
                <meta charSet='utf-8' />
                <meta name='viewport' content='width=device-width, initial-scale=1' />
                {links.map((href: string) => (
                    <link key={href} rel='stylesheet' href={href} />
                ))}

                <title>Skynet</title>
            </head>
            <body>
                {children}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `assetManifest = ${JSON.stringify(assets)};`
                    }}
                />
            </body>
        </html>
    )
}

export default HtmlWrapper
