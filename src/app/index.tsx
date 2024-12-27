import { Link } from 'react-router'
import Routes from './routes'
import routes from './routes/list'

function App() {
    return (
        <div>
            <ul>
                {routes.map((route) => (
                    <li>
                        <Link to={route.path}>{route.path}</Link>
                    </li>
                ))}
            </ul>
            <Routes />
        </div>
    )
}

export default App
