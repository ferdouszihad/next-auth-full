import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
//name , email , image
const userList = [
  { name: "hablu", password: "1234" },
  { name: "dablu", password: "5678" },
  { name: "bablu", password: "8901" },
];

export const authOptions = {
  // Configure one or more authentication providers
  providers: [
    CredentialsProvider({
      //  'Sign in with {name} button
      name: "Email & Password",

      //form inputs
      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },

        password: { label: "Password", type: "password" },

        secretCode: {
          label: "Secret Code",
          type: "number",
          placeholder: "enter code",
        },
      },

      async authorize(credentials, req) {
        const { username, password, secretCode } = credentials;

        //find user
        const user = userList.find((u) => u.name == username);
        //if !user => err
        if (!user) return null;

        //match password
        const isPassWordOk = user.password == password;

        if (isPassWordOk) {
          return user;
        }

        //my own login logic
        return null;
      },
    }),
    // ...add more providers here
  ],
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
