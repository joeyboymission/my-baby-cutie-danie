import { Route, Routes } from "react-router-dom";

/* Pages Section */
import Landing from './pages/landing.jsx'
import Happy from './pages/happy.jsx'
import Date from './pages/date.jsx'
import Summary from './pages/summary.jsx'

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/happy" element={<Happy />} />
            <Route path="/date" element={<Date />} />
            <Route path="/summary" element={<Summary />} />
        </Routes>
    )
}
