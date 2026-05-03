import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';


function Login({user, userHook, checkAdmin}) {
  const [username, setUsername] = useState("")
  const [pass, setPass] = useState("")
  const [users, setUsers] = useState([])


  const navigate = useNavigate();

  useEffect(() => {

    if(user !== null){
      user.type === 1 ? navigate("/admin") : navigate("/map"); //should send you to map if your a user and admin controls if your an admin
    }
    else{
      const fetchData = async () => {
        try{
          const response = await fetch('http://localhost:8080/users')
          const result = await response.json()
          console.log(result)
          setUsers(result)
        }
        catch (error){
          console.log("an error occured while fetching", error)
        }
      }

      fetchData()
    }

    checkAdmin()

    
  }, [user, checkAdmin, navigate])

  const submit = (e) => {

    e.preventDefault()

    for(const user of users){
      if(user.username === username && user.password === pass){
        console.log("log in successful")
        userHook(user)
        break
      }
    }
  }

  const signUp = () => {
    navigate("/signup")
  }


  return (
    <>
      <div className='flex items-center justify-center min-h-screen min-w-screen bg-[#30323D]'>
        <form className='flex flex-col items-center justify-center w-150 h-150 bg-[#4D5061] rounded-3xl shadow-xl/20 p-5'>
          <p className='text-5xl font-roboto-mono font-bold text-gray-200 mb-12'>Login</p>
          <p className='self-start text-2xl fotn-roboto-mono font-bold text-gray-100'>Username: </p>
          <input className="bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3" onChange={(e) => {
            setUsername(e.target.value)
            console.log(e.target.value)
          }} type="text" style={{ height: 70}}></input>
          <p className='self-start text-2xl fotn-roboto-mono font-bold text-gray-100'>Password: </p>
          <input className="bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3" onChange={(e) => {
            setPass(e.target.value)
            console.log(e.target.value)
          }} type="text" style={{ height: 70}}></input>
          <button type='button' className="bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 text-green-200 font-bold m-5" onClick={submit} style={{height: 50}}>LOGIN</button>
          <p className='self-start text-m fotn-roboto-mono font-bold text-gray-100'>if you do not have an account <span onClick={signUp}>&gt;&gt;signup</span> </p>
        </form>
      </div>
    </>
  )
}

export default Login