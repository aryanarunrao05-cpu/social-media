'use client'
import Navbar from "../components/Navbar"
import Post from "../components/Post"
import UploadBox from "../components/UploadBox"
import { useState } from "react"

export default function Profile(){
    const[posts,setPosts] = useState([]);
    function addPost(newPost){
        setPosts((prevPosts) => [newPost,...prevPosts])
    }
    function deletePost(id){
        setPosts((prevPosts) => prevPosts.filter((post)=>post.id!==id))
    }
    function addComment(postID,text){
        setPosts((prevPosts)=>
            prevPosts.map((post) => {
                if(post.id === postID){
                    return {...post,comments: [...post.comments,text]};
                }
                return post;
            })
        );
    }
    return(
        <>
        <UploadBox onAddPost = {addPost}/>
        {posts.map((post) => (
            <Post 
                key = {post.id}
                post = {post}
                onDelete = {deletePost}
                onComment = {addComment} />
        ))}
        </>
    )

}