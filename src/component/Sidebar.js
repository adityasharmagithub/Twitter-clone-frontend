import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMessage, faHome, faUser, faArrowRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import './sidebar.css'



function ActiveExample() {
  return (
    <div className='sidebar-cont'>
        <div className="sidebar">
            <ul>
                <li className='sidebar-active'><i><FontAwesomeIcon icon={faMessage} /></i></li>
                <li><i><FontAwesomeIcon icon={faHome} /></i><span>Home</span></li>
                <li><i><FontAwesomeIcon icon={faUser} /></i><span>Profile</span></li>
                <li><i><FontAwesomeIcon icon={faArrowRightFromBracket} /></i><span>Logout</span></li>
            </ul>
        </div>
    </div>
  );
}

export default ActiveExample;