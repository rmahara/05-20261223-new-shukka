import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

const HOST = '127.0.0.1'
const PORT = Number(process.env.PORT ?? 3000)

// URL と、表示するファイルの対応。画面を増やすときは、ここに足す
const PAGES = {
  '/': { file: 'index.html', type: 'text/html; charset=utf-8' },
  '/report': { file: 'report.html', type: 'text/html; charset=utf-8' },
  '/style.css': { file: 'style.css', type: 'text/css; charset=utf-8' },
}

const sendText = (res, status, message) => {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' })
  res.end(message)
}

const server = createServer(async (req, res) => {
  const path = req.url.split('?')[0]
  if (!Object.hasOwn(PAGES, path)) return sendText(res, 404, 'ページが見つかりません')

  const page = PAGES[path]
  try {
    const body = await readFile(new URL(`./public/${page.file}`, import.meta.url))
    res.writeHead(200, { 'Content-Type': page.type })
    res.end(body)
  } catch (error) {
    console.error(error)
    sendText(res, 500, '画面を表示できませんでした')
  }
})

server.on('error', (error) => {
  const message = error.code === 'EADDRINUSE'
    ? `ポート ${PORT} は使用中です。起動済みの画面があれば、閉じてからやり直してください`
    : error.message
  console.error(message)
  process.exitCode = 1
})

server.listen(PORT, HOST, () => {
  console.log(`起動しました: http://${HOST}:${PORT}`)
  console.log('終了するときは Ctrl+C を押します')
})
