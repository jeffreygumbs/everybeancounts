const YAML = require('yaml')

function safeLoad(input) {
  return YAML.parse(input, {
    strict: true,
    uniqueKeys: true,
  })
}

module.exports = {
  safeLoad,
  load: safeLoad,
}
