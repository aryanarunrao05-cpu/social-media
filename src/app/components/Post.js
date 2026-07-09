'use client'
import './UploadBox.css'
import '../globals.css'
import { useState } from 'react'
export default function Post({ post,onDelete,onComment }){
    const [comment,setComments] = useState("");
    const[isCommenting,setIsCommenting] = useState(false);
    function handleComments(e){
        setComments(e.target.value);
        console.log(e.target.value);
    }
    function handleIsCommenting(){
        setIsCommenting(true);
    }
    function handleSubmitComments(){
        onComment(post.id,comment);
        setComments("");
    }
    return(
        <div className="Post">
            <img src = {post.image} alt = "Post" className="postImage"/>
            <h2>{post.caption}</h2>
            <button
                onClick={() => onDelete(post.id)}
                id = 'delete-button'
            >
                Delete
            </button>
            <button
                onClick={handleIsCommenting}
                className='comment-button'
            >
                Comment
            </button>
            {isCommenting &&(
                <div>
                    {post.comments.map((c,index)=>(
                        <p key = {index} id = "comment-section">{c}</p>
                    ))}
                    <textarea
                        onChange={handleComments}
                        placeholder='Comment'
                        value = {comment}
                        className='comment-area'
                    />
                <button 
                    onClick={handleSubmitComments}
                    className='post comment-button'
                >
                    Post Comment
                </button> 
                </div>
            )}
        </div>
    )
}