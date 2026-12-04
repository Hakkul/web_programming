import { Hono } from 'hono'

const ruangan = new Hono()

ruangan.get('/', (ruang) => {
    return ruang.json([
        {id: 1, nama: 'Lab komputer', kapasitas: 40, fasilitas: "komputer 43", lokasi: 'Gedung A lT. 2'},
        {id: 2, nama: 'Lab jaringan', kapasitas: 35, fasilitas: "komputer 37",lokasi: 'Gedung A lT. 3'},
        {id: 2, nama: 'Aula', kapasitas: 40, fasilitas: "proyektor",lokasi: 'Gedung A lT. 3'},
    ])
})

export default ruangan