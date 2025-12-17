sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("naruto.loginpage.controller.UserInfo", { 

        onInit() {
            let oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("UserInfo").attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched(oEvent) {

            let sUsername = decodeURIComponent(oEvent.getParameter("arguments").username);

            let oModel = this.getOwnerComponent().getModel("userdata");

            if (!oModel) {
                console.error("userdata model NOT loaded!");
                return;
            }

            let aUsers = oModel.getData().users;

            let oUser = aUsers.find(u => u.username === sUsername);

            if (oUser) {
                let oUserModel = new JSONModel(oUser);
                this.getView().setModel(oUserModel, "user");
            } else {
                console.error("User not found in data.json");
            }
        }

    });
});

