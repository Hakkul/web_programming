import { Hono } from 'hono'
import ruangApp from './routes/ruang.ts'

const server = new Hono()

server.get('/api/testing', (c) => {
    return c.json({
        status: 'ok',
        message: 'Backend hono aktiv'
    })
})

server.route('/api/ruangan', ruangApp)

export default server