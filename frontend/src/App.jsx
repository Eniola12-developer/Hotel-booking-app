// import React from 'react'
// import { Route, Routes } from 'react-router-dom'
// import Navbar from './components/Navbar'
// import Homepage from './pages/Homepage'
// import HotelDetails from './pages/HotelDetails'
// import Footer from './components/Footer'
// const App = () => {
//   return (
//     <div>
//       <Navbar />
//       <Routes>
//         <Route path='/' element={<Homepage />} />
//         <Route path='/room/:id' element={<HotelDetails />} />
//       </Routes>
//       <Footer />
//     </div>
//   )
// }

// export default App


import React from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import HotelDetails from './pages/HotelDetails'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/room/:id' element={<HotelDetails />} />
        {/* Add this line to handle the missing route */}
        <Route path='/ael/hotels/list' element={<Homepage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App