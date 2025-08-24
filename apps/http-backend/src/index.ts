import express from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";
import  { CreateRoomSchema, CreateUserSchema, SigninSchema} from "@repo/common/types"
import { prismaClient } from "@repo/db/client";
const app = express();
app.use(express.json());

app.post('/signup',async (req,res)=>{
 
    const parsedData = CreateUserSchema.safeParse(req.body);
    if(!parsedData.success){
        return res.json({
            message: "Invalid input"
        })

        return;
    }

    try{
        await prismaClient.user.create({
            data:{
                email: parsedData.data?.username,
                password: parsedData.data.password,
                name: parsedData.data.name,
                
            }
        })
        res.json({
            userId: "123"
        })
    }catch (error) {
        console.error(error);
        res.status(411).json({
            message: "User already exists with this username"
        })
    }

})

app.post('/signin',function(req,res){

    const data = SigninSchema.parse(req.body);
    if(!data){
        return res.json({
            message: "Invalid input"
        })

        return;
    }

    const userId = 1;
    const token = jwt.sign({
        userId
    }, JWT_SECRET);

    res.json({
        token
    })

})

app.post('/room',function(req,res){

    const data = CreateRoomSchema.parse(req.body);
    if(!data){
        return res.json({
            message: "Invalid input"
        })

        return;
    }

    res.json({
        roomId: 123
    })

})
app.listen(4000);