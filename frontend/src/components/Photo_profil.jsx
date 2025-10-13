import React, { useState, useRef } from 'react';

const PhotoProfil = () => {
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
      // Ici tu peux faire l'upload au backend si besoin
    }
  };

  return (
    <div style={{ position: 'relative', marginTop: '200px', textAlign: 'center' }}>
      {/* Cercle avec photo cliquable */}
      <div
        onClick={handleImageClick}
        style={{
          width: "250px",
          height: "250px",
          backgroundColor: "white",
          borderRadius: "50%",
          border: "2px solid black",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "2rem",
          color: "#a855f7",
          fontWeight: "bold",
          position: "absolute",
          top: "-1220px",
          left: "50%",
          transform: "translateX(-50%)",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          cursor: 'pointer',
          overflow: 'hidden'
        }}
        title="Cliquez pour modifier la photo"
      >
        <img
          src={preview || "/profil.png"}
          alt="Avatar"
          style={{
            width: "98%",
            height: "98%",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Input caché */}
      <input
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        ref={fileInputRef}
        onChange={handleFileChange}
      />

     
    </div>
  );
};

export default PhotoProfil;
