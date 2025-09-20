// import React from 'react'
// import {roomData} from '../assets/asset'
// import {useParams} from 'react-router-dom'
// import { FaConciergeBell, FaSwimmingPool, FaTv, FaUtensils, FaWifi } from 'react-icons/fa'

// const HotelDetails = () => {
//   const {id} = useParams()
//   const room = roomData.find((room) => {
//     return room.id === parseInt(id)
//   })
//   return (
//     <div>
//       {/* Left side*/}
//       <div>
//         <div>
//           <h1>{room.name}</h1>
//           <p>${room.price}</p>
//         </div>
//          <image src={room.image} alt="" />
//          <div>
//           <h2>Amenities</h2>
//           <div>
//             <div>
//               <FaWifi /> Wi-Fi
//             </div>
//             <div>
//               <FaTv /> Cable Tv
//             </div>
//             <div>
//               <FaUtensils /> Resturant 
//             </div>
//             <div>
//               <FaSwimmingPool /> Pool
//             </div>
//             <div>
//               <FaConciergeBell /> Room Service
//             </div>
//           </div>
//           <div>
//             <h2>Room Description</h2>
//             <p>{room.description}</p>
//             <p>{room.description}</p>
//             <p>{room.description}</p>
//             <p>{room.description}</p>
//           </div>
//          </div>
//       </div>
//       {/*Right side*/}
//       <div>
//         <h2>Book your Stay</h2>
//         <form>
//           <input type="text" name='' placeholder='Name' />
//           <input type="email" name='' placeholder='Email' />
//           <input type="tel" name='' placeholder='Phone number' />
//           <div>
//             <label htmlFor="date">Check-In</label>
//             <input type="date" name='' id='' />
//           </div>
//           <div>
//             <label htmlFor="date">Check-Out</label>
//             <input type="date" name='' id='' />
//           </div>
//           <div>
//             <label htmlFor="">Number of Guests</label>
//             <select name="" id="">
//               {[...Array(3).keys().map((i)=> (
//                 <option key={i + 1} value={i+ 1}>{i+1} Guest(s)

//                 </option>
//               ))]}
//             </select>
//           </div>
//           <button type='submit'>Book Now</button>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default HotelDetails


import React from 'react'
import { roomData } from '../assets/asset'
import { useParams } from 'react-router-dom'
import { FaConciergeBell, FaSwimmingPool, FaTv, FaUtensils, FaWifi } from 'react-icons/fa'

const HotelDetails = () => {
  const { id } = useParams()
  const room = roomData.find((room) => {
    return room.id === parseInt(id)
  })

  if (!room) {
    return <div>Room not found</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        
        {/* Left side - Room Details */}
        <div>
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800">{room.name}</h1>
            <p className="text-2xl text-green-600 font-semibold">${room.price}/night</p>
          </div>
          
          <img 
            src={room.image} 
            alt={room.name}
            className="w-full h-80 object-cover rounded-lg shadow-md mb-6"
          />
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Amenities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-gray-700">
                <FaWifi className="text-blue-500" /> Wi-Fi
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FaTv className="text-blue-500" /> Cable Tv
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FaUtensils className="text-blue-500" /> Restaurant 
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FaSwimmingPool className="text-blue-500" /> Pool
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <FaConciergeBell className="text-blue-500" /> Room Service
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md mt-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Room Description</h2>
            <p className="text-gray-600 leading-relaxed">{room.description}</p>
          </div>
        </div>

        {/* Right side - Booking Form */}
        <div className="bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Book your Stay</h2>
          <form className="space-y-4">
            <input 
              type="text" 
              placeholder='Name' 
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input 
              type="email" 
              placeholder='Email' 
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input 
              type="tel" 
              placeholder='Phone number' 
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="checkin" className="block text-sm font-medium text-gray-700 mb-1">
                  Check-In
                </label>
                <input 
                  type="date" 
                  id="checkin"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label htmlFor="checkout" className="block text-sm font-medium text-gray-700 mb-1">
                  Check-Out
                </label>
                <input 
                  type="date" 
                  id="checkout"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-1">
                Number of Guests
              </label>
              <select 
                id="guests"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {[...Array(6).keys()].map((i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} Guest{i + 1 > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </div>

            <button 
              type='submit'
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Book Now
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default HotelDetails