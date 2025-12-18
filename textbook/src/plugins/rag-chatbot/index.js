// src/plugins/rag-chatbot/index.js
module.exports = function plugin(context, options) {
  return {
    name: 'rag-chatbot',
    getClientModules() {
      return [require.resolve('./client-modules.js')];
    },
  };
};