import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

//admin is a boolean that determines if this is the page to create a new admin or normal user
function Signup({admin, user}) {
  const [username, setUsername] = useState("")
  const [displayText, setDisplay] = useState("Create Account")
  const [pass, setPass] = useState("")
  const [met, setMet] = useState(true)


  const navigate = useNavigate();

  useEffect(() => {
    if(user !== null){
      user.type === 1 ? null : navigate("/map"); //should send you to map if your a user and admin controls if your an admin
      user.type === 1 ? setDisplay("Create New Admin") : setDisplay("Create Account")
    }
  }, [user, navigate])

  async function createUser() {
        const url = 'http://localhost:8080/users'
        const data = {
            id: 0,
            type: admin ? 1 : 0,
            username: username,
            password: pass
        }

        try {
            const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data), 
            });

            if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            console.log('Success:', result);
            window.location.href = "/"

        } catch (error) {
            console.error('Error during POST request:', error);
        }

    }
  

  const submit = (e) => {

    e.preventDefault()

    if(username !== "" && pass !== ""){
        setMet(true)
        createUser()
    }
    else{
        setMet(false)
    }
  }



  return (
    <>
      <div className='flex items-center justify-center min-h-screen min-w-screen bg-[#30323D]' style={{width: 500, height: 500}}>
        <form className='flex flex-col items-center justify-center w-150 h-150 bg-[#4D5061] rounded-3xl shadow-xl/20 p-5'>
          <p className='text-5xl font-roboto-mono font-bold text-gray-200 mb-12'>{displayText}</p>
          <p className='self-start text-2xl fotn-roboto-mono font-bold text-gray-100'>Username: </p>
          <input className="bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3" onChange={(e) => {
            setUsername(e.target.value)
            console.log(e.target.value)
          }} type="text" style={{height: 50}}></input>
          <p className='self-start text-2xl fotn-roboto-mono font-bold text-gray-100'>Password: </p>
          <input className="bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3" onChange={(e) => {
            setPass(e.target.value)
            console.log(e.target.value)
          }} type="text" style={{height: 50}}></input>
          <button className="bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 text-green-200 font-bold m-5" onClick={submit} style={{height: 50}}>SIGNUP</button>
        <p className='text-2xl fotn-roboto-mono font-bold text-gray-100' style={{visibility: met ? 'hidden' : 'visible'}}>Username or Password is empty</p>
        </form>
      </div>
    </>
  )
}

export default Signup