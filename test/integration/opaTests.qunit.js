/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["naruto/loginpage/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
