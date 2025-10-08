sap.ui.define([
    "sap/ui/core/mvc/Controller", 
    "sap/ui/model/odata/v2/ODataModel"
    ], 
	function(Controller, ODataModel) {
		"use strict";
		return Controller.extend("com.arjas.zsddashboard.controller.ChartView", {
			onInit: function() {
				var oSmartChart = this.byId("smartChartGeneral");
				oSmartChart.attachDataReceived(function(oEvent) {
					var oData = oEvent.getParameters().getParameter("data");
					var aResults = oData && oData.results;

					if (Array.isArray(aResults)) {
						var totalQty = aResults.reduce(function(sum, item) {
							var val = Number(item.CmlOrQty);
							return sum + (isNaN(val) ? 0 : val);
						}, 0);

						var actualQty = aResults.reduce(function(sum, item) {
							var val = Number(item.PreCmlOrQty);
							return sum + (isNaN(val) ? 0 : val);
						}, 0);

						this.byId("totalQuantity").setNumber(totalQty.toFixed(2));
						this.byId("totalQuantity").setNumberUnit("TO");
						this.byId("actualQuantity").setNumber(actualQty.toFixed(2));
						this.byId("actualQuantity").setNumberUnit("TO");
					}
				}.bind(this)); // ensure 'this' refers to the controller
			}
		});
	}
);
