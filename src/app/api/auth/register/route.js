import User from "../../../../../models/User";
import connect from "../../../../../utils/db";
import bcrypt from "bcryptjs"

export const POST= async (request)=>{
const {name,email,password}=await request.json();

await connect();
const secure_password= await bcrypt.hash(password,10);

const newUser = new User({
    name,
    email,
    password:secure_password,
})

try{
    
    await newUser.save();
    return new Response(
        JSON.stringify({ message: "User created successfully" }),
        { status: 201 }
      );


}
catch (err){
console.log(err);
return new Response(
    JSON.stringify({ error: "Failed to create user" }),
    { status: 500 }
  );
}
}