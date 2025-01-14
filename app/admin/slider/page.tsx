"use client";

import { useState } from 'react';
import SliderForm from './component/SliderForm'
import AdminBannerList from './component/SliderList';

export default function AdminSlider() {

  const [banner, setSlider] = useState({
    id:"",
    category:'',
    imageUrl:''
  });


  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Banner Management</h1>
      <div className="flex gap-6 ">
      <SliderForm initialSlider = {banner}/>
      <AdminBannerList onEdit={(value)=>{
        console.log(value);
        setSlider(value);
      }}/>
      </div>
    </div>
  )
}

