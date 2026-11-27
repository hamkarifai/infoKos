import mongoose from 'mongoose';
import Kos from '../models/Kos.js';

// @desc    Ambil semua data kos (mendukung ?search=..., ?type=..., ?isAvailable=...)
// @route   GET /api/kos
export const getAllKos = async (req, res) => {
  try {
    const { search, type, isAvailable } = req.query;
    const filter = {};

    if (search) {
      filter.kosName = { $regex: search, $options: 'i' };
    }

    if (type) {
      filter.type = { $regex: `^${type}$`, $options: 'i' };
    }

    if (isAvailable !== undefined) {
      if (isAvailable === 'true' || isAvailable === 'false') {
        filter.isAvailable = isAvailable === 'true';
      } else {
        return res.status(400).json({
          success: false,
          message: 'Parameter isAvailable harus bernilai true atau false',
        });
      }
    }

    const kosList = await Kos.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: 'Berhasil mengambil daftar kos & kontrakan',
      total: kosList.length,
      data: kosList,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server saat mengambil data',
      error: error.message,
    });
  }
};

// @desc    Ambil detail satu kos berdasarkan ID
// @route   GET /api/kos/:id
export const getKosById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Format ID kos tidak valid',
      });
    }

    const kos = await Kos.findById(id);

    if (!kos) {
      return res.status(404).json({
        success: false,
        message: 'Data kos tidak ditemukan',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Detail kos berhasil ditemukan',
      data: kos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server',
      error: error.message,
    });
  }
};

// @desc    Tambah data kos baru
// @route   POST /api/kos
export const createKos = async (req, res) => {
  try {
    const { kosName, type, monthlyPrice, distanceMeters, isAvailable } = req.body;

    const newKos = await Kos.create({
      kosName,
      type,
      monthlyPrice,
      distanceMeters,
      isAvailable,
    });

    res.status(201).json({
      success: true,
      message: 'Data kos baru berhasil ditambahkan',
      data: newKos,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: 'Data input tidak valid',
        errors: messages,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Gagal menambahkan data kos',
      error: error.message,
    });
  }
};

// @desc    Ubah data kos berdasarkan ID
// @route   PUT /api/kos/:id
export const updateKos = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Format ID kos tidak valid',
      });
    }

    const updatedKos = await Kos.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedKos) {
      return res.status(404).json({
        success: false,
        message: 'Data kos tidak ditemukan, gagal memperbarui data',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Data kos berhasil diperbarui',
      data: updatedKos,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({
        success: false,
        message: 'Data pembaruan tidak valid',
        errors: messages,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Gagal memperbarui data kos',
      error: error.message,
    });
  }
};

// @desc    Hapus data kos berdasarkan ID
// @route   DELETE /api/kos/:id
export const deleteKos = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Format ID kos tidak valid',
      });
    }

    const deletedKos = await Kos.findByIdAndDelete(id);

    if (!deletedKos) {
      return res.status(404).json({
        success: false,
        message: 'Data kos tidak ditemukan, gagal menghapus data',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Data kos berhasil dihapus',
      data: deletedKos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal menghapus data kos',
      error: error.message,
    });
  }
};