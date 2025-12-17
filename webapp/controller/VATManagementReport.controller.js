sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("testfiorifirst.controller.VATManagementReport", {
        onInit: function () {
            var oData = {
                items: [
                    { taxInvoiceNo: "1001", taxDate: "2025-12-10", alternativeName: "Anthony Smith", bpTaxId: "17080005645", baseAmount: 500, vatAmount: 35, selected: false },
                    { taxInvoiceNo: "1002", taxDate: "2025-12-10", alternativeName: "Ocean Computers", bpTaxId: "GB675676545", baseAmount: 500, vatAmount: 35, selected: false },
                    { taxInvoiceNo: "1003", taxDate: "2025-12-11", alternativeName: "Acme Associates", bpTaxId: "50262268009", baseAmount: 500, vatAmount: 35, selected: false },
                    { taxInvoiceNo: "222", taxDate: "2025-12-11", alternativeName: "Lasercom", bpTaxId: "68858995562", baseAmount: 375, vatAmount: 26.25, selected: false }
                ],
                totals: {
                    totalDocAmount: 1875,
                    totalVatAmount: 131.25
                }
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel);
        },

        onLoad: function () {
            // Placeholder: in real app, call backend and set model
            sap.m.MessageToast.show("Load clicked (demo)");
        },

        onSelectAll: function () {
            var oModel = this.getView().getModel();
            var aItems = oModel.getProperty("/items") || [];
            aItems.forEach(function (o) { o.selected = true; });
            oModel.setProperty("/items", aItems);
        },

        onDeselectAll: function () {
            var oModel = this.getView().getModel();
            var aItems = oModel.getProperty("/items") || [];
            aItems.forEach(function (o) { o.selected = false; });
            oModel.setProperty("/items", aItems);
        },

        onRowSelect: function (oEvent) {
            // optional: update totals or selection handling
        },

        onPrint: function () {
            sap.m.MessageToast.show("Print (demo)");
        },

        onPreview: function () {
            sap.m.MessageToast.show("Preview (demo)");
        }
    });
});
