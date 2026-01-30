import React from 'react'
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom'
const user={
  'athila':{
    fullName:'athila hussainar',
    email:'athila@gmail.com',
    age:21,
    qalification:'bca'
  },
  'bilal':{
    fullName:'bilal eesa',
    email:'bilal@gmail.com',
    age:20,
    qalification:'bba'
  },
  'rizil':{
    fullName:'rizil ilham',
    email:'rizil@gmail.com',
    age:21,
    qalification:'bcom'
  },
  'rayya':{
    fullName:'rayya thashin',
    email:'rayya@gmail.com',
    age:22,
    qalification:'bca'
  },

}



function Home() {

  return (
    <div>
      <h1><u>user data</u></h1><br/>
      <h3>all users:</h3>

      <ul>
        <li><Link to='/user/athila'>athila</Link></li>
        <li><Link to='/user/bilal'>bilal</Link></li>
        <li><Link to='/user/rizil'>rizil</Link></li>
        <li><Link to='/user/rayya'>rayya</Link></li>
        {/* <li><Link to='/user/athila'>athila</Link></li> */}
      </ul>
    </div>
  )
}


function UserProfile (){
  const {username} = useParams();

  if(!user){
    return(
      <div>
        <h1>user not found</h1>
        <Link to='/'> go to home</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>welcome,{username}</h1>
      <p><strong>full Name:</strong>{user.fullName}</p>
      <p><strong>email:</strong>{user.email}</p>
      <p><strong>age:</strong>{user.age}</p>
      <p><strong>qalification:</strong>{user.qalification}</p>
      <Link to='/'>back to home</Link>
    </div>
  )

}

export default function app(){
  return(
    <BrowserRouter>
    <div>
      {/* <nav> */}
        <Link to='/'>Home</Link>
      {/* </nav> */}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/user/:username' element={<UserProfile />} />
      </Routes>
    </div>
    </BrowserRouter>
  )
}

// export default App;