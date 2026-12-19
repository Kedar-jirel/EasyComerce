"use client";

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/app/store/store'
import { addBanner, Banner, fetchBannersByCategory } from '@/app/store/bannerSlice'
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash2, PencilIcon } from "lucide-react";
import { toast } from "sonner";

interface BannerFormProps{
  initialBanner: Banner
}

export default function BannerForm({initialBanner}:BannerFormProps) {
  
  const dispatch = useDispatch<AppDispatch>();


  const categories = [
    'Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Toys & Hobbies', 'Health & Beauty', 'Automotive', 'Industrial'
    ]

    const [banner, setBanner] = useState<Banner>({
      id:"",
      title:"",
      description:"",
      category:"",
      image:""
    });

    const [title, setButtonTitle] = useState<String>("Add New Banner");

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setBanner((prev) => ({
        ...prev,
        [name]:  value,
      }));
    
    };
  
    const handleCheckboxChange = (name: string, checked: boolean) => {
      // setProduct((prev) => ({
      //   ...prev,
      //   [name]: checked,
      // }));
    };
  
    useEffect(() => {
      setBanner(initialBanner); 
      if(initialBanner.id){
        setButtonTitle("Update Banner")
      }
      // Update state when props change
    }, [initialBanner]);
  
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {

      // const file = e.target.files?.[0];
      // if (file) {
      //   const reader = new FileReader();
      //   reader.onloadend = () => {
      //     setProduct((prev) => ({
      //       ...prev,
      //       image: file.name, // or the file URL after uploading it to a server
      //     }));
      //   };
      //   reader.readAsDataURL(file);
      // }
    };
  

  

    const handleCancel = () => {
      setBanner({
        id: "",
        title: "",
        description: "",
        category: "",
        image: "",
      });
      setButtonTitle("Add New Banner"); // Reset the button title
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setBanner((prev) => ({ ...prev, [name]: value }));
    };


  

 const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
     if (!banner?.title?.trim() || !banner?.description?.trim() || !banner?.image?.trim()) {
       toast.error("Please fill in all required fields: Title, Description, and Image.");
       return;
     }
     setIsSubmitting(true);
     try {
       // Dispatch the action to add the product to the Redux store
       await dispatch(addBanner(banner)).unwrap();
       toast.success(banner.id ? "Banner updated successfully" : "Banner added successfully");
       setBanner({
         id: "",
         title: "",
         description: "",
         image: "",
       });
       setButtonTitle("Add New Banner");
       dispatch(fetchBannersByCategory("All"));
     } catch (error) {
       toast.error("Failed to save banner.");
     } finally {
       setIsSubmitting(false);
     }    
      
    };
  
  return (
         <div className="w-1/3 bg-white p-6 rounded-[6px]">
        <h2 className="text-2xl font-semibold mb-6">{title}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block mb-1">
              Title
            </label>
            <Input
            className='rounded-[6px]'
              type="text"
              id="title"
              name="title"
              value={banner.title}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="description" className="block mb-1">
              Description
            </label>
            <Input
            className='rounded-[6px]'
              type="text"
              id="description"
              name="description"
              value={banner.description}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="category" className="block mb-1">
              Category
            </label>
            <select
            
              id="category"
              name="category"
              value={banner.category}
              onChange={handleInputChange}
              required
              className="w-full p-2 border border-gray-300 rounded-[6px]">
              <option value="" disabled>Select a category</option>
              {categories.map((category, index) => (
                <option key={index} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          <div>

          <div>
            <label htmlFor="image" className="block mb-1">
              Image
            </label>
            <Input
            className='rounded-[6px]'
              type="text"
              id="image"
              name="image"
              value={banner.image}
              onChange={handleChange}
              required
            />
          </div>
  {/* <label htmlFor="image" className="block mb-1">
    Image
  </label>
  <div className="flex items-center">
    <Input
      type="text"
      id="image"
      name="image"
      value={banner.image || ""}
      onChange={handleImageChange} // Updates the banner image with the URL
      className="w-full mr-2"
      placeholder="Paste image URL here"
    />
    <Button
      onClick={() => document.getElementById("imageInput")?.click()}
      type="button"
      className="bg-blue-600 hover:bg-blue-700 text-white"
    >
      Choose Image
    </Button>
    <input
      id="imageInput"
      type="file"
      accept="image/*"
      onChange={handleImageChange} // Optional: handle file upload as a fallback if needed
      className="hidden"
    />
  </div> */}
</div>

<div className="flex space-x-4">
          <Button
            type="button"
            onClick={handleCancel}
            className="w-48 bg-gray-400 hover:bg-gray-500 text-white rounded-[6px]"
           >
            Cancel
          </Button>
          <Button 
              onClick={handleSubmit}
              type="submit" 
              disabled={isSubmitting}
              className={`w-48 bg-brand-vermilion hover:bg-brand-vermilion-dark text-white rounded-lg`}>
                {isSubmitting ? "Adding..." : title}
            </Button>
            </div>
        </form>
      </div>
    );
  };
