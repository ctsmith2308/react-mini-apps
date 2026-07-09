import { NavLink, Outlet, useLocation } from 'react-router-dom'

export default function App() {
  const location = useLocation()

  return (
    <>
      <p><strong>Current route path:</strong> {location.pathname}</p>

      <nav className="navigation">
        <NavLink to="/">Home</NavLink>
      </nav>

      <main>
        <Outlet />
      </main>
    </>
  )
}
