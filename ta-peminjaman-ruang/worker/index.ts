import { Hono } from 'hono'

const server = new Hono()

server.get('/api/testing', (c) => {
    return c.json({
        status: 'ok',
        message: 'Backend hono aktiv'
    })
})

export default server