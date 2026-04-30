import React, { useState, useEffect } from 'react';
import { FaLocationArrow, FaMapMarkerAlt, FaCarSide, FaTimes, FaPhone } from 'react-icons/fa';
import useAuthStore from '../store/authStore';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import OSMMap from '../maps/OSMMap';

const getVehicleImage = (type) => {
  switch(type) {
    case 'Ambulance': return 'https://images.pexels.com/photos/8942080/pexels-photo-8942080.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop';
    case 'Bike': return 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=100&h=100&fit=crop';
    case 'Scooty': return 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop';
    case 'Car': return 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=100&h=100&fit=crop';
    case 'Tractor': return 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?w=100&h=100&fit=crop';
    default: return 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=100&h=100&fit=crop';
  }
};

const Home = () => {
  const { user } = useAuthStore();
  
  const [mapCenter, setMapCenter] = useState([20.296, 85.824]);
  const [pickup, setPickup] = useState({ address: '', lat: null, lng: null });
  const [drop, setDrop] = useState({ address: '', lat: null, lng: null });
  const [bookingMode, setBookingMode] = useState('Personal Travel');
  const [vehicle, setVehicle] = useState('Bike');
  const [driverDetails, setDriverDetails] = useState({ name: 'John Doe', number: 'OD-02 1234' });
  const [suggestions, setSuggestions] = useState([]);
  const [activeInput, setActiveInput] = useState(null); 

  const [routeCoords, setRouteCoords] = useState([]);
  const [activeBooking, setActiveBooking] = useState(null);
  const [driverLocation, setDriverLocation] = useState(null);
  const [driverRouteCoords, setDriverRouteCoords] = useState([]);
  const [driverRouteIndex, setDriverRouteIndex] = useState(0);
  const [nearbyVehicles, setNearbyVehicles] = useState([]);

  useEffect(() => {
    if (pickup.lat && pickup.lng && !activeBooking) {
      const newVehicles = [];
      // Generate 3 random drivers near the user
      for (let i = 0; i < 3; i++) {
        newVehicles.push({
          id: i,
          lat: pickup.lat + (Math.random() * 0.02 - 0.01),
          lng: pickup.lng + (Math.random() * 0.02 - 0.01)
        });
      }
      setNearbyVehicles(newVehicles);
    } else {
      setNearbyVehicles([]);
    }
  }, [pickup.lat, pickup.lng, vehicle, activeBooking]);

  useEffect(() => {
    if (navigator.geolocation && !activeBooking) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const res = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            setPickup({ address: res.data.display_name || 'Current Location', lat: latitude, lng: longitude });
            setMapCenter([latitude, longitude]);
          } catch (error) {
            setMapCenter([latitude, longitude]);
          }
        },
        () => {},
        { enableHighAccuracy: true, timeout: 5000 }
      );
    }
  }, []);

  useEffect(() => {
    const searchParams = activeInput === 'pickup' ? pickup.address : drop.address;
    if (!searchParams || searchParams.length < 3) {
      setSuggestions([]);
      return;
    }
    const delayDebounceFn = setTimeout(async () => {
      try {
        const res = await axios.get(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchParams)}&limit=5`);
        setSuggestions(res.data);
      } catch (err) {}
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [pickup.address, drop.address, activeInput]);

  useEffect(() => {
    if (bookingMode === 'Personal Travel') {
      if (!['Bike', 'Scooty', 'Car'].includes(vehicle)) setVehicle('Bike');
    } else if (bookingMode === 'Medical Emergency') {
      if (!['Ambulance', 'Car'].includes(vehicle)) setVehicle('Ambulance');
    } else {
      if (!['Tractor', 'Truck'].includes(vehicle)) setVehicle('Tractor');
    }
  }, [bookingMode]);

  useEffect(() => {
    if (pickup.lat && drop.lat && !activeBooking) {
      const getRoute = async () => {
        try {
          const res = await axios.get(`https://router.project-osrm.org/route/v1/driving/${pickup.lng},${pickup.lat};${drop.lng},${drop.lat}?overview=full&geometries=geojson`);
          const coords = res.data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
          setRouteCoords(coords);
        } catch (e) {
          console.error('Route fetch error', e);
        }
      };
      getRoute();
    } else if (!activeBooking) {
      setRouteCoords([]);
    }
  }, [pickup.lat, drop.lat, activeBooking]);

  useEffect(() => {
    if (activeBooking && driverRouteCoords.length > 0) {
      const interval = setInterval(() => {
        setDriverRouteIndex(prevIndex => {
          const nextIndex = prevIndex + 1;
          if (nextIndex >= driverRouteCoords.length) {
            clearInterval(interval);
            toast.success('Driver has arrived!');
            return prevIndex;
          }
          setDriverLocation(driverRouteCoords[nextIndex]);
          return nextIndex;
        });
      }, 1000);
      return () => clearInterval(interval);
    } else if (activeBooking && driverLocation && driverRouteCoords.length === 0) {
      const interval = setInterval(() => {
        setDriverLocation(prev => {
           if (!prev) return prev;
           const newLat = prev[0] + (pickup.lat - prev[0]) * 0.15;
           const newLng = prev[1] + (pickup.lng - prev[1]) * 0.15;
           if (Math.abs(pickup.lat - newLat) < 0.0002 && Math.abs(pickup.lng - newLng) < 0.0002) {
             clearInterval(interval);
             toast.success('Driver has arrived!');
             return [pickup.lat, pickup.lng];
           }
           return [newLat, newLng];
        });
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [activeBooking, driverRouteCoords]);

  const handleSuggestionClick = (place) => {
    const lat = parseFloat(place.lat);
    const lng = parseFloat(place.lon);
    if (activeInput === 'pickup') {
      setPickup({ address: place.display_name, lat, lng });
      if (!drop.lat) setMapCenter([lat, lng]);
    } else {
      setDrop({ address: place.display_name, lat, lng });
      if (!pickup.lat) setMapCenter([lat, lng]);
    }
    setSuggestions([]);
    setActiveInput(null);
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) return toast.error('Geolocation not supported');
    toast.loading('Fetching location...', { id: 'geo' });
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          setPickup({ address: res.data.display_name, lat: latitude, lng: longitude });
          setMapCenter([latitude, longitude]);
          toast.success('Location found!', { id: 'geo' });
        } catch (error) {
          setPickup({ address: 'Current Location', lat: latitude, lng: longitude });
          setMapCenter([latitude, longitude]);
          toast.success('Location found!', { id: 'geo' });
        }
      },
      () => toast.error('Unable to retrieve location', { id: 'geo' }),
      { enableHighAccuracy: true }
    );
  };

  const handleBookRide = async () => {
    if (!user) return toast.error('Please login to book a ride');
    if (!pickup.lat || !drop.lat) return toast.error('Select valid locations');

    try {
      toast.loading('Finding nearest driver...', { id: 'book' });
      const distanceKm = Math.sqrt(Math.pow(pickup.lat - drop.lat, 2) + Math.pow(pickup.lng - drop.lng, 2)) * 111;

      const res = await axios.post(`${import.meta.env.VITE_API_URL}/bookings/create`, {
        bookingType: 'ride',
        vehicleType: vehicle.toLowerCase(),
        pickupAddress: pickup.address,
        dropAddress: drop.address,
        pickupLocation: { lat: pickup.lat, lng: pickup.lng },
        dropLocation: { lat: drop.lat, lng: drop.lng },
        distanceKm: distanceKm > 1 ? distanceKm.toFixed(1) : 5
      }, { headers: { Authorization: `Bearer ${useAuthStore.getState().token}` } });

      setActiveBooking(res.data);
      
      const mockDrivers = [
        { name: 'Ramesh Singh', number: 'OD-02 AB 1234' },
        { name: 'Sunil Kumar', number: 'OD-33 XY 9876' },
        { name: 'Prakash Das', number: 'OD-05 ZQ 5544' },
        { name: 'Hari Nayak', number: 'OD-01 PL 2211' }
      ];
      setDriverDetails(mockDrivers[Math.floor(Math.random() * mockDrivers.length)]);
      
      const driverStartLat = pickup.lat + (Math.random() * 0.02 - 0.01);
      const driverStartLng = pickup.lng + (Math.random() * 0.02 - 0.01);
      
      try {
        const routeRes = await axios.get(`https://router.project-osrm.org/route/v1/driving/${driverStartLng},${driverStartLat};${pickup.lng},${pickup.lat}?overview=full&geometries=geojson`);
        const coords = routeRes.data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
        setDriverRouteCoords(coords);
        setDriverRouteIndex(0);
        setDriverLocation(coords[0]);
      } catch (e) {
        setDriverLocation([driverStartLat, driverStartLng]);
      }
      
      toast.success('Driver Assigned! Track live location.', { id: 'book' });
    } catch (err) {
      toast.error('Failed to book ride', { id: 'book' });
    }
  };

  const cancelRide = () => {
    setActiveBooking(null);
    setDriverLocation(null);
    setDriverRouteCoords([]);
    setDriverRouteIndex(0);
    toast.success('Ride cancelled');
  };

  return (
    <div className="h-[calc(100vh-4rem)] w-full relative">
      <OSMMap 
        mapCenter={mapCenter} 
        pickup={pickup} 
        drop={drop} 
        routeCoords={routeCoords} 
        driverLocation={driverLocation} 
        nearbyVehicles={nearbyVehicles}
        vehicleType={vehicle}
      />
      
      {/* Booking Card */}
      {!activeBooking ? (
        <div className="absolute bottom-0 left-0 right-0 md:top-8 md:left-8 md:bottom-auto md:w-[400px] bg-white p-6 md:rounded-3xl shadow-2xl z-10 rounded-t-3xl border-t md:border border-black flex flex-col h-auto max-h-[85vh]">
          <h2 className="text-3xl font-extrabold text-black mb-4 tracking-tight">Where to?</h2>
          <div className="space-y-4 flex-grow pr-1">
            
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <input 
                  type="text" 
                  placeholder="Pickup Location" 
                  value={pickup.address}
                  onChange={(e) => { setPickup({ ...pickup, address: e.target.value }); setActiveInput('pickup'); }}
                  onFocus={() => setActiveInput('pickup')}
                  className="w-full p-4 bg-gray-50 border-2 border-black text-black font-bold focus:outline-none placeholder-gray-500 rounded-xl"
                />
                <button onClick={getCurrentLocation} className="p-4 bg-black text-white rounded-xl hover:opacity-80"><FaLocationArrow /></button>
              </div>
              {activeInput === 'pickup' && suggestions.length > 0 && (
                <ul className="absolute z-20 w-full bg-white border-2 border-black mt-1 max-h-48 overflow-y-auto rounded-xl">
                  {suggestions.map(s => (
                    <li key={s.place_id} onClick={() => handleSuggestionClick(s)} className="p-3 hover:bg-gray-100 cursor-pointer text-black font-bold border-b border-gray-200 flex items-start gap-2">
                      <FaMapMarkerAlt className="mt-1 flex-shrink-0" /> <span className="truncate">{s.display_name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="relative">
              <input 
                type="text" 
                placeholder="Drop Destination" 
                value={drop.address}
                onChange={(e) => { setDrop({ ...drop, address: e.target.value }); setActiveInput('drop'); }}
                onFocus={() => setActiveInput('drop')}
                className="w-full p-4 bg-gray-50 border-2 border-black text-black font-bold focus:outline-none placeholder-gray-500 rounded-xl"
              />
               {activeInput === 'drop' && suggestions.length > 0 && (
                <ul className="absolute z-20 w-full bg-white border-2 border-black mt-1 max-h-48 overflow-y-auto rounded-xl">
                  {suggestions.map(s => (
                    <li key={s.place_id} onClick={() => handleSuggestionClick(s)} className="p-3 hover:bg-gray-100 cursor-pointer text-black font-bold border-b border-gray-200 flex items-start gap-2">
                      <FaMapMarkerAlt className="mt-1 flex-shrink-0" /> <span className="truncate">{s.display_name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {/* Mode of Booking */}
            <div className="mb-2">
              <label className="block text-black font-bold mb-2 text-sm">Purpose of Booking</label>
              <select 
                value={bookingMode} 
                onChange={(e) => setBookingMode(e.target.value)}
                className="w-full p-3 bg-gray-50 border-2 border-black text-black font-bold focus:outline-none rounded-xl"
              >
                <option value="Personal Travel">Go Anywhere (Personal Travel)</option>
                <option value="Medical Emergency">Medical Emergency</option>
                <option value="Crop / Farming">Bring Crops (Farming)</option>
                <option value="Home Appliances">Bring Home Appliances</option>
              </select>
            </div>

            <div className="flex gap-2 overflow-x-auto py-2 pb-2 scrollbar-hide">
               {(bookingMode === 'Personal Travel' ? ['Bike', 'Scooty', 'Car'] : bookingMode === 'Medical Emergency' ? ['Ambulance', 'Car'] : ['Tractor', 'Truck']).map(type => (
                 <button 
                  key={type} 
                  onClick={() => setVehicle(type)}
                  className={`flex-shrink-0 px-4 py-2 font-bold border-2 rounded-xl transition-all ${vehicle === type ? 'bg-black text-white border-black' : 'bg-white text-black border-black hover:bg-gray-100'}`}
                 >
                   <div className="flex flex-col items-center gap-2">
                     <img src={getVehicleImage(type)} alt={type} className="w-16 h-10 object-cover rounded border border-gray-300" />
                     <span>{type}</span>
                   </div>
                 </button>
               ))}
            </div>

            <button onClick={handleBookRide} className="w-full py-4 bg-primary text-white font-bold rounded-xl text-lg hover:opacity-90 transition-opacity mt-4">
              Find {vehicle}
            </button>
          </div>
        </div>
      ) : (
        /* Live Tracking Card */
        <div className="absolute bottom-0 left-0 right-0 md:top-8 md:left-8 md:bottom-auto md:w-[400px] bg-white p-6 md:rounded-3xl shadow-2xl z-10 rounded-t-3xl border-t md:border border-black flex flex-col h-auto">
          <div className="flex items-center justify-between mb-6 border-b-2 border-black pb-4">
            <h2 className="text-3xl font-extrabold text-black tracking-tight">Driver Arriving</h2>
            <div className="text-black font-bold animate-pulse text-xl">2 mins</div>
          </div>
          
          <div className="flex items-center gap-4 bg-transparent p-4 mb-6 border border-black rounded-xl relative overflow-hidden">
            {/* Vehicle Background Photo (faded) */}
            <div 
              className="absolute inset-0 opacity-20 bg-cover bg-center"
              style={{
                backgroundImage: `url(${
                  vehicle === 'Ambulance' ? 'https://images.pexels.com/photos/8942080/pexels-photo-8942080.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop' :
                  vehicle === 'Bike' ? 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=400&h=200&fit=crop' :
                  vehicle === 'Scooty' ? 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop' :
                  vehicle === 'Car' ? 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=200&fit=crop' :
                  vehicle === 'Tractor' ? 'https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?w=400&h=200&fit=crop' :
                  'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400&h=200&fit=crop'
                })`
              }}
            ></div>
            <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(driverDetails.name)}&background=000&color=fff`} alt="Driver" className="w-14 h-14 rounded-full relative z-10 border-2 border-black"/>
            <div className="flex-grow relative z-10">
              <h3 className="font-extrabold text-black text-lg">{driverDetails.name}</h3>
              <p className="text-black font-bold">4.8 ★ • {vehicle}</p>
            </div>
            <div className="text-right relative z-10 flex flex-col items-end gap-1">
              <h3 className="font-extrabold text-black text-xl">{driverDetails.number}</h3>
              <img 
                src={getVehicleImage(vehicle)} 
                alt={vehicle} 
                className="w-12 h-8 object-cover rounded-md border-2 border-black shadow-sm"
              />
            </div>
          </div>

          <div className="flex gap-3">
             <button className="flex-1 py-4 bg-black text-white font-bold flex items-center justify-center gap-2 hover:opacity-80"><FaPhone/> Call</button>
             <button onClick={cancelRide} className="flex-1 py-4 bg-transparent border-2 border-black text-black font-bold flex items-center justify-center gap-2 hover:bg-gray-200"><FaTimes/> Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
