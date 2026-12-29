export const formatDate = (value: Date, withoutYear = false) =>
    value.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: withoutYear ? undefined : "numeric",
    });
