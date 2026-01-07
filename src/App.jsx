import { useState } from 'react'

function App() {
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const[submittedData,setsubmittedData]=useState(null)
 const handleSubmit=(e)=>{
  e.preventDefault()
  const formData={name,email,password}
  setsubmittedData(formData);
  setName("")
  setEmail("")
  setPassword("")
 
 }

  return (
  
     <>
     <h1>form</h1>
     <form onSubmit={handleSubmit}>
     <label htmlFor="">Name</label>
     <input type="text" 
     value={name}
     onChange={(e)=>setName(e.target.value)}/>
     <label htmlFor="">email</label>
     <input type="email" 
     value={email}
     onChange={(e)=>setEmail(e.target.value)}/>
     <label htmlFor="">password</label>
     <input type="password" 
     value={password}
     onChange={(e)=>setPassword(e.target.value)}/>
     <button type="submit">submit</button>
     </form>
     {submittedData && (
      <div>
        <h2>submitted data</h2>
        <p><strong>name:</strong>{submittedData.name}</p>
        <p><strong>email:</strong>{submittedData.email}</p>
        <p><strong>password:</strong>{submittedData.password}</p>
      </div>
     )}
     </>
  )
}

export default App;
