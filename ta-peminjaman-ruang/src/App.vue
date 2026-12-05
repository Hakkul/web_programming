<!-- menandakan bahwa ini menggunakan typescript -->
<script setup lang="ts">
// mengimport fitur dari vue
import { ref, onMounted } from 'vue'

// label pengenal ts tentang bentuk data json dari backend
interface Ruangan {
  id: number,
  nama: string,
  kapasitas: number,
  lokasi: string,
  fasilitas: string
}

// variable untuk frontend yang terhubung di backend
const statusAPI = ref<string>('mengecek koneksi....')
const daftarRuangan = ref<Ruangan[]>([])
const loading = ref<boolean>(false)

  // membuat fungsi yang terhubung ke backend
async function cekKoneksiDanAmbilData() {
  loading.value = true
  try {
  // Cek status backend
  const tes = await fetch('/api/testing')
  const dataTes = await tes.json()
  statusAPI.value = `${dataTes.message} (Status: ${dataTes.status})`
  

  // Ambil data dari backend
  const resRuangan = await fetch('/api/ruangan')
  daftarRuangan.value = await resRuangan.json()
   } catch (error) {
  statusAPI.value = 'gagal terhubung ke backend...'
  console.error(error)
   }finally {
  loading.value = false
}
}

// Menjalankan fungsi di atas otomatis saat halaman pertama kali halaman selesai dimuat
onMounted(() => {
  cekKoneksiDanAmbilData()
})
</script>

<template>
  <main class="container">
    <div class="card">
      <header class="card-header">
        <div>
          <h1 class="title">Sistem Peminjaman Ruang</h1>
          <p class="status">
            Status Backend: <span class="badge-ok">{{ statusAPI }}</span>
          </p>
        </div>
        <button @click="cekKoneksiDanAmbilData" :disabled="loading" class="btn">
          {{ loading ? 'Memuat...' : 'Muat Ulang Data' }}
        </button>
      </header>

      <section>
        <h2 class="section-title">Daftar Ruangan (Data dari Backend)</h2>
        <ul class="room-list">
          <li v-for="ruang in daftarRuangan" :key="ruang.id" class="room-item">
            <div>
              <strong class="room-name">{{ ruang.nama }}</strong>
              <p v-if="ruang.lokasi" class="room-location">{{ ruang.lokasi }}</p>
              <p v-if="ruang.fasilitas" class="fasilitas">fasilitas: {{ ruang.fasilitas}}</p>
            </div>
            <span class="capacity">Kapasitas: {{ ruang.kapasitas }} orang</span>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>

<style scoped>
.container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.card {
  width: 100%;
  max-width: 720px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding-bottom: 20px;
  margin-bottom: 24px;
  border-bottom: 1px solid #e2e8f0;
}

.title {
  font-size: 1.6rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.3;
}

.status {
  margin-top: 4px;
  font-size: 0.95rem;
  color: #64748b;
}

.badge-ok {
  color: #059669;
  font-weight: 600;
}

.btn {
  padding: 10px 18px;
  background-color: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

.btn:hover:not(:disabled) {
  background-color: #1d4ed8;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.section-title {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
  margin-bottom: 14px;
}

.room-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.room-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.room-name {
  display: block;
  font-size: 1.05rem;
  color: #0f172a;
}

.room-location {
  font-size: 0.85rem;
  color: #64748b;
  margin-top: 2px;
}

.fasilitas {
  font-size: 0.85rem;
  color: #64748b;
  margin-top: 2px;
}

.capacity {
  background-color: #dbeafe;
  color: #1d4ed8;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
}
</style>