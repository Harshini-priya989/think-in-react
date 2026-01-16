import {useParams} from "react-router-dom"
function Profile() {
    const params=useParams();
    return(
      <div>
        <h2>profile page</h2>
        <p>User ID:{params.id}</p>
      </div>
    );
  }
  
  export default Profile;
  