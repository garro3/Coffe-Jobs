import axios from "axios";
import { useState } from "react";

const UploadImage = () => {

    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setSelectedFile(file);
        setPreview(URL.createObjectURL(file));
    }

    const handleUpload = async () => {
        if (!selectedFile) {
            return;
        }

        const formData = new FormData();
        formData.append("profile_image", selectedFile);

        try {
            const response = await axios.post("users/upload-profile-image", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            console.log("Image uploaded: ", response.data.profile_image)
        } catch (err) {
            console.log(err)
        }
    }
    return (
        <div>
            <h1>Changer votre image de profil</h1>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {preview && <img src={preview} alt="Prévisualisation" style={{ width: "100px", height: "100px" }} />}
            <button onClick={handleUpload}>Uploader</button>
        </div>
    )
}
export default UploadImage;