import { useState } from 'react'
import { Box } from '@mui/material'
import LeftBar from './components/LeftBar'

function App() {

  return (
    <Box sx={{ flexGrow: 1 }}>
      <LeftBar />
    </Box>
  )
}

export default App
