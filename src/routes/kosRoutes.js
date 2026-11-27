import express from 'express';
import {
  getAllKos,
  getKosById,
  createKos,
  updateKos,
  deleteKos,
} from '../controllers/kosController.js';

const router = express.Router();

router.get('/', getAllKos);
router.get('/:id', getKosById);
router.post('/', createKos);
router.put('/:id', updateKos);
router.delete('/:id', deleteKos);

export default router;