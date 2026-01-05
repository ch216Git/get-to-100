
const initVal = {
  name1: "",
  id1: "",
  name2: "",
  id2: ""
};

const reducerUser = (state = initVal, action) => {
  switch (action.type) {
    case "setName1":
      return {
        ...state, 
        name1:action.payload
       };

       case "setId1":
        return {
          ...state, 
          id1:action.payload
         };
         case "setName2":
      return {
        ...state, 
        name2:action.payload
       };

       case "setId2":
        return {
          ...state, 
          id2:action.payload
         };
    default:
      return state;
  }
};

export default reducerUser;

