import React, { Component } from 'react'
import './Signup.css';

export default class SignUp extends Component {
    constructor(props){
        super(props)
        this.state={
            fname:"",
            lname:"",
            email:"",
            password:"",
        };
        this.handleSubmit=this.handleSubmit.bind(this);
    }
      handleSubmit(e) {
        e.preventDefault();
        const { fname, lname, email, password } = this.state;
        console.log(fname, lname, email, password);
        fetch("http://localhost:5000/register",{
          method:"POST",
          crossDomain:true,
          headers:{
            "Content-Type":"application/json",
            Accept:"application/json",
            "Access-Control-Allow-Origin":"*"
          },

            body:JSON.stringify({
                fname,
                email,
                lname,
                password
            }),
        }).then((res)=>res.json())
        .then((data)=>{
            console.log(data,"userRegister");
            if(data.status=="ok"){
              alert("Registration successful");
            }
            //window.location.href="./login_component"
        });
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
      <section className='main-section'>
         <h1 className='text-gray'>Sign Up</h1> 
         
         <div className="mb-3">
           <label className='details'>First name</label>
          <input 
             type="text"
             className="form-control"
            placeholder="First name"
            onChange={e=>this.setState({fname:e.target.value})}
            required
           />
         </div>
<br/>
         <div className="mb-3">
           <label className='details'>Last name</label>
           <input type="text" className="form-control" placeholder="Last name"
           onChange={e=>this.setState({lname:e.target.value})} 
            required
           />
         </div>
<br/>
         <div className="mb-3">
           <label className='details'>Email address</label>
           <input
            type="email"
            className="form-control"
            placeholder="Enter email"
            onChange={e=>this.setState({email:e.target.value})}
            required
          />
        </div>
<br/>
         <div className="mb-3">
           <label className='details'>Password</label>
           <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            onChange={e=>this.setState({password:e.target.value})}
            required
          />
        </div>
<br/>
        <div className="d-grid">
          <button type="submit" style={{
            color: '#fff',
            backgroundColor: '#4a90e2', 
            border: 'none',
            padding: '0.5rem 0.75rem',
            outline: 'none',
            cursor: 'pointer',
            borderRadius: '0.375rem',
            fontSize: '1rem', 
            transition: 'background-color 0.3s ease',
            marginTop: '20px',
          }}
          className="btn btn-primary">
            Sign Up
          </button>
        </div>
        <p className="forgot-password text-right">Already have an account?
           <a href="#" onClick={() => window.location.href="./login_component"}>
   Sign in
 </a>
  </p>
</section>
</form>
    )
  }
}




