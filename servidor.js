import express from 'express'
import dotenv from 'dotenv'
import registrosRoutes from './routes/registrosRoutes.js'
import instrutoresRoutes from './routes/instrutoresRoutes.js'
import equipamentosRoutes from './routes/equipamentosRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use('/registros', registrosRoutes)
app.use('/instrutores', instrutoresRoutes)
app.use('/equipamentos', equipamentosRoutes)


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})
