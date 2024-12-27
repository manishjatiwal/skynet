const fs = require('fs')
const Resolve = require('path').resolve

function createRoutes() {
    const pages = fs.readdirSync(Resolve(__dirname, '..', 'src/app/pages'), {
        encoding: 'utf8',
        recursive: true
    })

    console.log(pages)
}

createRoutes()
