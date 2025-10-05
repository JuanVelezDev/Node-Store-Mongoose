import { Request, Response, NextFunction } from "express";


export const validateProducts = (req: Request, res: Response, next: NextFunction) =>{
    const { price } = req.body
    if (price < 0) {
        return res.status(400).json({error: "The Price must be positive"});
    }
    next();
};