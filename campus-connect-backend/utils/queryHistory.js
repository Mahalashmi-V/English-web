/**
 * Generic "fetch history by userId" handler factory.
 *
 * Both SpeakingSession and TestResult routes share the identical
 * pattern: read userId from query-string, find + sort, return JSON.
 *
 * @param {import('mongoose').Model} Model   Mongoose model to query.
 * @param {string}                   sortField  Field name to sort by.
 * @param {1|-1}                     [sortOrder=1] Sort direction.
 * @returns {(req, res) => Promise<void>}
 */
export function historyHandler(Model, sortField, sortOrder = 1) {
  return async (req, res) => {
    const { userId } = req.query;
    const history = await Model.find({ userId }).sort({ [sortField]: sortOrder });
    res.status(200).json(history);
  };
}
