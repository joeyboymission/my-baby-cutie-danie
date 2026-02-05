import { Route, Routes } from "react-router-dom";

/* Pages Section */
import Landing from './pages/landing-page/landing.jsx'
import Happy from './pages/happy-page/happy.jsx'
import Date from './pages/date-page/date.jsx'
import Summary from './pages/summary-page/summary.jsx'
import ButtonLab from './test/repulsion-test/repulsion-button.jsx'
import GradientLab from './test/gradient-test/gradient-back.jsx'
import ParticleLab from './test/particle-test/particle-back.jsx'
import ScaleLab from './test/scale-test/scale-button.jsx'

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/happy" element={<Happy />} />
            <Route path="/date" element={<Date />} />
            <Route path="/summary" element={<Summary />} />

            <Route path="/button-lab" element={<ButtonLab />} />
            <Route path="/grad-lab" element={<GradientLab />} />
            <Route path="/particle-lab" element={<ParticleLab />} />
            <Route path="/scale-lab" element={<ScaleLab />} />
        </Routes>
    )
}
