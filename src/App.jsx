import { Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import OrganisationRoute from './components/OrganisationRoute.jsx'
import PrivateRoute from './components/PrivateRoute.jsx'
import ChooseOrganisation from './pages/ChooseOrganisation.jsx'
import Home from './pages/Home.jsx'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-3 py-6">
        <Routes>
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route element={<PrivateRoute />}>
            <Route path="/organisation" element={<ChooseOrganisation />} />
            <Route element={<OrganisationRoute />}>
              <Route path="/" element={<Home />} />
            </Route>
          </Route>
        </Routes>
      </main>
    </>
  )
}
