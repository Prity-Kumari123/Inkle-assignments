
import { ReportActionType } from "./actionType";
export const getContext = (data: any) => ({
    type: ReportActionType.GET_STATIC_DATA,
    data: {
        data
    }
})

