import { LocationProvider, lazy, Route, Router } from 'preact-iso'
import Layout from './components/Layout'
import Main from './components/Main'

const Settings = lazy(() => import('./components/Settings'))

export function App() {
  return (
    <LocationProvider>
      <Layout>
        <Router>
          <Route path="/settings" component={Settings} />
          <Route path="/:id*" component={Main} />
        </Router>
      </Layout>
    </LocationProvider>
  )
}
