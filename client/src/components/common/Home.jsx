import {useContext, useEffect, useState} from 'react'
import {UserAuthorContextObj} from '../../contexts/userAuthorContext'
import {useUser} from '@clerk/clerk-react'
import axios from 'axios'
import {useNavigate } from 'react-router-dom'



function Home() {

  
  const {currentUser, setCurrentUser} = useContext(UserAuthorContextObj);

  const {isSignedIn, user, isLoaded} = useUser();
  const [error, setError]= useState("");
  const navigate= useNavigate();

  async function onSelectRole(e){
    setError("");
    const selectedRole= e.target.value;
    currentUser.role= selectedRole;
    let res=null;

    if(selectedRole==='author'){
      res= await axios.post('http://localhost:3000/author-api/author', currentUser)
      let {message, payload}= res.data;
      console.log(message);
      if(message==='author'){
        setCurrentUser({...currentUser, ...payload});
        localStorage.setItem('currentUser', JSON.stringify(payload))
      }
      else{
        setError(message);
      }
    }
    if(selectedRole==='user'){
      res= await axios.post('http://localhost:3000/user-api/user', currentUser)
      let {message, payload}= res.data;
      if(message==='user'){
        setCurrentUser({...currentUser, ...payload});
        localStorage.setItem('currentUser', JSON.stringify(payload))
        
      }
      else{
        setError(message);   
      }
    }

  }

  useEffect(()=>{
    setCurrentUser({
      ...currentUser,
      firstName: user?.firstName,
      lastName: user?.lastName,
      email: user?.emailAddresses[0].emailAddress,
      profileImageUrl: user?.imageUrl
    })
  }, [isLoaded])


  useEffect(()=>{
    if(currentUser?.role ==='user' && error.length===0){
      navigate(`/user-profile/${currentUser.email}`);
    }
    if(currentUser?.role==='author' && error.length===0){
      navigate(`/author-profile/${currentUser.email}`);
    }
  }, [currentUser?.role]);



  return (
    <div className='container'>
      {
        isSignedIn===false && <div>
          <p className='lead'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae nulla aliquid incidunt</p>
          <p className='lead'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab accusantium quibusdam quo quasi dolorem non.</p>
          <p className='lead'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam nostrum eius nam dolorem similique error.</p>
        </div>
      }
      {
        isSignedIn===true && 
        <div>
          <div className='d-flex justify-content-evenly align-items-center bg-info p-3'>
            <img src={user.imageUrl} width='100px' className='rounded-circle' alt=''/>
            <p className="display-4">{user.firstName}</p>
          </div> 
          <h5>Select Role</h5>

          {
            error.length!==0 &&(
              <p className='text-danger fs-5'>{error}</p>
            )
          }          

          <div className='d-flex justify-content-around mt-3 p-3 bg-secondary'>
            <div className="form-check">
              <input type='radio' name='role' id='author' value="author" className='form-check-input' onChange={onSelectRole}/>
              <label htmlFor='author' className='form-check-label'> Author </label>
            </div>

            <div className="form-check">
              <input type='radio' name='role' id='user' value="user" className='form-check-input' onChange={onSelectRole}/>
              <label htmlFor='user' className='form-check-label'> User </label>
            </div>

          </div>

        </div>

          

      }
    </div>
  )


}

export default Home