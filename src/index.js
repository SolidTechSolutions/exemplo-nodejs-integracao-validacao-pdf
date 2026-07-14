'use strict'
/**
 * [EN]    PDF signature validation example — SolidSign API (Fastify / Node.js 18+).
 *         Setup: npm install && cp .env.example .env  (edit .env)
 *         Run  : npm start
 *         Batch: POST http://localhost:3194/api/pdf/validate/batch
 *         Form : POST http://localhost:3194/api/pdf/validate/form
 *
 * [PT-BR] Exemplo de validação de assinatura PDF — API SolidSign (Fastify / Node.js 18+).
 *         Configurar: npm install && cp .env.example .env  (editar .env)
 *         Executar:   npm start
 */
require('dotenv').config()
const fs      = require('fs')
const Fastify = require('fastify')
const { validateBatch, validateForm } = require('./service')

const fastify = Fastify({ logger: true })
fastify.register(require('@fastify/multipart'))

fastify.post('/api/pdf/validate/batch', async (_req, reply) => {
  const inputPath = process.env.SOLIDSIGN_BATCH_INPUT_PATH ?? ''
  if (!fs.existsSync(inputPath) || !fs.statSync(inputPath).isDirectory())
    return reply.status(400).send({ error: `Invalid input path: ${inputPath}` })
  const outPath = await validateBatch()
  if (!outPath) return reply.status(500).send({ error: 'Validation failed. Check logs.' })
  return { message: `Validation complete! Report saved to: ${outPath}` }
})

fastify.post('/api/pdf/validate/form', async (request, reply) => {
  const parts   = request.parts()
  const docFiles = []
  const fields   = {}

  for await (const part of parts) {
    if (part.file) {
      docFiles.push({ buffer: await part.toBuffer(), filename: part.filename })
    } else {
      fields[part.fieldname] = part.value
    }
  }

  const report = await validateForm(docFiles, fields.authorization, fields.baseUrl)
  if (!report) return reply.status(500).send({ error: 'Validation failed. Check logs.' })
  return report
})

fastify.listen({ port: Number(process.env.PORT ?? 3194), host: '0.0.0.0' }, err => {
  if (err) { fastify.log.error(err); process.exit(1) }
})
