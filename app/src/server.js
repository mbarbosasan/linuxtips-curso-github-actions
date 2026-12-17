import express from 'express'

const app = express()
const port = process.env.PORT || 3000
const primeiroValor = 10
const segundoValor = 20

app.get('/soma', (req, res) => {
  res.json({ soma: primeiroValor + segundoValor })
})

app.listen(port, () => {
  console.log(`Servidor disponível na porta ${port}`)
})
