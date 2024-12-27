const fs = require('fs')
const Resolve = require('path').resolve

function createRoutes() {
    const files = fs.readdirSync(Resolve(__dirname, '..', 'src/app/pages'), { recursive: true })
    const pages = files.filter((page) => page.indexOf('page.tsx') > -1)

    const routes = []

    for (let i = 0; i < pages.length; i++) {
        const componentPath = '/' + pages[i]
        const path = componentPath.replace('/page.tsx', '')
        routes.push({ path, componentPath })
    }

    const content = `export default ${JSON.stringify(routes, null, 4)}`

    fs.writeFileSync(Resolve(__dirname, '..', 'src/app/routes/list.ts'), content)
}

module.exports = createRoutes
