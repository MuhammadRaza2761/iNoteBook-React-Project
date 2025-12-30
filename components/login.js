import React, {useState} from 'react';
import  {useNavigate} from 'react-router-dom';

const Login = (props) => {

    const [credentials, setCredentials] = useState({email : "" , password : ""});

    let navigate = useNavigate();
    

     const handleSubmit= async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
           body: JSON.stringify({ email : credentials.email , password : credentials.password })
        });
        const json = await response.json();
        console.log(json);

        if(json.success){
            // Save the auth token and redirect
            localStorage.setItem('token', json.authtoken);
            
            props.showAlert("logged in successfully" , "Success");

            navigate("/");

        }
        else{
           props.showAlert("Invaild Credentials" , "Error");
        }
     };

     const onChange = (e) => {

        setCredentials({ ...credentials, [e.target.name]: e.target.value });

    }


    return (
        <div className='mt-3'>
            <h2 className='my-2'>Login  to use iNotebook</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input type="email" className="form-control" value={credentials.email} id="email" name = "email" onChange={onChange} aria-describedby="emailHelp" />
                    <div id="emailHelp" className="form-text"></div>
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password" className="form-control" value={credentials.password} id="password" name="password"  onChange={onChange}/>
                </div>
            
                <button type="submit" className="btn btn-success" >login</button>
            </form>
        </div>
    )
}

export default Login
