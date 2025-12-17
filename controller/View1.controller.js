sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], (Controller, MessageToast, JSONModel) => {
    "use strict";

    return Controller.extend("naruto.loginpage.controller.View1", {

        onInit() {
            // let oModel = new JSONModel("../model/data.json");
            // this.getView().setModel(oModel, "userdata");
        },

        onLoginPress() {

            let usernameInput = this.byId("usernameInput");
            let passwordInput = this.byId("passwordInput");
            let errorMsg = this.byId("errorMessage");

            let username = usernameInput.getValue().trim();
            let password = passwordInput.getValue().trim();

            errorMsg.setVisible(false);

            
            let isValid = true;

            if (!username) {
                usernameInput.setValueState("Error");
                usernameInput.setValueStateText("Username is required");
                isValid = false;
            } else {
                usernameInput.setValueState("None");
            }

            if (!password) {
                passwordInput.setValueState("Error");
                passwordInput.setValueStateText("Password is required");
                isValid = false;
            } else {
                passwordInput.setValueState("None");
            }

            if (!isValid) {
                errorMsg.setText("Please fill all required fields.");
                errorMsg.setVisible(true);
                return;
            }

          
            let aUsers = this.getView().getModel("userdata").getData().users;

            let oFoundUser = aUsers.find(u => u.username === username);

            if (!oFoundUser) {
                errorMsg.setText("Username does not exist.");
                errorMsg.setVisible(true);

                usernameInput.setValueState("Error");
                usernameInput.setValueStateText("Username not found");

                return;
            }

            if (oFoundUser.password !== password) {
                errorMsg.setText("Incorrect password.");
                errorMsg.setVisible(true);

                passwordInput.setValueState("Error");
                passwordInput.setValueStateText("Wrong password entered");

                return;
            }

            usernameInput.setValueState("None");
            passwordInput.setValueState("None");

            usernameInput.setValue("");
            passwordInput.setValue("");

            MessageToast.show("Login Successful!");

            
            let oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("UserInfo", {
                username: encodeURIComponent(oFoundUser.username)
            });
            
        }

    });
});
