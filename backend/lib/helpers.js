exports.sendError = (res, error) => {
  const status =
    error.name === 'ValidationError' || error.name === 'CastError' ? 400 : 500;
  res.status(status).json({ success: false, message: error.message });
};

exports.canManage = (doc, user) =>
  user.role === 'admin' || (!!doc.owner && doc.owner.toString() === user.id);