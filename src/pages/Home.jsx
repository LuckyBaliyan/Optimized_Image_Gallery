import React, { useEffect, useState } from 'react'
import axios from 'axios';
import {throttle} from 'lodash';
import ImageCard from '../components/ImageCrad';
import Transition from '../components/Transition';

const Home = () => {
  //Functuonality using session storage to quickly fecth recent data
  const [data,setData] = useState(()=>{
    const chaced = sessionStorage.getItem('imageData');
    return chaced?JSON.parse(chaced):[]
  });

  const [page,setPage] = useState(()=>{
    const chacedPage = sessionStorage.getItem('pageData');
    return chacedPage?Number(chacedPage):1;
  });


  const [loading,setLoading] = useState(true);
  const [error,setError] = useState('');

  //to generate truly unique id's so that we can use them as a key in rendering using map or forEach

  const normalizedData = (item)=>
    item.map(item=>({...item,_uuid:crypto.randomUUID()}));
  
  useEffect(()=>{
     const  getData = async()=>{

      const chaced = sessionStorage.getItem('imageData');
      const chacedPage = sessionStorage.getItem('pageData');

      if(chaced && Number(chacedPage)>=page){
        setLoading(false);
        return;
      }
   try{
      setLoading(true)
      const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=30`);
      const res = response.data;
      const normalized = normalizedData(res);

      const updatedData = [...data,...normalized];
      setData(updatedData);
            //set the data into session swtorage
      sessionStorage.setItem('imageData',JSON.stringify(updatedData));
      sessionStorage.setItem('pageData',String(page));
   }catch(error){
    console.log(error);
    setError(error.message);
   }finally{
    setLoading(false)
   }
   }

   getData();
  },[page])

  //add debouncing to the button with a custome throttle of 1sec by installing package lodash

  const handleLoadMore = throttle(() => {
  setPage(prev => prev + 1);
  }, 1000);

  //Memoise the imageCard 

  return (
    <div>
      <div className='flex items-center flex-wrap justify-around mb-5 mt-5 perspective-midrange'>
        {data.map((elem)=>(
            <ImageCard key={elem._uuid} author={elem.author} id={elem.id} />
        ))}
      </div>
      <button className='w-full mt-2 rounded-none bg-transparent  text-gray-500 border-t-[1px] border-gray-400 
      hover:opacity-80' onClick={handleLoadMore} disabled={loading}>
        {loading?'Loading....':'Load More'}
      </button>
    </div>
  )
}

export default Transition(Home);