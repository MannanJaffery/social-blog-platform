"use client"

import {React,useState} from 'react'
import styles from './page.module.css'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import useSWR from "swr";


const Dashboard = () => {


  const { data: session, status } = useSession();

  const router = useRouter();
  const fetcher=(...args)=> fetch(...args).then((res)=>res.json());
  
  const {data:posts,isLoading}=useSWR(
    session?.user?.name ? `/api/posts/?username=${session.user.name}` : null,
    fetcher,
  );
  // console.log(session)
  // console.log(data);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [img, setimg] = useState("");


  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);


    if (!session) {
      setError("You must be logged in to create a post.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          
          title,
          img,
          content,
          description,
          username: session?.user.name,
        }),
      });

      if (!res.ok) throw new Error("Failed to create post");

      setTitle("");
      setDescription("");
      setContent("");
      setimg("");

      router.refresh(); // Refresh the dashboard
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };




  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/dashboard/login");
    }
  }, [status, router]); 


  if (status === "loading") {
    return <div>...Loading</div>;
  }


  if (status === "authenticated") {

    console.log(posts);
    return (

      <div className={styles.dashboard}>


      <div className={styles.post}>
      <h1>Create a New Post</h1>
     
      <form onSubmit={handleSubmit} className={styles.form}>
        <input className={styles.inputform}
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        
        <input className={styles.inputform}
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input 
        className={styles.inputform}
        type="text" 
        placeholder="Image"
        value={img}
        onChange={(e)=>setimg(e.target.value)} />

        <textarea
          className={styles.inputform}
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
        <button type="submit" disabled={loading} className={styles.btn}>
          {loading ? "Posting..." : "Post"}
        </button>
      </form>
    </div>


        <h1>All posts of user {session?.user.name}</h1>
        {posts?.length > 0 ? (
          posts.map((post) => (
            <div key={post._id} className={styles.allpost}>
              <h2>{post.title}</h2>
              <h2>{post.description}</h2>
              <h2>{post.content}</h2>
            </div>
          ))
        ) : (
          <p>No content</p>
        )}
      </div>
    );
  }
  







  return null;
};

export default Dashboard;
