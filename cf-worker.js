import next from "./.open-next/worker.js";

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

/**
 * Static assets come back whole, even when the browser asks for a range.
 * Safari plays a video only when a range request gets a 206 with just that
 * part, so the short loops are linked at /v/, where no asset sits and this
 * worker runs: it reads the file from /video/ and cuts the range. The files
 * are small, so the whole file is read and sliced.
 */
async function videoFile(request, env, pathname) {
  const file = new URL(`/video/${pathname.slice(3)}`, request.url);
  const whole = await env.ASSETS.fetch(new Request(file, { method: "GET" }));
  if (whole.status !== 200) return whole;

  const headers = new Headers(whole.headers);
  headers.set("accept-ranges", "bytes");
  const range = request.headers.get("range");
  const head = request.method === "HEAD";

  if (!range) return new Response(head ? null : whole.body, { status: 200, headers });

  const body = await whole.arrayBuffer();
  const size = body.byteLength;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  let start = m && m[1] !== "" ? Number(m[1]) : NaN;
  let end = m && m[2] !== "" ? Number(m[2]) : NaN;
  if (m && m[1] === "" && m[2] !== "") {
    // the last n bytes
    start = Math.max(0, size - Number(m[2]));
    end = size - 1;
  } else if (!Number.isNaN(start) && Number.isNaN(end)) {
    end = size - 1;
  }
  if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= size) {
    headers.set("content-range", `bytes */${size}`);
    headers.delete("content-length");
    return new Response(null, { status: 416, headers });
  }
  end = Math.min(end, size - 1);
  headers.set("content-range", `bytes ${start}-${end}/${size}`);
  headers.set("content-length", String(end - start + 1));
  return new Response(head ? null : body.slice(start, end + 1), { status: 206, headers });
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (/^\/v\/[a-z0-9-]+\.mp4$/.test(pathname)) return videoFile(request, env, pathname);
    return next.fetch(request, env, ctx);
  },
};
