import multer from "multer";
import path from "path";


const storage = multer.diskStorage (
{
    destination : (_req, _res,cb) => {
        cb(null, 'uploads/'); //  Les images seront stockées dans le dossier 'uploads'
    },
    filename : (_req, file, cb) =>{
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
           cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

// Filtre pour n'accepter que les images (les type acceptes)
const fileFilter = (_req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => 
{
    if (file.mimetype.startsWith('image/')) 
    {
        cb(null, true);
    } else {
        cb(new Error('Le fichier doit être une image'));
    }
};

//le chargement des images 
export const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // Limite de 5MB
    }
});

   