import reducerUser from "./UserReducer";
import {combineReducers} from "redux"

const reducer=combineReducers({
    user: reducerUser
    
})

export default reducer