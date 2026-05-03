import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Admin = ({user, userHook}) => {

    const [complaignts, setComplaignts] = useState([])
    const [services, setServices] = useState([])
    const [type, setType] = useState('');
    const [x, setX] = useState(0.0);
    const [y, setY] = useState(0.0);

    const navigate = useNavigate();

    useEffect(() => {

        if(user !== null){
        user.type === 1 ? navigate("/admin") : navigate("/map"); //should send you to map if your a user and admin controls if your an admin
        }
        

    const fetchComplaintData = async () => {
      try{
        const response = await fetch('http://localhost:8080/complaignts')
        const result = await response.json()
        console.log(result)
        setComplaignts(result)
      }
      catch (error){
        console.log("an error occured while fetching", error)
      }
    }

    const fetchServiceData = async () => {
      try{
        const response = await fetch('http://localhost:8080/publicService')
        const result = await response.json()
        console.log(result)
        setServices(result)
      }
      catch (error){
        console.log("an error occured while fetching", error)
      }
    }
        fetchComplaintData()
        fetchServiceData
    }, [user, navigate])

    const signout = () => {
        userHook(null)
        window.location.href = "/"
    }
    const redirect = () => {
        navigate('/signup');
    }

    async function updateComplaignt(complaignt) {
        const url = 'http://localhost:8080/complaignts'
        const data = {
            id: complaignt.id,
            xCoord: complaignt.xCoord,
            yCoord: complaignt.yCoord,
            description: complaignt.description,
            approved: true
        }

        try {
            const response = await fetch(url, {
            method: 'PUT',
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
        } catch (error) {
            console.error('Error during PUT request:', error);
        }

    }

    async function createService(e) {
        e.preventDefault()
        const url = 'http://localhost:8080/publicService'
        const data = {
            id: 0,
            xCoord: x,
            yCoord: y,
            type: type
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


    async function deleteService(id) {
        const url = 'http://localhost:8080/publicService'

        try {
            const response = await fetch(url, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(id), 
            });

            if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            console.log('Success:', result);
        } catch (error) {
            console.error('Error during DELETE request:', error);
        }
    }



        return(<>
        <div className='min-h-screen min-w-screen bg-[#30323D]'>
        <p className='self-start text-m fotn-roboto-mono font-bold text-gray-100'> Complaignts: </p>
        <ul>
            {
                complaignts.forEach((item) => {
                return(
                    <li className='flex items-center justify-center min-h-80 min-w-screen bg-[#30323D]'>
                        <p className='bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3'>{item.description}</p>
                        <p className='bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3'>X: {item.xCoord}</p>
                        <p className='bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3'>Y: {item.yCoord}</p>
                        <div>
                            {item.approved ? <button onClick={updateComplaignt(item)}>approve</button> : <p>approved</p>}
                        </div>
                        
                        
                    </li>
                )
                })
            }
        </ul>

        <p className='self-start text-m fotn-roboto-mono font-bold text-gray-100'> Services: </p>
        <ul>
            {
                services.forEach((item) => {
                return(
                    <li className='flex items-center justify-center min-h-80 min-w-screen bg-[#30323D]'>
                        <p className='bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3'>service type: {item.type}</p>
                        <p className='bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3'>X: {item.xCoord}</p>
                        <p className='bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3'>Y: {item.yCoord}</p>
                        <div>
                            <button onClick={deleteService(item.id)}>Delete</button>
                        </div>
                        
                        
                    </li>
                )
                })
            }
        </ul>

        <form className='flex flex-col items-center justify-center w-150 h-150 bg-[#4D5061] rounded-3xl shadow-xl/20 p-5'>
          <p className='text-5xl font-roboto-mono font-bold text-gray-200 mb-12'>create new service</p>
          <p className='self-start text-2xl fotn-roboto-mono font-bold text-gray-100'>Service type: </p>
          <input className="bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3" onChange={(e) => {
            setType(e.target.value)
            console.log(e.target.value)
          }} type="text" style={{ height: 70}}></input>
          <p className='self-start text-2xl fotn-roboto-mono font-bold text-gray-100'>x coordinate: </p>
          <input className="bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3" onChange={(e) => {
            setY(e.target.value)
            console.log(e.target.value)
          }} type="text" style={{ height: 70}}></input>
           <p className='self-start text-2xl fotn-roboto-mono font-bold text-gray-100'>y coordinate: </p>
          <input className="bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 m-3" onChange={(e) => {
            setX(e.target.value)
            console.log(e.target.value)
          }} type="text" style={{ height: 70}}></input>
          <button type='button' className="bg-[#5C9EAD] rounded-2xl w-full shadow-xl/20 text-green-200 font-bold m-5" onClick={createService} style={{height: 50}}>LOGIN</button>
        </form>

        <button className='self-start text-m fotn-roboto-mono font-bold text-gray-100' onClick={redirect}>Create new Admin</button>
        <button className='self-start text-m fotn-roboto-mono font-bold text-gray-100' onClick={signout}>signout</button>
        </div>
        </>)
    }


export default Admin