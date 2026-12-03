<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Ruangan {
  id: number,
  nama: string,
  kapasitas: number,
  lokasi: string
}

const statusAPI = ref<string>('mengecek koneksi....')
const daftarRuangan = ref<Ruangan[]>([])
const loading = ref<boolean>(false)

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

onMounted(() => {
  cekKoneksiDanAmbilData()
})
</script>

<template>
  <main style="max-width: 600px; margin: 40px auto; font-family: sans-serif; padding: 0 16px">
  <h1>Sistem peminjaman Ruang</h1> 
  <p><strong>Status Backend</strong> {{ statusAPI }}</p>

  <button @click="cekKoneksiDanAmbilData" :disabled="loading" style="padding: 8px 14px; cursor:pointer"> 
    {{ loading ? 'Memuat...' : 'Muat ulang data dari backend' }}
  </button>

  <hr style="margin: 20px 0;" />

  <ul>
    <li v-for="ruang in daftarRuangan" :key="ruang.id" style="margin-bottom: 8p;">
      <strong>{{ ruang.nama }}</strong> -- {{ ruang.lokasi }} (kapasitas: {{ ruang.kapasitas }} orang)
    </li>
  </ul>

 </main>
</template>
