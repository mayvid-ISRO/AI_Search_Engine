import type { NextFunction, Request, Response } from 'express';
import { createSupaBaseClient } from './client';
import { prisma } from './db';

const client = createSupaBaseClient();

export async function middleware(req: Request, res: Response, next: NextFunction) {
    const token  = req.headers.authorization; // Assuming Bearer token

    const data = await client.auth.getUser(token);
    const userId = data.data.user?.id;
    if (userId){
        try{
            await prisma.user.create({
                data: {
                    id: data.data.user?.id!,
                    email: data.data.user?.email! ,
                    provider: data.data.user?.app_metadata?.provider === "google" ? "Google" : "Github",
                    name: data.data.user?.user_metadata?.full_name,
                    supabaseId: data.data.user?.id!,
                    
                }
            })
        }catch(e){
            console.log("User already exists in the database");
        }
        (req as any).userId = userId; // Attach user ID to request object for downstream handlers
        next();
    }else{
        res.status(401).json({ error: 'Unauthorized' });
    }
}
