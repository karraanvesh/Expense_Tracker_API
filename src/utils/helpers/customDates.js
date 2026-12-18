export function getCustomDates(filter) {

    const keys = Object.keys(filter);

    const typeOfFilter = keys[0];

    let result = {};

    let startDate , endDate;
    const lastDay = 24 * 60 * 60 * 1000;

    if(typeOfFilter == "week") {

        startDate = new Date(new Date() - 7 * lastDay);

        endDate = new Date();
    } else if(typeOfFilter == "month") {

        const noOfMonths = Number(filter.month);

        startDate = new Date(new Date() - noOfMonths * 30 * lastDay);

        endDate = new Date();
    } else {
        startDate = filter.startDate;
        endDate = filter.endDate;
    }

    result = {
        startDate : startDate,
        endDate : endDate
    }

    return result;
}