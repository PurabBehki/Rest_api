const express=require('express');
const users=require('./MOCK_DATA.json');

const app=express();
const PORT=8000;
app.get('/users',(req,res)=>{
    const html=`
    <ul>
        ${users.map((user)=> `<li>${user.first_name}</li>`).join("")}
    </ul> 
    `;
    res.send(html);
});

//rest api
app.get('/api/users',(req, res)=>{
    return res.json(users);
})
app.get("/api/users/:userid",(req,res)=>{
    const userid=Number(req.params.userid);
    const user=users.find((user)=>user.id===userid);
    return res.json(user);
});
app.post("/api/users",(req,res)=>{
    //create new user
    return res.json({status: "pending"});
});

app.patch("/api/users/:id",(req,res)=>{
    //Edit the user with id
    return res.json({status: "pending"});
});

app.delete("/api/users/:id",(req,res)=>{
    //delete the user with id
    return res.json({status: "pending"});
});

app.listen(PORT,()=>console.log('server started'));