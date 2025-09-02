import { createContext, useEffect, useState } from "react";
import { initialSignInFormData, initialSignUpFormData } from "../../../config/index";
import { Skeleton } from "../../ui/skeleton"
import { checkAuthService, loginService, registerService } from "../../../services/index";

export const AuthContext = createContext(null);
const AuthProvider = ({children})=>{
    const [signInFormData, setSignInFormData] = useState(initialSignInFormData);
  const [signUpFormData, setSignUpFormData] = useState(initialSignUpFormData);
  const [auth, setAuth] = useState({
    authenticate: false,
    user: null,
  });
  const [loading, setLoading] = useState(true);

   const handleRegisterUser = async (event) => {
    event.preventDefault();
    const data = await registerService(signUpFormData);
    console.log(data, "data")
  }
  const handleLoginUser = async (event)=>{
    event.preventDefault();
    const data = await loginService(signInFormData);
    console.log(data, "datadatadatadatadata");
    if (data.success) {
      sessionStorage.setItem(
        "accessToken",
        JSON.stringify(data.data.accessToken)
      );
      setAuth({
        authenticate: true,
        user: data.data.user,
      });
    } else {
      setAuth({
        authenticate: false,
        user: null,
      });
    }
  }
 //check auth user
  const checkAuthUser = async () =>{
    try{
        const data = await checkAuthService();
        if (data.success){
            setAuth({
                authenticate:true,
                user:data.data.user,
            });
            setLoading(false);
        }else{
            setAuth({
                authenticate:false,
                user:null,
            })
            setLoading(false);
        }
    }catch (error){
        console.log(error);
        if (!error?.response?.data?.success){
            setAuth({
                authenticate:false,
                user:null,
            });
            setLoading(false);
        }
    }
  }

  const resetCredentials=()=> {
    setAuth({
        authenticate:false,
        user:null,
    });
  }

   useEffect(() => {
    checkAuthUser();
   },[]);
    return(
    <AuthContext.Provider value={{
        signInFormData,
        setSignInFormData,
        signUpFormData,
        setSignUpFormData,
        handleRegisterUser,
        handleLoginUser,
        auth,
        resetCredentials,
      }}
    >
      {loading ? <Skeleton /> : children}</AuthContext.Provider>
    )
}

export default AuthProvider;