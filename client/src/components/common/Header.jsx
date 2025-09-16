import {useContext} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useClerk, useUser } from '@clerk/clerk-react'
import { UserAuthorContextObj } from '../../contexts/userAuthorContext'

function Header() {

  const {signOut}= useClerk();
  const {isSignedIn, user, isLoaded}= useUser();
  const {currentUser, setCurrentUser} = useContext(UserAuthorContextObj);
  const navigate= useNavigate();


  //function to signout
  async function handleSignout(){
    await signOut();
    setCurrentUser(null);
    navigate('/');
  }

  return (
    <div>
      <nav className='header d-flex justify-content-between'>
        <div className="f-flex justify-content-center">
          <Link to=""></Link>
          LOGO
        </div>

        <ul className='d-flex justify-content-around list-unstyled header-links'>
        
          {
            !isSignedIn ?
            <>
              <li>
                <Link to="">Home</Link>
              </li>
              <li>
                <Link to="signin">Signin</Link>
              </li>
              <li>
                <Link to="signup">Signup</Link>
              </li>
            </>:

            <div className='d-flex align-items-center'>
              <div className='p-2 me-4'>
                <img src={user.imageUrl} width='40px' className='rounded-circle' alt='' />
                <p className='mb-0'>{user.firstName}</p>
              </div>
              <button className="btn btn-danger" onClick={handleSignout}>Signout</button>
            </div>


          }


      
      </ul>

      </nav>
    </div>
  )
}

export default Header