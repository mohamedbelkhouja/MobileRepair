import React, { useState } from "react";
import axios from "axios";
import './ProfilePictureUpload.css'
import { apiUrl } from "../../config/api";

const ProfilePictureUpload = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null); // aperçu avant upload
  const [uploadedImage, setUploadedImage] = useState(null); // image après upload réussi
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile)); 
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Veuillez sélectionner une image");
      return;
    }

    const formData = new FormData();
    formData.append("profile_picture", file);

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        apiUrl("/api/upload-profile-picture"),
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setMessage("✅ " + response.data.message);

      // Si ton backend renvoie l’URL de l’image, tu l’utilises ici
      if (response.data.image_url) {
        setUploadedImage(response.data.image_url);
      } else {
        // Sinon on garde le preview local
        setUploadedImage(preview);
      }

      setFile(null); 
      setPreview(null);

    } catch (error) {
      setMessage("❌ Erreur lors de l’upload");
      console.error(error);
    }
  };

  return (
    <div className="profile-upload-container">
      <h3>Changer la photo de profil</h3>

      {preview && (
        <img
          src={preview}
          alt="Aperçu avant upload"
          className="profile-preview"
        />
      )}

      <div className="profile-form">
        <input type="file" accept="image/*" onChange={handleFileChange} />
        <button onClick={handleUpload}>Télécharger</button>
      </div>

      {message && <p className="upload-msg">{message}</p>}

      {uploadedImage && (
        <div className="uploaded-section">
          <h4>Votre photo de profil :</h4>
          <img
            src={uploadedImage}
            alt="Profil"
            className="profile-uploaded"
          />
        </div>
      )}
    </div>
  );
};

export default ProfilePictureUpload;
