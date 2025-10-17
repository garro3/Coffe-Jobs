import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const UploadImage = ({ infosOfUser, setInfosOfUser, small = false }) => {
  const [preview, setPreview] = useState("/user.png");
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  // Met à jour la preview dès que infosOfUser change
  useEffect(() => {
    if (infosOfUser?.data?.profile_image) {
      setPreview(`http://localhost:4000${infosOfUser.data.profile_image}`);
    }
  }, [infosOfUser]);

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const localUrl = URL.createObjectURL(file);
    setPreview(localUrl);
    setUploading(true);

        const formData = new FormData();
        formData.append("profile_image", selectedFile);

        try {
            const response = await axios.post("compagnies/upload-profile-image", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setMessage("Image successfully uploaded.")
            console.log("Image uploaded: ", response.data.profile_image)
            setTimeout(() => {
                window.location.reload();
            }, 2000)
        } catch (err) {
            console.log(err)
        }
      

      if (response.data.profile_image) {
        setInfosOfUser((prev) => ({
          ...prev,
          data: {
            ...prev.data,
            profile_image: response.data.profile_image,
          },
        }));

        // Met à jour la preview avec l'URL finale du serveur
        setPreview(`http://localhost:4000${response.data.profile_image}`);
      }
    }
     catch (error) {
      console.error("❌ Erreur lors de l’upload :", error);
    } finally {
      setUploading(false);
    }
  };

  const imageClasses = small
    ? "w-10 h-10 rounded-full border-2 border-gray-200 object-cover"
    : "w-full h-full object-cover rounded-full";

  const containerClasses = small
    ? "relative flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
    : "w-48 h-48 bg-white rounded-full border-4 border-purple-400 shadow-lg cursor-pointer overflow-hidden hover:scale-105 transition-transform duration-300 relative group";

  return (
    <div className="relative text-center mt-5">
      <div
        onClick={handleImageClick}
        className={containerClasses}
        title="Cliquez pour changer la photo"
      >
        <img src={preview} alt="Avatar" className={imageClasses} />

        {!small && (
          <div className="absolute inset-0 bg-purple-500/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
            {uploading ? (
              <span className="text-white font-semibold">Envoi...</span>
            ) : (
              <span className="text-white font-semibold">Changer</span>
            )}
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}

export default UploadImage;
