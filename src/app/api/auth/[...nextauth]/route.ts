import NextAuthOptions from "next-auth/next";
import { authOptions } from "@/lib/auth";

const handler = NextAuthOptions(authOptions);

export { handler as GET, handler as POST };

