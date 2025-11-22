import React, { useContext, useReducer, Dispatch, createContext, useEffect, useRef } from "react";
import { APP_INITIAL_STATE, AppState, appReducer, Action } from "../../state";
import { useAxios } from '../../core/useAxios';
import { ReportActionType } from '../ed/actionType';

interface AppStateContextProps {
    state: AppState,
    dispatch: Dispatch<Action>
}

export const AppStateContext = createContext<AppStateContextProps>({
    state: APP_INITIAL_STATE,
    dispatch: () => {}
});

export const AppStateProvider = ({children, initialState = APP_INITIAL_STATE}: any) => {
    const [state, dispatch] = useReducer(appReducer, initialState);
    const { get } = useAxios();
    const getRef = useRef(get);
    // store initial get so effect doesn't re-run if hook returns a new function
    getRef.current = get;

    // Fetch countries (static data) once when the provider mounts
    useEffect(() => {
        let mounted = true;
        const fetchStatic = async () => {
            try {
                const res = await getRef.current({ url: 'https://685013d7e7c42cfd17974a33.mockapi.io/countries', showLoader: false });
                if (mounted) {
                    dispatch({ type: ReportActionType.GET_STATIC_DATA, data: { data: res } });
                }
            } catch (err: any) {
                if (mounted) {
                    dispatch({ type: ReportActionType.GET_STATIC_DATA_FAILED, data: { error: err } });
                }
            }
        }

        fetchStatic();

        return () => { mounted = false };
        // run once on mount; intentionally omit get from deps to avoid repeated calls
    }, []);

    return (
        <AppStateContext.Provider value={{state, dispatch}}>
            {children}
        </AppStateContext.Provider>
    )
}

export const useAppStateContext = () => useContext(AppStateContext)