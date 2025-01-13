"use client";

import { useState } from 'react';
import BannerForm from './component/BannerForm'
import AdminBannerList from './component/BannerList';
import { Banner } from '@/app/store/bannerSlice';




export default function AdminBanners() {

  const [banner, setBanner] = useState({});


  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Banner Management</h1>
      <div className="flex gap-6 ">
      <BannerForm initialBanner ={banner}/>
      <AdminBannerList onEdit={(value)=>{
        console.log(value);
        setBanner(value);
      }}/>
      </div>
    </div>
  )
}

