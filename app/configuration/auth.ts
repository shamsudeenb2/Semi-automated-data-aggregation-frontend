
import CredentialsProvider from "next-auth/providers/credentials";
import { getServerSession } from "next-auth/next";
import axios from "axios";


const login = async (credentials) => {
  try {
     const res = await axios.post(
        "http://localhost:8000/token",
         new URLSearchParams({
            username: credentials.username,
            password: credentials.password,
        }),
            {
                headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                },
            }
            );

          const user = res.data;

          if (user && user.access_token) {
            console.log("token", user)
            return user
          }

          return null;
  } catch (err) {
    console.log(err);
    throw new Error("Failed to login!");
  }
};

// ...authConfig,
export const authOptions={  
  secret: 'process.env.AUTH_SECRET',
  providers: [
    CredentialsProvider({
        name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials) return null;
        try {
          const user = await login(credentials);
          return user;
        } catch (err) {
          throw new Error("Authentication failed!");
        }
      },
    }),
  ],
  // ADD ADDITIONAL INFORMATION TO SESSION
    session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.name = user.name;
        token.role = user.role
      }
      return token;
    },
    async session({ session, token }) {
      if(token){
        session.user.accessToken = token.accessToken;
        session.user.name = token.name;
        session.user.role = token.role;
      }
      
      return session;
    },
  },
  pages: {
    signIn: "/pages",
  },
};


const getSession = () => getServerSession(authOptions)

export { getSession }