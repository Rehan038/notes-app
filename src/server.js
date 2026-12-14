const config = require('./config');
const { connect } = require('./db');
const { createApp } = require('./app');

async function main() {
  const store = await connect(config);
  createApp(store).listen(config.port, () => console.log(`listening on port ${config.port}`));
}

process.on('SIGTERM', () => process.exit(0));

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
