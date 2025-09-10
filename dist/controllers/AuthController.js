import { UserService } from "../services/UserService.js";
import { generateAccessToken } from "../utils/jwt.js";
const service = new UserService();
export class AuthController {
    static async login(req, res) {
        const { login, password } = req.body;
        // Vérification des données d'entrée
        if (!login || !password) {
            return res.status(400).json({ error: "Login and password are required" });
        }
        try {
            const user = await service.getByLogin(login);
            const token = generateAccessToken(user.id); // veutdire que user n'est pas nul
            return res.json({
                success: true,
                token
            });
        }
        catch (error) {
            console.error("Error during login:", error);
            return res.status(500).json({ error: "Internal server error" });
        }
    }
}
//# sourceMappingURL=AuthController.js.map