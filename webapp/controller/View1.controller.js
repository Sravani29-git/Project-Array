sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("arraymethods.controller.View1", {

        onInit: function () {
            this.aOriginalEmployees = [
                { id: 101, name: "Sravani", department: "IT", salary: 60000, active: true },
                { id: 102, name: "Meghana", department: "HR", salary: 45000, active: true },
                { id: 103, name: "Ravi", department: "IT", salary: 75000, active: true },
                { id: 104, name: "Anu", department: "Finance", salary: 50000, active: false },
                { id: 105, name: "Kiran", department: "IT", salary: 80000, active: true }
            ];

            this.getView().setModel(new JSONModel({
                employees: JSON.parse(JSON.stringify(this.aOriginalEmployees))
            }), "empModel");

            this.getView().setModel(new JSONModel({
                message: "Click any button to see array method output"
            }), "resultModel");
        },

        _getEmployees: function () {
            return this.getView().getModel("empModel").getProperty("/employees");
        },

        _setEmployees: function (aEmployees) {
            this.getView().getModel("empModel").setProperty("/employees", aEmployees);
        },

        _setMessage: function (sMessage) {
            this.getView().getModel("resultModel").setProperty("/message", sMessage);
        },

        // includes() used inside search
        onSearch: function (oEvent) {
            var sValue = oEvent.getParameter("newValue").toLowerCase();

            var aFiltered = this.aOriginalEmployees.filter(function (emp) {
                return emp.name.toLowerCase().includes(sValue);
            });

            this._setEmployees(aFiltered);
            this._setMessage("includes() + filter(): searched employees by name");
        },

        // 1. map()
        onMap: function () {
            var aEmployees = this._getEmployees();

            var aNames = aEmployees.map(function (emp) {
                return emp.name;
            });

            this._setMessage("map(): Employee names are " + aNames.join(", "));
        },

        // 2. filter()
        onFilter: function () {
            var aEmployees = this._getEmployees();

            var aITEmployees = aEmployees.filter(function (emp) {
                return emp.department === "IT";
            });

            this._setEmployees(aITEmployees);
            this._setMessage("filter(): Showing only IT employees");
        },

        // 3. find()
        onFind: function () {
            var aEmployees = this._getEmployees();

            var oEmployee = aEmployees.find(function (emp) {
                return emp.id === 103;
            });

            if (oEmployee) {
                this._setMessage("find(): Found " + oEmployee.name);
            } else {
                this._setMessage("find(): Employee not found");
            }
        },

        // 4. findIndex()
        onFindIndex: function () {
            var aEmployees = this._getEmployees();

            var iIndex = aEmployees.findIndex(function (emp) {
                return emp.id === 104;
            });

            this._setMessage("findIndex(): Employee ID 104 index is " + iIndex);
        },

        // 5. reduce()
        onReduce: function () {
            var aEmployees = this._getEmployees();

            var iTotalSalary = aEmployees.reduce(function (total, emp) {
                return total + emp.salary;
            }, 0);

            this._setMessage("reduce(): Total salary is " + iTotalSalary);
        },

        // 6. some()
        onSome: function () {
            var aEmployees = this._getEmployees();

            var bHasHighSalary = aEmployees.some(function (emp) {
                return emp.salary > 70000;
            });

            this._setMessage("some(): Any salary above 70000? " + bHasHighSalary);
        },

        // 7. every()
        onEvery: function () {
            var aEmployees = this._getEmployees();

            var bAllActive = aEmployees.every(function (emp) {
                return emp.active === true;
            });

            this._setMessage("every(): Are all employees active? " + bAllActive);
        },

        // 8. includes()
        onIncludes: function () {
            var aEmployees = this._getEmployees();

            var aDepartments = aEmployees.map(function (emp) {
                return emp.department;
            });

            var bHasIT = aDepartments.includes("IT");

            this._setMessage("includes(): Is IT department available? " + bHasIT);
        },

        // 9. push()
        onPush: function () {
            var aEmployees = this._getEmployees();

            aEmployees.push({
                id: 106,
                name: "New Employee",
                department: "Admin",
                salary: 40000,
                active: true
            });

            this._setEmployees(aEmployees);
            this._setMessage("push(): New employee added at end");
        },

        // 10. pop()
        onPop: function () {
            var aEmployees = this._getEmployees();

            var oRemoved = aEmployees.pop();

            this._setEmployees(aEmployees);
            this._setMessage("pop(): Removed last employee " + oRemoved.name);
        },

        // 11. shift()
        onShift: function () {
            var aEmployees = this._getEmployees();

            var oRemoved = aEmployees.shift();

            this._setEmployees(aEmployees);
            this._setMessage("shift(): Removed first employee " + oRemoved.name);
        },

        // 12. unshift()
        onUnshift: function () {
            var aEmployees = this._getEmployees();

            aEmployees.unshift({
                id: 100,
                name: "First Employee",
                department: "Security",
                salary: 35000,
                active: true
            });

            this._setEmployees(aEmployees);
            this._setMessage("unshift(): New employee added at beginning");
        },

        // 13. slice()
        onSlice: function () {
            var aEmployees = this._getEmployees();

            var aFirstTwo = aEmployees.slice(0, 2);

            this._setEmployees(aFirstTwo);
            this._setMessage("slice(): Showing first two employees only");
        },

        // 14. splice()
        onSplice: function () {
            var aEmployees = this._getEmployees();

            aEmployees.splice(1, 1);

            this._setEmployees(aEmployees);
            this._setMessage("splice(): Removed one employee from index 1");
        },

        // 15. sort()
        onSort: function () {
            var aEmployees = this._getEmployees();

            aEmployees.sort(function (a, b) {
                return a.salary - b.salary;
            });

            this._setEmployees(aEmployees);
            this._setMessage("sort(): Employees sorted by salary ascending");
        },

        // 16. reverse()
        onReverse: function () {
            var aEmployees = this._getEmployees();

            aEmployees.reverse();

            this._setEmployees(aEmployees);
            this._setMessage("reverse(): Employee order reversed");
        },

        // 17. forEach()
        onForEach: function () {
            var aEmployees = this._getEmployees();
            var sResult = "";

            aEmployees.forEach(function (emp) {
                sResult += emp.name + " works in " + emp.department + "; ";
            });

            this._setMessage("forEach(): " + sResult);
        },

        onReset: function () {
            var aCopy = JSON.parse(JSON.stringify(this.aOriginalEmployees));
            this._setEmployees(aCopy);
            this._setMessage("Reset: Original employee data displayed");
        }

    });
});