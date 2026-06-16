const { initializeDatabase } = require("./db/db.connection");

initializeDatabase();

const Post = require("./models/post.model")

const User = require("./models/user.model")

const userData = {
    name:"Gourav sharma",
    email:"gourav@gmail.com"
}

const addUser = async (newData) =>{
    try {
        const user = new User(newData)
        const saveUser = await user.save()
        console.log("User saved successfully")
    } catch(err) {
        console.log("an error occured while adding user",err)
    }
}

const PostData = {
    title:"testing",
    content:"doing my test",
    author:"6a313e9e2419b2f8fd0b98be"
}

const addPost = async (data)=>{
    try{
        const newPost = new Post(data)
        const savedPost = await newPost.save()
        console.log("new post saved successfully")
    } catch(err) {
        console.log("Error",err)
    }
}

const getAllPost = async()=>{
    try {
        const allPost = await Post.find().populate("author")
        console.log("ALL POSTS : " , allPost)
    } catch(err){
        console.log("error " ,err)
    }

}
// addUser(userData)


// addPost(PostData)

getAllPost()



