// sert à protéger tes routes en vérifiant la présence et la validité 
// d’un token JWT dans le header HTTP Authorization.

import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt.js";


export const authMiddleware = (req: Request, res: Response, next: NextFunction) => 
{
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "token manquant" });

  const token = authHeader.split(" ")[1]; // Il extrait le token JWT du header (apres le mot "Bearer").

  try 
  {
    const decoded = verifyAccessToken(token); // pour décoder et verifier le token.
    (req as any).user = decoded; // Si le token est valide il ajoute les infos de l’utilisateur décodées dans req.user
    return next();
  } 
  catch (error) 
  {
    return res.status(403).json({ message: "Token invalide ou expiré" });
  }
};


// La méthode .split(" ") en JavaScript permet de découper une chaîne de caractères
//  en un tableau, en utilisant l’espace (" ") comme séparateur.

// [1] récupère le token JWT (la partie après "Bearer").