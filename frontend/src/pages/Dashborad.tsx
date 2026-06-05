import { createClient } from "@/lib/supabase/client";
import axios from "axios";
import type { User } from "@supabase/supabase-js";
import { useState} from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { BACKEND_URL } from "@/lib/config";

const supabase = createClient();

export default function Dashborad() {
    const naviate = useNavigate();

    const [user, setUser] = useState<User | null>(null);
    useEffect(() => {
        async function getInfo(){
            const { data, error } = await supabase.auth.getUser();
            if(data.user){
                setUser(data.user);
            }
            // console.log("User info:", data, error);
        } 
        getInfo();
    }, []);
    // console.log("Current user:", user);

    useEffect(() => {

        async function getExistingConversations(){
            if(user){
               const {data: {session}} = await supabase.auth.getSession();
               const jwt = session?.access_token
               const response = await axios.get(`${BACKEND_URL}/conversations`,{
                    headers: {
                        Authorization: jwt
                    }
               })
               const resp = await axios.get(`${BACKEND_URL}/conversations/:conversationId`,{
                    headers: {
                        Authorization: jwt
                    }
               })

               console.log("Existing conversations:", response.data);
               console.log("Existing conversations:", resp.data);

            }
        }

        getExistingConversations();
        
    },[user])

    return <div>
        {!user && <button onClick={() => naviate("/auth")}>Sign In</button>}
        {user && <div>
            {user?.email}
            <button onClick={() => {
                supabase.auth.signOut()
                setUser(null);
                }}>Logout</button>
        </div>}
    </div>
}