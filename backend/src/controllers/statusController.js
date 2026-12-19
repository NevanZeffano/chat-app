const statusService = require('../services/statusService');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');

async function list(req, res) {
  res.json(await statusService.listStatuses(req.user.id));
}

async function create(req, res) {
  const { user, userIds } = await statusService.getStatusAudience(req.user.id);
  const status = await statusService.createStatus(req.user.id, req.statusContent, req.file);
  const io = req.app.get('io');
  userIds.forEach((userId) => {
    io.to(`user:${userId}`).emit('status_created', { status, user });
  });
  res.status(201).json(status);
}

async function media(req, res) {
  const mediaSource = await statusService.getStatusMediaSource(req.user.id, req.params.id);
  if (/^https?:\/\//i.test(mediaSource)) {
    const upstream = await fetch(mediaSource);
    if (!upstream.ok || !upstream.body) {
      const error = new Error('Status media is temporarily unavailable');
      error.status = 502;
      throw error;
    }
    res.setHeader(
      'Content-Type',
      upstream.headers.get('content-type') || 'application/octet-stream',
    );
    res.setHeader('Cache-Control', 'private, max-age=60');
    await pipeline(Readable.fromWeb(upstream.body), res);
    return;
  }
  res.sendFile(mediaSource);
}

async function remove(req, res) {
  const { userIds } = await statusService.getStatusAudience(req.user.id);
  await statusService.deleteStatus(req.user.id, req.params.id);
  const io = req.app.get('io');
  userIds.forEach((userId) => {
    io.to(`user:${userId}`).emit('status_deleted', {
      statusId: req.params.id,
      userId: req.user.id,
    });
  });
  res.status(204).end();
}

module.exports = { list, create, media, remove };
