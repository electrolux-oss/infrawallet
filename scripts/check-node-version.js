const { satisfies } = require('semver');
const { engines } = require('../package.json');

if (!satisfies(process.version, engines.node)) {
  console.error(
    `Backstage requires Node.js ${engines.node}. This shell is using ${process.version}.\n` +
      'With nvm, run "nvm install && nvm use" in the repository root, then retry "yarn start".',
  );
  process.exit(1);
}
