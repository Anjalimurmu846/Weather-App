import React, { useEffect, useState } from 'react'
import './Weather.css'
import search from '../assets/search.png'
import clear from '../assets/clear.png'
import cloud from '../assets/cloud.png'
import drizzle from '../assets/drizzle.png'
import humidity from '../assets/Humidity.png'
import rain from '../assets/rain.png'
import snow from '../assets/snow.png'
import wind from '../assets/wind.ico'

const Weather = (props) => {
  const { data, city, setCity } = props;
  const [image, setImage]= useState('')
  useEffect(()=>{
    console.log(props.data.weather);
    
    if (props.data.weather?.[0]?.main == 'Mist') {
      setImage(snow)
    }else if(props.data.weather?.[0]?.main == 'Haze'){
      setImage(clear)
    }else if(props.data.weather?.[0]?.main == 'Clouds'){
      setImage(cloud)
    }else if(props.data.weather?.[0]?.main == 'Rain'){
      setImage(rain)
    }else if(props.data.weather?.[0]?.main == 'Wind'){
      setImage(wind)
    }else if(props.data.weather?.[0]?.main == 'Drizzle'){
      setImage(drizzle)
    }else{
      setImage(clear)
    }
    
  },[props])
  return (

    <div className='weather'>

      <div className='search-bar'>
        <input 
            type='text' 
            value={props.city}
            onChange={(e)=> setCity(e.target.value)}
            onKeyDown={props.onKeyPress}
            placeholder='Enter city'
            />
      </div>

    {data.main ? (   
        <>
          <img src={image} alt="" className="weather-icon" />
          <p className="temperature">{Math.round(data.main.temp)}°C</p>
          <p className="location">{data.name}</p>

          <div className="weather-data">
            <div className="col">
              <img src={humidity} alt="" width={60} />
              <div>
                <p>{data.main.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>
            <div className="col">
              <img src={wind} alt="" width={60} />
              <div>
                <p>{data.wind.speed} km/h</p>
                <span>Wind speed</span>
              </div>
            </div>
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default Weather
