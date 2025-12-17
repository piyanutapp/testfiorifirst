/*global QUnit*/
import Controller from "testfiorifirst/controller/VATManagementReport.controller";

QUnit.module("VATManagementReport Controller");

QUnit.test("I should test the VATManagementReport controller", function (assert: Assert) {
	const oAppController = new Controller("VATManagementReport");
	oAppController.onInit();
	assert.ok(oAppController);
});