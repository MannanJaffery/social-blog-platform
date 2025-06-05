
import { NextResponse } from "next/server";
import Post from "../../../../models/Post";
import connect from "../../../../utils/db";

export const GET=async (request)=>{


    const url=new URL(request.url, "http://localhost:3000");
    const username=url.searchParams.get("username");
    console.log(username);

    try{

        await connect();
        console.log("conncted to database successfully")
        let posts;
        if(username){
            posts=await Post.find({username});
        }
        else{
            posts=await Post.find();
        }
        console.log("Retrieved posts:", posts);
        return new NextResponse(JSON.stringify(posts),{status:200});
    }
    catch(err){
        console.log(err);
        return new NextResponse("Data Base Error",{status: 500});
    }
}


export const POST=async (request)=>{

    try{
    await connect();
    const {title , img , content , description, username}=await request.json();

    if(!title|| !img || !content || !description|| !username){
        return new NextResponse("missing required fields ", {status:400})
    }


    const newPost=new Post({
        title,
        img,
        content,
        description,
        username,

    })

    await newPost.save();


}

catch(err){
    console.log("error in post request");
}



}
