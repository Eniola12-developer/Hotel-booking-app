// // import React, {createContext, useState} from 'react';
// // import {roomData} from '../assets/asset'


// // export const RoomContext = createContext();

// // const RoomContextProvider = ({children}) => {
// //     const [rooms, setRooms] = useState(roomData);

// //     return(
// //         <RoomContext.Provider value={{rooms}}>
// //             {children}
// //         </RoomContext.Provider>
// //     )
// // }

// // export default RoomContextProvider;
// import React, { createContext, useState } from 'react'
// import { roomData } from '../assets/asset'

// export const RoomContext = createContext()

// const RoomContextProvider = ({ children }) => {
//   const [rooms, setRooms] = useState(roomData)

//   return (
//     <RoomContext.Provider value={{ rooms }}>
//       {children}
//     </RoomContext.Provider>
//   )
// }

// export default RoomContextProvider

import { createContext, useState, useEffect } from "react";

const RoomContext = createContext();

export const RoomProvider = ({ children }) => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch from backend
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/hotel/list");
        const data = await res.json();
        if (data.success) {
          setRooms(data.hotels);
        }
      } catch (error) {
        console.error("Error fetching hotels:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  return (
    <RoomContext.Provider value={{ rooms, loading }}>
      {children}
    </RoomContext.Provider>
  );
};

export default RoomContext;
