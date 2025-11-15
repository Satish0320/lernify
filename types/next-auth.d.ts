import { DefaultSession } from "next-auth";

declare module "next-auth"{
    interface session{
        user:{
            id: string;
            role: string
        } & DefaultSession["user"]
    }

    interface User extends DefaultUser {
    role: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: string;
  }
}
