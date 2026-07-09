'use client'
import "./UploadBox.css"
import { useState } from "react"
export default function UploadBox( {onAddPost} ){
    const[caption,setCaption] = useState("");
    const[image,setImage] = useState(undefined);
    
    function handleCaptionChange(e){
        setCaption(e.target.value);
        console.log(e.target.value);
    }
    function handleImageChange(e){
        const file = e.target.files[0];

        if (!file)return;

        const imageURL = URL.createObjectURL(file);
        setImage(imageURL);
    }
    function handlePost(){
        const newPost = {
        id: Date.now(),
        image: image,
        caption: caption,
        comments: []
    }
        onAddPost(newPost);
        
    }
    return(
        <div className="uploadBox">
            <textarea
            onChange = {handleCaptionChange} 
            value = {caption} 
            placeholder="Caption" 
            className="caption"
            />
            <input 
            onChange = {handleImageChange} 
            type= "file" 
            placeholder="image" 
            className="image"
            />
            <button onClick = {handlePost}
            id = "post-button"
            >
                Post
            </button>
        </div>
    )
}