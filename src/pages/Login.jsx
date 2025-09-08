import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, googleProvider } from '../firebase'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate = useNavigate()
    const handleGoogleAuth = async()=>{
        try {
            const result = await signInWithPopup(auth,googleProvider);
            console.log("Google auth: ",result)
            if(result?.user){
                // navigate("/plan")
                
            }
            
        } catch (error) {
            console.error("ERrror : ",error)
        }
    }
  return (
    <div className=' flex h-screen items-center  justify-center'>
        <button
        onClick={handleGoogleAuth}
        className="w-fit px-3 bg-white border border-gray-300 text-black font-semibold py-2 rounded-lg hover:bg-gray-50 transition flex items-center justify-center gap-2"
      >
        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          alt="Google"
          className="w-5 h-5"
        />
        Continue with Google
      </button>
    </div>
  )
}

export default Login