'use strict'
/**
 * [EN]    PDF signature validation service — POST /solidsign/dsig/validation/verify-pdf.
 *         Uses native fetch + FormData (Node.js 18+).
 * [PT-BR] Serviço de validação de assinatura PDF — POST /solidsign/dsig/validation/verify-pdf.
 *         Usa fetch + FormData nativos (Node.js 18+).
 */
const fs   = require('fs')
const path = require('path')

async function validateBatch() {
  const inputPath  = process.env.SOLIDSIGN_BATCH_INPUT_PATH ?? ''
  const outputPath = process.env.SOLIDSIGN_BATCH_OUTPUT_PATH ?? ''

  const pdfFiles = fs.readdirSync(inputPath).filter(f => f.toLowerCase().endsWith('.pdf'))
  if (!pdfFiles.length) { console.log(`No PDF files found in ${inputPath}`); return null }

  const form = new FormData()
  pdfFiles.forEach((f, i) => {
    const buf = fs.readFileSync(path.join(inputPath, f))
    form.append(`document[${i}]`, new Blob([buf]), f)
  })

  const resp = await fetch(
    `${(process.env.SOLIDSIGN_BASE_URL ?? '').replace(/\/$/, '')}/solidsign/dsig/validation/verify-pdf`,
    { method: 'POST', headers: { Authorization: process.env.SOLIDSIGN_AUTHORIZATION ?? '' }, body: form }
  )
  if (!resp.ok) { console.error(`SolidSign error ${resp.status}: ${await resp.text()}`); return null }

  const report = await resp.json()
  if (!fs.existsSync(outputPath)) fs.mkdirSync(outputPath, { recursive: true })
  const outPath = path.join(outputPath, `validation_report_${Date.now()}.json`)
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8')
  console.log(`Validation complete. Report saved to: ${outPath}`)
  return outPath
}

async function validateForm(files, authorization, baseUrl) {
  const form = new FormData()
  files.forEach(({ buffer, filename }, i) => form.append(`document[${i}]`, new Blob([buffer]), filename))

  const resp = await fetch(
    `${baseUrl.replace(/\/$/, '')}/solidsign/dsig/validation/verify-pdf`,
    { method: 'POST', headers: { Authorization: authorization }, body: form }
  )
  if (!resp.ok) { console.error(`SolidSign error ${resp.status}: ${await resp.text()}`); return null }
  return resp.json()
}

module.exports = { validateBatch, validateForm }
