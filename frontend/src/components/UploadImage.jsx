import React, { useState, useRef } from "react";
import axios from "axios";

const PhotoProfil = ({ currentImage, onUploadSuccess }) => {
  const [preview, setPreview] = useState(
    currentImage ? `http://localhost:4000${currentImage}` : "/user.png"
  );
  const fileInputRef = useRef(null);

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);

    const formData = new FormData();
    formData.append("profile_image", file);

    try {
      const response = await axios.post(
        "http://localhost:4000/api/users/upload-profile-image",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );

      console.log("✅ Image uploadée :", response.data);

      if (onUploadSuccess) {
        onUploadSuccess(response.data.profile_image);
      }
    } catch (error) {
      console.error("Erreur lors de l’upload :", error);
    }
  };

  return (
    <div className="relative text-center mt-5">
      {/* Cercle cliquable */}
      <div
        onClick={handleImageClick}
        className="w-48 h-48 bg-white rounded-full border-4 border-purple-400 shadow-lg cursor-pointer overflow-hidden hover:scale-105 transition-transform duration-300 relative group"
        title="Cliquez pour changer la photo"
      >
        <img
          src={preview}
          alt="Avatar"
          className="w-full h-full object-cover rounded-full"
        />

        {/* Overlay visible au survol */}
        <div className="absolute inset-0 bg-purple-500/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
          <span className="text-white font-semibold">Changer</span>
        </div>
      </div>

      {/* Input caché */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default PhotoProfil;
