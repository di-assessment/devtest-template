var LoanRequest = (function () {
    "use strict";

    var notificationId = "loan_request_date_validation";
    var maximumDurationDays = 14;
    var startDateName = "cre1b_startdate";
    var endDateName = "cre1b_enddate";

    function toCalendarDay(date) {
        return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
    }

    function validateDates(executionContext) {
        var formContext = executionContext.getFormContext();
        var startDateAttribute = formContext.getAttribute(startDateName);
        var endDateAttribute = formContext.getAttribute(endDateName);
        var endDateControl = formContext.getControl(endDateName);

        if (endDateControl) {
            endDateControl.clearNotification(notificationId);
        }

        if (!startDateAttribute || !endDateAttribute || !endDateControl) {
            return;
        }

        var startDate = startDateAttribute.getValue();
        var endDate = endDateAttribute.getValue();

        if (!startDate || !endDate) {
            return;
        }

        var durationDays = toCalendarDay(endDate) - toCalendarDay(startDate);
        var message = null;

        if (durationDays <= 0) {
            message = "End date must be after start date.";
        } else if (durationDays > maximumDurationDays) {
            message = "Loan duration cannot exceed 14 days.";
        }

        if (message) {
            endDateControl.setNotification(message, notificationId);
        }
    }

    function onLoad(executionContext) {
        var formContext = executionContext.getFormContext();
        var startDate = formContext.getAttribute(startDateName);
        var endDate = formContext.getAttribute(endDateName);

        if (startDate) {
            startDate.removeOnChange(validateDates);
            startDate.addOnChange(validateDates);
        }

        if (endDate) {
            endDate.removeOnChange(validateDates);
            endDate.addOnChange(validateDates);
        }

        validateDates(executionContext);
    }

    return {
        onLoad: onLoad,
        validateDates: validateDates
    };
}());
