import { Router } from 'express';
import { TacheController } from '../controllers/TacheController.js';
import { authorizationMiddleware } from '../middleware/AutorisationMiddleware.js';
import { canModifyOrDeleteTache } from "../middleware/TachesAuth.js";
const router = Router();
// Routes principales pour les tâches
router.get('/', TacheController.getAll);
router.get('/:id', TacheController.findById);
router.post('/', TacheController.create);
router.put('/:id', canModifyOrDeleteTache, authorizationMiddleware, TacheController.update);
router.delete('/:id', authorizationMiddleware, TacheController.delete);
// Route pour mettre à jour le statut
router.patch('/:id/status', canModifyOrDeleteTache, authorizationMiddleware, TacheController.updateStatus);
export default router;
//# sourceMappingURL=TacheRouter.js.map