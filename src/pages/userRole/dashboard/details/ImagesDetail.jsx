import React, { useState } from "react";
import {
  CameraIcon,
  LoaderIcon,
  LeftDirectionArrow,
} from "../../../../assets/icons/icons";
import { useNavigate } from "react-router-dom";
import kitchenImage from "../../../../assets/images/kitchen-image.png";

const ImagesDetail = ({ product }) => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0].name);
      navigate("analyzing");
    }
  };

  const products = [
    {
      id: 1,
      title: "Granite Slabs",
      price: 39.99,
      rating: 4.5,
      status: "In Stock",
      image: kitchenImage,
    },
    {
      id: 2,
      title: "Granite Slabs",
      price: 39.99,
      rating: 4.5,
      status: "In Stock",
      image: kitchenImage,
    },
    {
      id: 3,
      title: "Granite Slabs",
      price: 39.99,
      rating: 4.5,
      status: "In Stock",
      image: kitchenImage,
    },
  ];

  // Simple star icon (Tailwind + inline SVG)
  const Star = ({ className = "w-4 h-4 text-yellow-400" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.88 8.719c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  const ProductCard = ({ product }) => {
    return (
      <div className="relative rounded-[16px] bg-[#FFFFFF] shadow-sm transition-shadow hover:shadow-md hover:cursor-pointer p-4 border border-[#1D4ED824]">
        <div className="overflow-hidden rounded-t-2xl">
          <img
            src={product.image}
            alt={product.title}
            className="h-44 w-full object-cover rounded-[10px]"
          />
        </div>

        <div className="py-2">
          <div className="flex justify-between items-center">
            <h3 className="text-[1rem] font-semibold text-[#2A2A2A] leading-[100%] font-poppins ">
              {product.title}
            </h3>
            {/* Status badge */}
            <span className="rounded-[45px] bg-[#F9FAFB] text-[#1D4ED8] px-2.5 py-1 text-[10px] leading-[18px] font-semibold font-poppins">
              {product.status}
            </span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <p className="text-[1.125rem] font-semibold text-[#1D4ED8] font-poppins leading-[141%] ">
              $ <span className="tabular-nums">{product.price.toFixed(2)}</span>
            </p>

            <div className="flex items-center gap-1.5">
              <Star />
              <span className="text-xs font-medium text-[#2A2A2A80]">
                {product.rating}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-primary-50 mt-2 p-3 sm:p-4 md:p-6 pb-6">
      {/* Page Title */}
      <div className="flex items-center gap-2 mb-4">
        <div onClick={() => navigate(-1)} className="cursor-pointer">
          <LeftDirectionArrow />
        </div>
        <h2 className="text-lg sm:text-xl font-medium text-gray-900">
          Scan Another Room
        </h2>
      </div>

      <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-full">
        <div className="w-full">
          <div className="flex flex-col bg-[#F9FAFB] rounded-2xl p-4 sm:p-6 shadow-sm space-y-2">
            {/* Heading */}
            <h2 className="text-[1rem] font-medium font-poppins text-[#2A2A2A] tracking-[-0.01em]">
              Scan Completed
            </h2>
            <h2 className="text-[0.875rem] font-normal font-poppins text-[#2A2A2A99] tracking-[-0.01em] leading-[18px] pb-6">
              We found 3 products that match items in your room.
            </h2>
            {/* Matched Products */}
            <h3 className="pb-2 text-[0.875rem] font-medium font-poppins text-[#212529] ">
              Matched Products
            </h3>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-[300px] ">
              <button className="bg-[#F4F4F4] text-[#1D4ED8] rounded-[10px] border border-[#1D4ED8] text-[0.75rem] font-semibold font-poppins leading-[18px] px-5 py-3">
                Scan Another Room
              </button>
              <button className="bg-[#1D4ED8] text-[#FFFFFF] rounded-[10px] text-[0.75rem] font-semibold font-poppins leading-[18px] px-5 py-3 ">
                Browse More Product
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImagesDetail;
