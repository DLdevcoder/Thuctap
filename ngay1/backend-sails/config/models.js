module.exports.models = {
  schema: true,
  migrate: "alter",
  datastore: "default",
  attributes: {
    createdAt: { type: "number", autoCreatedAt: true },
    updatedAt: { type: "number", autoUpdatedAt: true },
    id: { type: "string", columnName: "_id" },
  },
  dataEncryptionKeys: {
    default: "pPlTvkpKz0C/c+6KgA+Nz9RVwpQ2JEpbnFP/hjFnNK0=",
  },
  cascadeOnDestroy: true,
};
