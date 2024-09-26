// import {createContext,useEffect,useReducer} from 'react';

// const initial_state={
//     user:localStorage.getItem('user') === undefined ? JSON.parse(localStorage.getItem('user')):null,
//     loading:false,
//     error:null,
// };

// export const AuthContext = createContext(initial_state);

// const AuthReducer = (state,action)=>{
//     switch (action.type){
//         case "LOGIN_START":
//             return{
//                 user:null,
//                 loading:true,
//                 error:null,            
//             };
//         case "LOGIN_SUCCESS":
//             return{
//                 user:action.payload,
//                 loading:false,
//                 error:null, 
//             }
//             case "LOGIN_FAILURE":
//                 return{
//                     user:null,
//                     loading:false,
//                     error:action.payload, 
//                 }
//             case "REGISTER_SUCCESS":
//                 return{
//                     user:null,
//                     loading:false,
//                     error:null, 
//                 }
//             case "LOGOUT":
//                 return{
//                     user:null,
//                     loading:false,
//                     error:null, 
//                 }

//                 default :
//                 return state
//     }
// };

// export const AuthContextProvider = ({children})=>{
//     const [state,dispatch] = useReducer(AuthReducer,initial_state)

//     useEffect(()=>{
//         localStorage.setItem('user',JSON.stringify(state.user))
//     },[state.user])

//     return <AuthContext.Provider value={{
//         user:state.user,
//         loading:state.loading,
//         error:state.error,
//         dispatch
//     }}>
//         {children}
//     </AuthContext.Provider>
// }




// import { createContext, useEffect, useReducer, useContext } from 'react';

// const initial_state = {
//     user: localStorage.getItem('user')   ? JSON.parse(localStorage.getItem('user')) : null,
//     admin: localStorage.getItem('admin') ? JSON.parse(localStorage.getItem('admin')) : null,
//     loading: false,
//     error: null,
// };

// export const AuthContext = createContext(initial_state);

// const AuthReducer = (state, action) => {
//     switch (action.type) {
//         case "LOGIN_START":
//             return {
//                 user: null,
//                 loading: true,
//                 error: null,
//             };
//         case "LOGIN_SUCCESS":
//             return {
//                 user: action.payload,
//                 loading: false,
//                 error: null,
//             }
//         case "LOGIN_FAILURE":
//             return {
//                 user: null,
//                 loading: false,
//                 error: action.payload,
//             }
//         case "REGISTER_SUCCESS":
//             return {
//                 user: null,
//                 loading: false,
//                 error: null,
//             }
//         case "LOGOUT":
//             return {
//                 user: null,
//                 loading: false,
//                 error: null,
//             }
//         case "ADMIN_LOGIN_START":
//             return {
//                 admin: null,
//                 loading: true,
//                 error: null,
//             };
//         case "ADMIN_LOGIN_SUCCESS":
//             return {
//                 admin: action.payload,
//                 loading: false,
//                 error: null,
//             };
//         case "ADMIN_LOGIN_FAILURE":
//             return {
//                 ...state,
//                 admin: null,
//                 loading: false,
//                 error: action.payload,
//             };
//         case "ADMIN_LOGOUT":
//             return {
//                 ...state,
//                 admin: null,
//                 loading: false,
//                 error: null,
//             };
//         default:
//             return state
//     }
// };

// export const AuthContextProvider = ({ children }) => {
//     const [state, dispatch] = useReducer(AuthReducer, initial_state)

//     useEffect(() => {
//         localStorage.setItem('user', JSON.stringify(state.user));
//         localStorage.setItem('admin', JSON.stringify(state.admin))
//     }, [state.user,state.admin]);

//     return <AuthContext.Provider value={{
//         user: state.user,
//         admin:state.admin,
//         loading: state.loading,
//         error: state.error,
//         dispatch
//     }}>
//         {children}
//     </AuthContext.Provider>
// }

// export const useAuthContext = () => {
//   return useContext(AuthContext);
// };



// import { createContext, useEffect, useReducer, useContext } from 'react';

// const initial_state = {
//   user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null,
//   admin: localStorage.getItem('admin') ? JSON.parse(localStorage.getItem('admin')) : null,
//   loading: false,
//   error: null,
// };

// export const AuthContext = createContext(initial_state);

// const AuthReducer = (state, action) => {
//   switch (action.type) {
//     case "LOGIN_START":
//       return {
//         user: null,
//         loading: true,
//         error: null,
//       };
//     case "LOGIN_SUCCESS":
//       return {
//         user: action.payload,
//         loading: false,
//         error: null,
//       };
//     case "LOGIN_FAILURE":
//       return {
//         user: null,
//         loading: false,
//         error: action.payload,
//       };
//     case "REGISTER_SUCCESS":
//       return {
//         user: null,
//         loading: false,
//         error: null,
//       };
//     case "LOGOUT":
//       return {
//         user: null,
//         loading: false,
//         error: null,
//       };
//       case "ADMIN_LOGIN_START":
//       return {
//         admin: null,
//         loading: true,
//         error: null,
//       };
//     case "ADMIN_LOGIN_SUCCESS":
//       return {
//         admin: action.payload,
//         loading: false,
//         error: null,
//       };
//     case "ADMIN_LOGIN_FAILURE":
//       return {
//         ...state,
//         admin: null,
//         loading: false,
//         error: action.payload,
//       };
//     case "ADMIN_LOGOUT":
//       return {
//         ...state,
//         admin: null,
//         loading: false,
//         error: null,
//       };
//     default:
//       return state;
//   }
// };

// export const AuthContextProvider = ({ children }) => {
//   const [state, dispatch] = useReducer(AuthReducer, initial_state);

//   useEffect(() => {
//     localStorage.setItem('user', JSON.stringify(state.user));
//     localStorage.setItem('admin', JSON.stringify(state.admin));
//   }, [state.user,state.admin]);

//   return (
//     <AuthContext.Provider value={{
//       user: state.user,
//       admin: state.admin,
//       loading: state.loading,
//       error: state.error,
//       dispatch
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // Custom hook to use AuthContext
// export const useAuthContext = () => {
//   return useContext(AuthContext);
// };



import { createContext, useEffect, useReducer, useContext } from 'react';

const safeParse = (data) => {
  try {
    return JSON.parse(data);
  } catch (e) {
    return null;
  }
};

const initial_state = {
    user: safeParse(localStorage.getItem('user')) || null,
    admin: safeParse(localStorage.getItem('admin')) || null,
    loading: false,
    error: null,
};

export const AuthContext = createContext(initial_state);

const AuthReducer = (state, action) => {
    switch (action.type) {
        case "LOGIN_START":
        case "ADMIN_LOGIN_START":
            return {
                ...state,
                loading: true,
                error: null,
            };
        case "LOGIN_SUCCESS":
            localStorage.setItem('user', JSON.stringify(action.payload)); // Save user to localStorage

            return {
                ...state,
                user: action.payload,
                loading: false,
                error: null,
            };
        case "ADMIN_LOGIN_SUCCESS":
            localStorage.setItem('admin', JSON.stringify(action.payload)); // Save admin to localStorage

            return {
                ...state,
                admin: action.payload,
                loading: false,
                error: null,
            };
        case "LOGIN_FAILURE":
        case "ADMIN_LOGIN_FAILURE":
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        case "LOGOUT":
            localStorage.removeItem('user'); // Remove user from localStorage
            return {
                ...state,
                user: null,
                loading: false,
                error: null,
            };
        case "ADMIN_LOGOUT":
            localStorage.removeItem('admin'); // Remove admin from localStorage

            return {
                ...state,
                admin: null,
                loading: false,
                error: null,
            };
        default:
            return state;
    }
};

export const AuthContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(AuthReducer, initial_state);

    // useEffect(() => {
    //     localStorage.setItem('user', JSON.stringify(state.user));
    //     localStorage.setItem('admin', JSON.stringify(state.admin));
    // }, [state.user, state.admin]);


    useEffect(() => {
        if (state.user) {
          localStorage.setItem('user', JSON.stringify(state.user));
        } else {
            localStorage.removeItem('user'); // Clear localStorage if no user
          }
        if (state.admin) {
          localStorage.setItem('admin', JSON.stringify(state.admin));
        }else {
            localStorage.removeItem('admin'); // Clear localStorage if no user
          }
      }, [state.user, state.admin]);

    return (
        <AuthContext.Provider
            value={{
                user: state.user,
                admin: state.admin,
                loading: state.loading,
                error: state.error,
                dispatch,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthContext = () => {
    return useContext(AuthContext);
};
