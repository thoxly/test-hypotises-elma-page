import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { Box } from '@mui/material'
import { ProjectsProvider } from './context/ProjectsContext'
import Header, { HEADER_HEIGHT } from './components/Header'
import Sidebar, { SIDEBAR_WIDTH } from './components/Sidebar'
import ProjectsList from './views/ProjectsList'
import ProjectDetails from './views/ProjectDetails'
import StageDetails from './views/StageDetails'
import TaskDetails from './views/TaskDetails'
import './App.css'

const theme = createTheme({
  palette: {
    mode: 'light',
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ProjectsProvider>
        <Router>
          <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            <Header />
            <Sidebar />
            <Box
              component="main"
              sx={{
                flexGrow: 1,
                width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
                marginTop: `${HEADER_HEIGHT}px`,
                backgroundColor: 'background.default',
                minHeight: `calc(100vh - ${HEADER_HEIGHT}px)`,
              }}
            >
              <Routes>
                <Route path="/" element={<Navigate to="/projects" replace />} />
                <Route path="/projects" element={<ProjectsList />} />
                <Route path="/projects/:projectId" element={<ProjectDetails />} />
                <Route path="/projects/:projectId/stages/:stageId" element={<StageDetails />} />
                <Route path="/projects/:projectId/stages/:stageId/tasks/:taskId" element={<TaskDetails />} />
              </Routes>
            </Box>
          </Box>
        </Router>
      </ProjectsProvider>
    </ThemeProvider>
  )
}

export default App

