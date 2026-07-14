# 🇧🇷 SolidSign API - Exemplo de Validação de Assinatura PDF (PAdES)

Este projeto demonstra a integração com a **SolidSign API** para validar assinaturas digitais PAdES em documentos PDF, retornando um relatório de validação detalhado. Suporta dois modos: **batch** (lê arquivos de uma pasta local) e **form** (recebe arquivos via upload HTTP). Usa `fetch` + `FormData` nativos (Node.js 18+).

## Estrutura do Projeto

* **src/index.js:** Servidor Fastify que expõe os endpoints `/batch` e `/form` (uploads via `@fastify/multipart`).
* **src/service.js:** Funções `validateBatch` / `validateForm` que orquestram `POST /solidsign/dsig/validation/verify-pdf` com `fetch` + `FormData` nativos.

## Configuração (.env)

| Atributo | Descrição | Exemplo / Valor |
| :--- | :--- | :--- |
| `SOLIDSIGN_BASE_URL` | URL base da SolidSign API (sem o caminho). | `https://solidsign.com.br` |
| `SOLIDSIGN_AUTHORIZATION` | Token JWT de autorização (Bearer). | `Bearer eyJhbGciOiJIUzI1...` |
| `SOLIDSIGN_BATCH_INPUT_PATH` | Pasta local com os PDFs assinados a validar (modo batch). | `C:/signed_pdfs` |
| `SOLIDSIGN_BATCH_OUTPUT_PATH` | Pasta onde o relatório JSON de validação será salvo. | `C:/validation_results` |

## Endpoints

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/api/pdf/validate/batch` | Valida todos os `.pdf` da pasta de entrada e salva o relatório JSON na saída. |
| `POST` | `/api/pdf/validate/form` | Valida `.pdf` enviados como `multipart/form-data` (campos `document`, `authorization`, `baseUrl`). |

## Stack
1. Node.js 18+
2. Fastify + @fastify/multipart
3. fetch + FormData + Blob (nativos, sem axios)
4. dotenv

## Como Executar

1. **Configurar:** `cp .env.example .env` e ajuste as variáveis.
2. **Instalar:** `npm install`
3. **Iniciar:** `npm start`
4. **Testar (batch):** `curl -X POST http://localhost:3194/api/pdf/validate/batch`
5. **Testar (form):** `curl -X POST http://localhost:3194/api/pdf/validate/form -F "document=@/caminho/assinado.pdf" -F "authorization=Bearer eyJ..." -F "baseUrl=https://solidsign.com.br"`

## Resposta

O relatório contém `documentCount` e a lista `documentValidations[]`. Cada documento traz `globalIndication` (`TOTAL_PASSED`, `PASSED`, `INDETERMINATE`, `FAILED`), a quantidade de assinaturas e os detalhes de cada uma (tipo, padrão, perfil ICP-Brasil, integridade, validade do certificado, carimbos de tempo).

## Tratamento de Erros
O serviço verifica `resp.ok` e registra o status e o corpo detalhado da SolidSign no console, facilitando o debug de tokens inválidos ou arquivos malformados.

---

# 🇬🇧 SolidSign API - PDF Signature Validation Example (PAdES)

This project demonstrates the integration with the **SolidSign API** to validate PAdES digital signatures on PDF documents, returning a detailed validation report. It supports two modes: **batch** (reads files from a local folder) and **form** (receives files via HTTP upload). Uses native `fetch` + `FormData` (Node.js 18+).

## Project Structure

* **src/index.js:** Fastify server exposing the `/batch` and `/form` endpoints (uploads via `@fastify/multipart`).
* **src/service.js:** `validateBatch` / `validateForm` functions orchestrating `POST /solidsign/dsig/validation/verify-pdf` with native `fetch` + `FormData`.

## Configuration (.env)

| Attribute | Description | Example / Value |
| :--- | :--- | :--- |
| `SOLIDSIGN_BASE_URL` | Base URL of the SolidSign API (without path). | `https://solidsign.com.br` |
| `SOLIDSIGN_AUTHORIZATION` | Authorization JWT Token (Bearer). | `Bearer eyJhbGciOiJIUzI1...` |
| `SOLIDSIGN_BATCH_INPUT_PATH` | Local folder with signed PDFs to validate (batch mode). | `C:/signed_pdfs` |
| `SOLIDSIGN_BATCH_OUTPUT_PATH` | Local folder where the JSON validation report will be saved. | `C:/validation_results` |

## Endpoints

| Method | Route | Description |
| :--- | :--- | :--- |
| `POST` | `/api/pdf/validate/batch` | Validates all `.pdf` files in the input folder and saves the JSON report to the output folder. |
| `POST` | `/api/pdf/validate/form` | Validates `.pdf` files sent as `multipart/form-data` (fields `document`, `authorization`, `baseUrl`). |

## Stack
1. Node.js 18+
2. Fastify + @fastify/multipart
3. fetch + FormData + Blob (native, no axios)
4. dotenv

## How to Run

1. **Configure:** `cp .env.example .env` and set the variables.
2. **Install:** `npm install`
3. **Start:** `npm start`
4. **Test (batch):** `curl -X POST http://localhost:3194/api/pdf/validate/batch`
5. **Test (form):** `curl -X POST http://localhost:3194/api/pdf/validate/form -F "document=@/path/signed.pdf" -F "authorization=Bearer eyJ..." -F "baseUrl=https://solidsign.com.br"`

## Response

The report contains `documentCount` and the `documentValidations[]` list. Each document carries `globalIndication` (`TOTAL_PASSED`, `PASSED`, `INDETERMINATE`, `FAILED`), the signature count, and the details of each one (type, standard, ICP-Brasil profile, integrity, certificate validity, timestamps).

## Error Handling
The service checks `resp.ok` and logs the SolidSign status and detailed body to the console, easing the debugging of invalid tokens or malformed files.

---

# 🇪🇸 SolidSign API - Ejemplo de Validación de Firma PDF (PAdES)

Este proyecto demuestra la integración con la **SolidSign API** para validar firmas digitales PAdES en documentos PDF, devolviendo un informe de validación detallado. Admite dos modos: **batch** (lee archivos de una carpeta local) y **form** (recibe archivos vía carga HTTP). Usa `fetch` + `FormData` nativos (Node.js 18+).

## Estructura del Proyecto

* **src/index.js:** Servidor Fastify que expone los endpoints `/batch` y `/form` (cargas vía `@fastify/multipart`).
* **src/service.js:** Funciones `validateBatch` / `validateForm` que orquestan `POST /solidsign/dsig/validation/verify-pdf` con `fetch` + `FormData` nativos.

## Configuración (.env)

| Atributo | Descripción | Ejemplo / Valor |
| :--- | :--- | :--- |
| `SOLIDSIGN_BASE_URL` | URL base de la SolidSign API (sin la ruta). | `https://solidsign.com.br` |
| `SOLIDSIGN_AUTHORIZATION` | Token JWT de autorización (Bearer). | `Bearer eyJhbGciOiJIUzI1...` |
| `SOLIDSIGN_BATCH_INPUT_PATH` | Carpeta local con los PDF firmados a validar (modo batch). | `C:/signed_pdfs` |
| `SOLIDSIGN_BATCH_OUTPUT_PATH` | Carpeta donde se guardará el informe JSON de validación. | `C:/validation_results` |

## Endpoints

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `POST` | `/api/pdf/validate/batch` | Valida todos los `.pdf` de la carpeta de entrada y guarda el informe JSON en la salida. |
| `POST` | `/api/pdf/validate/form` | Valida `.pdf` enviados como `multipart/form-data` (campos `document`, `authorization`, `baseUrl`). |

## Stack
1. Node.js 18+
2. Fastify + @fastify/multipart
3. fetch + FormData + Blob (nativos, sin axios)
4. dotenv

## Cómo Ejecutar

1. **Configurar:** `cp .env.example .env` y ajuste las variables.
2. **Instalar:** `npm install`
3. **Iniciar:** `npm start`
4. **Probar (batch):** `curl -X POST http://localhost:3194/api/pdf/validate/batch`
5. **Probar (form):** `curl -X POST http://localhost:3194/api/pdf/validate/form -F "document=@/ruta/firmado.pdf" -F "authorization=Bearer eyJ..." -F "baseUrl=https://solidsign.com.br"`

## Respuesta

El informe contiene `documentCount` y la lista `documentValidations[]`. Cada documento trae `globalIndication` (`TOTAL_PASSED`, `PASSED`, `INDETERMINATE`, `FAILED`), la cantidad de firmas y los detalles de cada una (tipo, estándar, perfil ICP-Brasil, integridad, validez del certificado, sellos de tiempo).

## Gestión de Errores
El servicio verifica `resp.ok` y registra el estado y el cuerpo detallado de SolidSign en la consola, facilitando la depuración de tokens inválidos o archivos malformados.
