/**
 * AWS Signature Version 4 signing — pure Web Crypto API
 * Works on Vercel Edge runtime (no Node.js crypto module needed)
 */

async function hmacSHA256(key, data) {
  const cryptoKey = await crypto.subtle.importKey(
    'raw', typeof key === 'string' ? new TextEncoder().encode(key) : key,
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  )
  return crypto.subtle.sign('HMAC', cryptoKey, new TextEncoder().encode(data))
}

async function sha256Hex(data) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data))
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
}

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer)).map(b => b.toString(16).padStart(2, '0')).join('')
}

/**
 * Sign an AWS request with SigV4
 * @param {object} opts
 * @param {string} opts.method
 * @param {string} opts.url
 * @param {string} opts.region
 * @param {string} opts.service
 * @param {string} opts.body
 * @param {string} opts.accessKeyId
 * @param {string} opts.secretAccessKey
 * @param {string} [opts.sessionToken]
 * @returns {Promise<Record<string, string>>} headers to attach to the request
 */
export async function signRequest({ method, url, region, service, body, accessKeyId, secretAccessKey, sessionToken }) {
  const parsedUrl = new URL(url)
  const now = new Date()

  const dateStamp = now.toISOString().slice(0, 10).replace(/-/g, '')        // YYYYMMDD
  const amzDate  = now.toISOString().replace(/[:\-]|\.\d{3}/g, '').slice(0, 15) + 'Z' // YYYYMMDDTHHmmssZ

  const payloadHash = await sha256Hex(body)

  // Canonical headers (must be sorted, lowercased)
  const headers = {
    'content-type': 'application/json',
    'host': parsedUrl.hostname,
    'x-amz-date': amzDate,
    'x-amz-content-sha256': payloadHash,
    ...(sessionToken ? { 'x-amz-security-token': sessionToken } : {}),
  }

  const sortedHeaderKeys = Object.keys(headers).sort()
  const canonicalHeaders = sortedHeaderKeys.map(k => `${k}:${headers[k]}`).join('\n') + '\n'
  const signedHeaders = sortedHeaderKeys.join(';')

  const canonicalRequest = [
    method.toUpperCase(),
    parsedUrl.pathname,
    parsedUrl.search.slice(1),  // query string without '?'
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n')

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    await sha256Hex(canonicalRequest),
  ].join('\n')

  // Derive signing key
  const kDate    = await hmacSHA256('AWS4' + secretAccessKey, dateStamp)
  const kRegion  = await hmacSHA256(kDate, region)
  const kService = await hmacSHA256(kRegion, service)
  const kSigning = await hmacSHA256(kService, 'aws4_request')

  const signature = toHex(await hmacSHA256(kSigning, stringToSign))

  const authHeader = [
    `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}`,
    `SignedHeaders=${signedHeaders}`,
    `Signature=${signature}`,
  ].join(', ')

  return {
    ...headers,
    'Authorization': authHeader,
  }
}
