import AppointmentCard from "./AppointmentCard";
import AppointmentCardEmpty from "./AppointmentCardEmpty";
import AppointmentCardOnError from "./AppointmentCardOnError";
import AppointmentCardOnLoading from "./AppointmentCardOnLoading";

export const AppointmentCardUIStatus = {
    default: AppointmentCard,
    onLoading: AppointmentCardOnLoading,
    empty: AppointmentCardEmpty,
    onError: AppointmentCardOnError
}