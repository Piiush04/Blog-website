import express from 'express';
import bodyParser from 'body-parser';

const port = 3000;
const app = express();

app.set('view engine','ejs');
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.listen(port,()=>{
    console.log(`Server is runnig at ${port}`);
});


let posts=[];

app.get("/",(req,res)=>{
    res.render("index",{posts:posts});
});

app.get("/create",(req,res)=>{
    res.render("create");
})

app.post("/submit", (req,res)=>{
    const blogTitle = req.body.title;
    const blogContent = req.body.content;

    posts.push({
        id: Date.now().toString(),
        title: blogTitle,
        content: blogContent,
        date : new Date().toLocaleDateString('en-GB',{
            day : 'numeric',
            month : 'long',
            year : 'numeric'
        })

    })
    res.redirect("/")
})

app.get("/edit/:id",(req,res)=>{
    const id = req.params.id;
    const postToEdit = posts.find(p => p.id === id);
    res.render("edit.ejs", {post:postToEdit});
});

app.post("/update/:id",(req,res)=>{
    const id = req.params.id;
    const updatedTitle = req.body.title;
    const updatedContent = req.body.content;

    const index = posts.findIndex(p=>p.id===id);
    
    posts[index].title = updatedTitle;
    posts[index].content = updatedContent;

    res.redirect("/");
});

app.post("/delete",(req,res)=>{
    const id = req.body.postId;

    posts = posts.filter(p=> p.id!==id);
    res.redirect("/");
})