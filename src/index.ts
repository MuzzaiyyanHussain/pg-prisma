import { PrismaClient } from '@prisma/client';
import express from "express";
const app = express();
const PORT = 3000;


const prisma = new PrismaClient();



async function addUser() {
    await prisma.user.create({
        data:{
            username:"muzzaiyyan",
            password:"mz@123",
            age:21,
            city:"khandwa"
        }
    })
}

addUser()



app.get("/users", async (req, res) => {
    const response = await prisma.user.findMany();
    res.json({response})
})

app.get("/todos/:id", async (req, res) => {
    const id = req.params.id as unknown as number;
    const response = await prisma.user.findFirst({
        where:{
            id:Number(id)
        },
        select:{
            todos:true
        }
    })
    res.json({response})
})

app.listen(PORT, () => {
   console.log("Server is listening on port", PORT)
})