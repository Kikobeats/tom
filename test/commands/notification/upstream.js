'use strict'

const { listen } = require('async-listen')
const { inspect } = require('util')
const https = require('https')
const http = require('http')
const test = require('ava')

const { createConfig } = require('../../helpers')
const createTom = require('../../../')

const TOKEN = '123:secret'

const httpsRequest = https.request

test.afterEach.always(() => {
  https.request = httpsRequest
})

const createUpstream = async (t, statusCode, payload, headers) => {
  const requests = []
  const server = http.createServer(async (req, res) => {
    const chunks = await req.toArray()
    requests.push({
      method: req.method,
      url: req.url,
      headers: req.headers,
      body: Buffer.concat(chunks).toString()
    })
    res.writeHead(statusCode, headers)
    res.end(payload)
  })
  const url = await listen(server)
  t.teardown(() => server.close())
  return { requests, url }
}

const routeHttpsTo = upstream => {
  https.request = ({ pathname, search }, { method, headers }) =>
    http.request(new URL(pathname + search, upstream.url), { method, headers })
}

const tomWithTelegram = () =>
  createTom(
    createConfig(({ config }) => {
      config.telegram = { token: TOKEN }
    })
  )

test.serial('slack posts the message as JSON', async t => {
  const upstream = await createUpstream(t, 200, 'ok')
  const webhook = new URL('/services/T/B/secret', upstream.url).toString()

  const { status } = await createTom(createConfig()).notification.slack({
    webhook,
    text: 'hello'
  })

  const [request] = upstream.requests
  t.is(status, 'ok')
  t.is(request.method, 'POST')
  t.is(request.url, '/services/T/B/secret')
  t.is(request.headers['content-type'], 'application/json')
  t.is(JSON.parse(request.body).text, 'hello')
})

test.serial('slack fails without exposing the webhook', async t => {
  const upstream = await createUpstream(t, 404, 'no_service')
  const webhook = new URL('/services/T/B/secret', upstream.url).toString()

  const error = await t.throwsAsync(
    createTom(createConfig()).notification.slack({ webhook, text: 'hello' }),
    { code: 'ERR_NON_2XX_3XX_RESPONSE', message: /404 \(Not Found\)/ }
  )

  t.is(upstream.requests.length, 3)
  t.false(inspect(error).includes('secret'))
})

test.serial('slack rejects an invalid webhook without exposing it', async t => {
  const error = await t.throwsAsync(
    createTom(createConfig()).notification.slack({
      webhook: 'https://hooks.slack.com:port/services/secret',
      text: 'hello'
    }),
    { instanceOf: TypeError, code: 'ERR_INVALID_URL' }
  )

  t.false(inspect(error).includes('secret'))
})

test.serial('slack does not expose the webhook on a bad redirect', async t => {
  const upstream = await createUpstream(t, 302, '', { location: 'http://[secret' })
  const webhook = new URL('/services/T/B/secret', upstream.url).toString()

  const error = await t.throwsAsync(
    createTom(createConfig()).notification.slack({ webhook, text: 'hello' }),
    { code: 'ERR_INVALID_URL' }
  )

  t.false(inspect(error).includes('secret'))
  t.false(JSON.stringify(error).includes('secret'))
})

test.serial('telegram sends the message to the chat', async t => {
  const upstream = await createUpstream(
    t,
    200,
    JSON.stringify({ ok: true, result: { message_id: 7 } })
  )
  routeHttpsTo(upstream)

  const data = await tomWithTelegram().notification.telegram({
    chatId: 42,
    text: 'hello & bye 🙀'
  })

  const { pathname, searchParams } = new URL(
    upstream.requests[0].url,
    upstream.url
  )
  t.is(data.message_id, 7)
  t.is(pathname, `/bot${TOKEN}/sendMessage`)
  t.deepEqual(Object.fromEntries(searchParams), {
    chat_id: '42',
    text: 'hello & bye 🙀'
  })
})

for (const [reason, statusCode, payload] of [
  ['an error status', 401, '{"ok":false}'],
  ['an invalid body', 200, '<html>'],
  ['the token as body', 200, `bot ${TOKEN}`]
]) {
  test.serial(`telegram does not expose the token on ${reason}`, async t => {
    routeHttpsTo(await createUpstream(t, statusCode, payload))

    const error = await t.throwsAsync(
      tomWithTelegram().notification.telegram({ chatId: 42, text: 'hello' })
    )

    t.false(error.message.includes(TOKEN))
    t.false(inspect(error).includes(TOKEN))
    t.false(JSON.stringify(error).includes(TOKEN))
  })
}

test.serial('telegram names the host of an invalid body', async t => {
  routeHttpsTo(await createUpstream(t, 200, '<html>'))

  await t.throwsAsync(
    tomWithTelegram().notification.telegram({ chatId: 42, text: 'hello' }),
    { message: /in "https:\/\/api\.telegram\.org"$/ }
  )
})
