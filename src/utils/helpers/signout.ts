import {removeSession} from "@/utils/helpers/session-storage";


export const signOut = async (refresh = true) => {
    await removeSession()
    if (refresh) {
        window.location.reload()
    }
}