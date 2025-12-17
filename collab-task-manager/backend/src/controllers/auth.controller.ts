import { Request, Response } from "express";
import { loginUser, registerUser } from "../services/auth.service";

export const register = async (req: Request, res: Response) => {
    try {
      const { email, password, name } = req.body;
      const user = await registerUser(email, password, name);
  
      const { password: _, ...safeUser } = user;
  
      res.status(201).json(safeUser);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  };
  

  export const login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const { user, token } = await loginUser(email, password);
  
      const { password: _, ...safeUser } = user;
  
      res.json({ user: safeUser, token });
    } catch (err: any) {
      res.status(401).json({ message: err.message });
    }
  };
  