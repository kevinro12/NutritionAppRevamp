import { Navigate} from "react-router-dom";
function Dashboard({user})
{
if(!user)
{
    return <Navigate to ="/login" />

    return (
        <div>
            <h2>Welcome {user.firstname}!</h2>
        </div>
    )
}
}
export default Dashboard