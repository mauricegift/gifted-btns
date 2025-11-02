const buttons = require('./gift');
const pkg = require('./package.json');

const getPackageInfo = () => ({
	name: pkg.name,
	version: pkg.version,
	description: pkg.description,
	author: pkg.author,
	main: pkg.main,
});

module.exports = {
	// re-export all named helpers from buttons.js (sendInteractiveButtonsBasic, sendButtons, ...)
	...buttons,

	// package metadata convenience
	pkg,
	getPackageInfo,
};
