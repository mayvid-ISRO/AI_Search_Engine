import { tavily } from '@tavily/core';
import express from "express";
import { Groq } from 'groq-sdk';
import { PROMPT_TEMPLATE, SYSTEM_PROMPT } from './prompts';
import { middleware } from './middleware';
import cors from "cors"
import { prisma } from './db';
// import { prisma } from './db';


const groq = new Groq({ apiKey: process.env.AI_GATEWAY_API_KEY });
const client = tavily({ apiKey:process.env.TAVILY_API_KEY});
const app = express();

app.use(express.json());
app.use(cors());

// testing database connection and prisma client
// const res = await prisma.user.create({
//     data: {
//         email: "user@example.com",
//         provider: "Google",
//         name: "John Doe"
//     }
// })
// console.log(res);

// TODO - we need to add authentication and user management here, for now it is done using supabase auth, but we can move to next auth or any other solution in the future. We also need to manage user credits and access to the endpoints based on that. For now, we will assume that the user has access to the endpoints and has enough credits to hit the llm endpoint. We will also need to store the past conversations in the database for the follow up questions and context management. For now, we will skip that part and focus on the core functionality of hitting the llm with the prompt and streaming back the results. 
//  // SignUp
// app.post("/signup",async (req,res) => {

// });

// // SignIn
// app.post("/signin",async (req,res) => {

// });

// past conversation
app.get("/conversations",middleware,async (req,res) => {
    const userId = (req as any).userId;
    const conversations = await prisma.conversation.findMany({
        where: {
            userId
        }
    });
    res.json({
        userId,
        conversations
    });
});

// past conversation get
app.get("/conversations/:conversationId",middleware,async (req,res) => {
    const userId = (req as any).userId;
    const conversationId = req.params.conversationId;
    const conversation = await prisma.conversation.findFirst({
        where: {
            id: Array.isArray(conversationId)
                ? { in: conversationId }
                : conversationId,
            userId
        },
        include: {
            message: true
        }
    });
    res.json({
        userId,
        conversation
    });
});
 

app.post("/purplexity_ask",middleware,async (req, res) => {
    // step 1: get the query from the user

    const query = req.body.query; 

    // step 2: make sure user has access /credits to hit the endpoint


    // step 3:  check if we have web search indexed for the similar query

    // step 4: if not, web search to gather the soruces 
    const webSearchResponse = await client.search(query, {
        searchDepth: "advanced"
    });
    const webSearchResult = webSearchResponse.results;
    
    // step 5: do some context engineering on the prompt and the web search results
    const prompt = PROMPT_TEMPLATE
    .replace("{{WEB_SEARCH_RESULTS}}", JSON.stringify(webSearchResult))
    .replace("{{USER_QUERY}}",query)

    // step 6: hit the llm with the prompt and stream back the results
    const chatCompletion = await groq.chat.completions.create({
        messages: [
            {
            "role": "user",
            "content": prompt
            },
            {
            "role": "system",
            "content": SYSTEM_PROMPT
            }
        ],
        model: "openai/gpt-oss-120b",
        stream: true,
    });
    // console.log(query);
    res.setHeader('Cache-Control', 'no-cache');
    // res.setHeader('Content-Type', 'text/event-stream');
    // res.setHeader("Connection", "keep-alive");
    for await (const chunk of chatCompletion) {
        const content = chunk.choices?.[0]?.delta?.content;
        if (content) {
            res.write(content);
        }
    }

    res.write("\n<SOURCES>\n");

    // step 7: also stream back the soruces and follow up questions (which we can get from another parallel call to the llm)
    res.write(JSON.stringify(webSearchResult.map(result =>
    ({url:result.url})
    )));

    res.write("\n</SOURCES>\n");

    // step 8: close the stream when done
    res.end();
});

  
app.post("/purplexity_ask/followup", middleware, async(req,res) =>{
    const query = req.body.query; 

    // step 1 get the existing chat from DB,
    // step 2 forward the full history to llm
    // step 2.5 - TODO do context eng here.
    // step 3 stream the respone to user  

    // gathher the sources
    const webSearchResponse = await client.search(query, {
        searchDepth: "advanced"
    });
    const webSearchResult = webSearchResponse.results;
});

app.listen(3001);