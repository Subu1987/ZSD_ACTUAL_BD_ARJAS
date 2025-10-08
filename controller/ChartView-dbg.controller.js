sap.ui.define([
    "sap/ui/core/mvc/Controller",
    'sap/ui/model/odata/v2/ODataModel'
],
    function (Controller, ODataModel) {
        "use strict";

        return Controller.extend("com.arjas.zsddashboard.controller.ChartView", {
            onInit: function () {
                // this._oModel = new ODataModel("/sap/opu/odata/sap/ZSD_SALES_FIORI_DASHBOARD_CDS/", true);
                //this.getView().setModel(this._oModel);
                const oSmartChart = this.byId("smartChartGeneral");

                // Use this when data is received after binding
                oSmartChart.attachDataReceived((oEvent) => {
                    const oData = oEvent.getParameters().getParameter('data');
                    const aResults = oData?.results;

                    if (Array.isArray(aResults)) {
                        const total = aResults.reduce((sum, row) => {
                            const val = Number(row.CmlOrQty);
                            return sum + (isNaN(val) ? 0 : val);
                        }, 0);

                        const actualtotal = aResults.reduce((sum, row) => {
                            const val = Number(row.PreCmlOrQty);
                            return sum + (isNaN(val) ? 0 : val);
                        }, 0);

                        this.byId("totalQuantity").setNumber(total.toFixed(2));
                        this.byId("totalQuantity").setNumberUnit("TO");

                        this.byId("actualQuantity").setNumber(actualtotal.toFixed(2));
                        this.byId("actualQuantity").setNumberUnit("TO");
                    }
                });
            }
        });
    });
