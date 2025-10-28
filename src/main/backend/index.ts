import express from 'express'
import expressProxy from 'express-http-proxy'
import { join } from 'path'
const MAIN_VITE_BACKEND_ADDRESS = import.meta.env.MAIN_VITE_BACKEND_ADDRESS

const localServer = express()
localServer.use('/', express.static(join(__dirname, '../renderer')))
localServer.use('/api', expressProxy(MAIN_VITE_BACKEND_ADDRESS))
export { localServer }
