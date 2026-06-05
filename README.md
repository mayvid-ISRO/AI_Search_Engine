# AI Search Engine

A powerful search engine powered by artificial intelligence to provide intelligent and relevant search results.

## Features

- AI-powered search capabilities
- Fast and efficient query processing
- Intelligent result ranking
- User-friendly interface

## Installation

To get started with this project, clone the repository and follow the setup instructions.

```bash
git clone https://github.com/mayvid-ISRO/AI_Search_Engine.git
cd AI_Search_Engine
```

## Usage

[Add usage instructions here]

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any bugs or feature requests.

## License

[Add license information here]

## Contact

For more information, visit [your repository](https://github.com/mayvid-ISRO/AI_Search_Engine).

## BUILDING

## <!-- BACKEND -->

    go to backend forlder
    bun init // select blank template
    bun add express
    bun add @types/express
    bun add cors
    bun add @types/cors


    index.ts start the endpoints
<!-- way to run Backend -->
    <!-- ++ to run use command in backend folder -->

    bun index.ts

    POST at https://effective-orbit-qvqrrpp7v5p5344x4-3000.app.github.dev/purplexity_ask
    {
        "query": "what are the best resources to learn rust?"
    }

    <!-- OUTPUT -->
            <ANSWER>
            If you want a solid, well‑rounded path to learning Rust, combine the following free and paid resources that consistently show up as top recommendations in 2024‑2026:

            | Category | Resource | Why it’s useful |
            |----------|----------|-----------------|
            | **Official introductory book** | **The Rust Programming Language ( “The Book” )** | Comprehensive, free, and the canonical reference. Covers basics to advanced topics with examples. |
            | **Hands‑on exercises** | **Rustlings** | Small, bite‑size exercises that you run locally. Perfect for beginners and quick refreshers. |
            | **Interactive, project‑based learning** | **CodeCrafters** (intermediate‑to‑advanced) | Real‑world systems‑programming projects with automated feedback. Great for moving beyond the basics. |
            | **Free video course** | **freeCodeCamp Rust YouTube course (14‑hour beginner track by Arfan Zubi)** | Walk‑throughs of the language, toolchain, and common patterns; includes exercises and downloadable code. |
            | **Practical examples** | **Rust by Example** | Browser‑based, runnable snippets that illustrate language features without a lot of prose. |
            | **Structured online courses** | **Class Central’s “Best Rust Courses”** (e.g., JetBrains’ Rust course, Rust in Motion) | Curated lists of free & paid courses with video lectures, quizzes, and project work. |
            | **Deep‑dive books (paid)** | *Rust in Motion* (Manning) – video‑first tutorial<br>*Rust for Rustaceans* (No Starch) – advanced concepts<br>*Zero To Production in Rust* (Luca Palmieri) – building a web service | Excellent for developers who already know the basics and want to specialize. |
            | **Community‑driven learning** | **Rust‑Rover Blog, Rust forums, Discord, and YouTube channels** (Jon Gjengset, No Boilerplate, Jeremy Chone, etc.) | Stay up‑to‑date, ask questions, see live coding, and get mentorship. |
            | **Cheat sheets & quick references** | **Rust Language Cheat Sheet / SpeedSheet** | One‑page summaries for syntax, ownership, lifetimes, and common patterns. |
            | **Special topics** | **The Rustonomicon** (unsafe Rust) | For when you need to write low‑level or unsafe code safely. |

            **Suggested learning flow**

            1. **Read The Book** (chapters 1‑10) while doing the matching **Rustlings** exercises.  
            2. **Watch the freeCodeCamp video series** to reinforce concepts with live coding.  
            3. Move to **Rust by Example** for more practical snippets.  
            4. Pick a **CodeCrafters** project or a small personal project (CLI tool, web API) and apply what you’ve learned.  
            5. When you’re comfortable, explore deeper material like *Rust for Rustaceans* or *Zero To Production* depending on your interest (systems programming vs. web backend).  
            6. Join the **Rust Discord** or **Rust forums** for feedback, and keep a cheat sheet handy for quick look‑ups.

            By mixing reading, hands‑on coding, video walkthroughs, and community interaction, you’ll build both theoretical understanding and practical fluency in Rust.
            </ANSWER>

            <FOLLOW_UPS>
                <question>Which Rust resources are best for learning unsafe code and low‑level programming?</question>
                <question>How can I transition from learning Rust to building a production‑grade web service?</question>
                <question>What are the most active Rust community channels for getting help with beginner questions?</question>
            </FOLLOW_UPS>
            <SOURCES>
            [{"url":"https://corrode.dev/blog/rust-learning-resources-2026"},{"url":"https://users.rust-lang.org/t/what-is-the-best-way-to-learn-rust-language/123268"},{"url":"https://www.classcentral.com/report/best-rust-courses"},{"url":"https://blog.jetbrains.com/rust/2024/09/20/how-to-learn-rust"},{"url":"https://github.com/ImplFerris/LearnRust"}]
            </SOURCES>
    <!-- /OUTPUT -->


    <!-- WORKING ON DATABASE AND AUTH -->
        1 Add auth
        2 add a data base layer using supabase
        3 Add credit system
        4 TODO - add stripe payments
    
    <!-- DATABASE    -->
    for prisma Setup as ORM -->

    go to backend
    bun add -d prisma
    bun add @prisma/client @prisma/extension-accelerate
    bunx --bun prisma init 

    <!-- define the schema for database-->

    to run and migrate -->below command in terminal

    export DATABASE_URL=postgresql://postgres.fnjlcbtyvuiqdntitkat:ZN2$,FUNHszJ,M7@aws-1-ap-northeast-1.pooler.supabase.com:5432/postgres

    <!-- to update changes in database -->
    bunx prisma migrate dev
    <!-- it will as a commit name just say --> init -->

    to generate prisma client ->

    email: data.data.user?.email! // generates the prima/generated folder

    create a db.ts file in backend for prisma client exporting


    <!--  -->


## <!-- FRONTENT -->
    1 initializing a react/next
    2 add a login/singup popup usingh supabase auth
    3 create a a landing and conversation page

    go to frontend folder and run

    bun init // select react than Shadcn + TailwindCSS
    
    do changes in in src/App.tsx

    bun add react-router
    bun add @supabase/supabase-js
    bunx shadcn@latest add @supabase/supabase-client-react-router

    bun add axios

    <!-- to run front-end -->
    bun dev