import { authOptions } from "@/app/configuration/auth";
import NextAuth from "next-auth";

export const handler = NextAuth(authOptions);


export {handler as GET, handler as POST}

// app/api/auth/[...nextauth]/route.ts
// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import axios from "axios";

// const handler = NextAuth({
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         username: { label: "Username", type: "text" },
//         password: { label: "Password", type: "password" },
//       },
//       async authorize(credentials) {
//         if (!credentials) return null;

//         try {
//              const res = await axios.post(
//             "http://localhost:8000/token",
//             new URLSearchParams({
//                 username: credentials.username,
//                 password: credentials.password,
//             }),
//             {
//                 headers: {
//                 "Content-Type": "application/x-www-form-urlencoded",
//                 },
//             }
//             );

//           const user = res.data;

//           if (user && user.access_token) {
//             return {
//               id: credentials.username,
//               accessToken: user.access_token,
//             };
//           }

//           return null;
//         } catch (error) {
//           console.error("Login error:", error);
//           return null;
//         }
//       },
//     }),
//   ],
//   session: {
//     strategy: "jwt",
//   },
//   callbacks: {
//     async jwt({ token, user }) {
//       if (user) {
//         token.accessToken = user.accessToken;
//       }
//       return token;
//     },
//     async session({ session, token }) {
//       session.accessToken = token.accessToken;
//       return session;
//     },
//   },
//   pages: {
//     signIn: "/login",
//   },
// });

// export { handler as GET, handler as POST };
