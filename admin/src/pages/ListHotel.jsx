import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { MdDeleteForever } from 'react-icons/md';

const ListHotel = ({ token }) => {
  const [list, setList] = useState([]);

  const fetchRoomList = async () => {
    try {
      // Hardcode the URL for testing
      const url = 'http://localhost:4000/api/hotels/list';
      console.log('Requesting URL:', url); // Debug the URL
      console.log('Token:', token); // Debug the token
      const response = await axios.get(url, { headers: { token } });
      console.log('Response:', response.data); // Debug the response
      if (response.data.success) {
        setList(response.data.hotels);
      } else {
        console.log('Server message:', response.data.message);
      }
    } catch (error) {
      console.log('Error:', error.message); // Log the error
    }
  };

  useEffect(() => {
    fetchRoomList();
  }, []);

  return (
    <div>
      <p>Hotel Rooms List</p>
      <div>
        <div>
          <b>Image</b>
          <b>Room Name</b>
          <b>Price</b>
          <b>Delete</b>
        </div>
        {list.map((item, index) => (
          <div key={index}>
            <img src={item.image} alt="" />
            <p>{item.name}</p>
            <p>{item.price}</p>
            <MdDeleteForever />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListHotel;