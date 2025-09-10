import { UserService } from "../services/UserService.js";
import { Request, Response } from "express";
import type { BovUser } from "@prisma/client";
const service = new UserService();

export class UserController{
   
    static async getAll(_req:Request, res:Response){
        try {
            const users = await service.getAllUsers();
            res.json(users);
        } 
        catch (error) {
            console.error("Error fetching users:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    }

    static async findById(req:Request, res:Response){   
        try{
            const id: number = Number(req.params.id);
            const user = await service.findUserById(id);
            if(!user){
                return res.status(404).json({error: "User not found"});
            }
            return res.json(user);
        } catch (error) {
            console.error("Error fetching user:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }
    

    static async create(req:Request, res: Response){
        try{
            const userData = req.body as Omit<BovUser, "id">;
            const newUser = await service.createUser(userData);
            res.status(201).json(newUser);
        } catch (error) {
            console.error("Error creating user:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    }

    static async update(req:Request, res:Response){
        try{
            const id: number = Number(req.params.id);
            const userData = req.body as Partial<Omit<BovUser, "id">>;
            const updatedUser = await service.updateUser(id, userData);
            res.json(updatedUser);
        } catch (error) {
            console.error("Error updating user:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    }

    static async delete(req:Request, res:Response){
        try{
            const id: number = Number(req.params.id);
            await service.deleteUser(id);
            res.status(204).send();
        } catch (error) {
            console.error("Error deleting user:", error);
            res.status(500).json({ error: "Internal Server Error" });
        }
    }

   

}
