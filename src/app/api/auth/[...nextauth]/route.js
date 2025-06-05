import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import User from "../../../../../models/User";
import CredentialsProvider from "next-auth/providers/credentials";
import connect from "../../../../../utils/db";
import bcrypt from "bcryptjs"


export const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),


    CredentialsProvider({
     
      id:"credentials",
      name:"Credentials",
      async authorize(credentials){



          try{

               await connect();

                const user= await User.findOne({email: credentials.email})
  
              if(user){
                  const password_correct=await bcrypt.compare(


                    credentials.password,
                       user.password, 
                  )

                  console.log("user found")


                  if(password_correct){
                    console.log("password is correct")
                    return user;
                  }
                  else{
                    throw new Error("wrong password");
                  }

              }
              else{
                console.log("user not found error");
              }
  
          }
          catch(err){
              console.log(err)
         
          }

          return;
      }
  }),
  ],
  secret: process.env.AUTH_SECRET,


  
});


export { handler as GET, handler as POST }; 