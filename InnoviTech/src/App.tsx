import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Services } from './pages/Services'
import { Portfolio } from './pages/Portfolio'
import { Blog } from './pages/Blog'
import { BlogPost } from './pages/BlogPost'
import { Contact } from './pages/Contact'
import { OfficeProvider } from './office/context'
import { OfficeLayout } from './office/OfficeLayout'
import { OfficeLogin } from './office/pages/Login'
import { OfficeDashboard } from './office/pages/Dashboard'
import { OfficeProjects } from './office/pages/Projects'
import { OfficeClients } from './office/pages/Clients'
import { OfficeFinance } from './office/pages/Finance'
import { OfficeHR } from './office/pages/HR'
import { OfficeMessages } from './office/pages/Messages'
import { OfficeApprovals } from './office/pages/Approvals'
import { OfficePayments } from './office/pages/Payments'
import { OfficeTimeline } from './office/pages/Timeline'
import { OfficeTickets } from './office/pages/Tickets'
import { OfficeAnalytics } from './office/pages/Analytics'
import { OfficeTeam } from './office/pages/Team'
import { OfficeCalendar } from './office/pages/Calendar'
import { OfficeDocuments } from './office/pages/Documents'
import { OfficeSettings } from './office/pages/Settings'
import { OfficeMeeting } from './office/pages/Meeting'
import { OfficeWebsiteAdmin } from './office/pages/WebsiteAdmin'
import { NotFound } from './pages/NotFound'

export default function App() {
  return (
    <OfficeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="/office/login" element={<OfficeLogin />} />
          <Route path="/office" element={<OfficeLayout />}>
            <Route index element={<OfficeDashboard />} />
            <Route path="projects" element={<OfficeProjects />} />
            <Route path="clients" element={<OfficeClients />} />
            <Route path="finance" element={<OfficeFinance />} />
            <Route path="hr" element={<OfficeHR />} />
            <Route path="messages"  element={<OfficeMessages />} />
            <Route path="approvals" element={<OfficeApprovals />} />
            <Route path="payments"  element={<OfficePayments />} />
            <Route path="timeline"  element={<OfficeTimeline />} />
            <Route path="tickets"   element={<OfficeTickets />} />
            <Route path="analytics" element={<OfficeAnalytics />} />
            <Route path="team"      element={<OfficeTeam />} />
            <Route path="calendar"  element={<OfficeCalendar />} />
            <Route path="website"   element={<OfficeWebsiteAdmin />} />
            <Route path="meeting"   element={<OfficeMeeting />} />
            <Route path="documents" element={<OfficeDocuments />} />
            <Route path="settings"  element={<OfficeSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </OfficeProvider>
  )
}
