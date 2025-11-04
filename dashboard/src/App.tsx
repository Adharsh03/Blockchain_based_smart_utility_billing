import { Routes, BrowserRouter, Route } from "react-router-dom"
import { Dashboard, Profile, Transactions } from "./Pages"

const App = () => {
  return <BrowserRouter>
    <Routes>
      <Route path="/" index element={<Dashboard />} />
      <Route path="transactions" element={<Transactions />} />
      <Route path="profile" element={<Profile />} />
      <Route />
    </Routes>
  </BrowserRouter>
}

export default App
