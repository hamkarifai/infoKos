import mongoose from 'mongoose';

const kosSchema = new mongoose.Schema(
  {
    kosName: {
      type: String,
      required: [true, 'Nama kos atau kontrakan wajib diisi'],
      trim: true,
    },
    type: {
      type: String,
      required: [true, 'Tipe kos wajib diisi'],
      enum: {
        values: ['Putra', 'Putri', 'Campur'],
        message: 'Tipe kos harus salah satu dari: Putra, Putri, atau Campur',
      },
    },
    monthlyPrice: {
      type: Number,
      required: [true, 'Harga sewa per bulan wajib diisi'],
      min: [0, 'Harga sewa tidak boleh negatif'],
    },
    distanceMeters: {
      type: Number,
      required: [true, 'Jarak ke kampus (dalam meter) wajib diisi'],
      min: [0, 'Jarak tidak boleh negatif'],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Kos = mongoose.model('Kos', kosSchema);
export default Kos;