import { Hono } from 'hono'

const ruangan = new Hono()

ruangan.get('/', (ruang) => {
    return ruang.json([
        {id: 1, nama: 'Lab komputer', kapasitas: 40, Lokasi: 'Gedung A lT. 2'},
        {id: 2, nama: 'Lab jaringan', kapasitas: 35, Lokasi: 'Gedung A lT. 3'},
    ])
})

export default ruangan