import process from 'node:process'
import { Readable } from 'node:stream'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { POST } from './api/contact.js'

function mountContactApi(server) {
  server.middlewares.use(async (req, res, next) => {
    const url = new URL(req.url, 'http://localhost')
    if (url.pathname !== '/api/contact') {
      return next()
    }

    if (req.method !== 'POST') {
      res.writeHead(405, { Allow: 'POST' }).end()
      return
    }

    const request = new Request(url, {
      method: 'POST',
      headers: req.headers,
      body: Readable.toWeb(req),
      duplex: 'half',
    })
    const response = await POST(request)
    res.writeHead(response.status, Object.fromEntries(response.headers))
    res.end(await response.text())
  })
}

export default defineConfig(({ mode }) => {
  const keys = ['RESEND_API_KEY', 'CONTACT_FROM_EMAIL', 'CONTACT_TO_EMAIL']
  const env = loadEnv(mode, process.cwd(), keys)
  for (const key of keys) {
    if (env[key] !== undefined) process.env[key] ??= env[key]
  }

  return {
    plugins: [
      react(),
      {
        name: 'contact-api',
        configureServer: mountContactApi,
        configurePreviewServer: mountContactApi,
      },
    ],
  }
})
