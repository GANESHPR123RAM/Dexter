import { Link } from "react-router-dom";
import { useAuth } from "../auth/auth";

const Navbar = () => {
  const { LogoutUser, user } = useAuth();

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-2xl font-bold">Dexter</Link>
      <div className="space-x-4">
        
        <Link to="/" className="hover:underline">Home</Link>

       
        {user ? (
          <>
           
            {!user.isAdmin && (
              <Link to="/BookingForm" className="hover:underline">
                Book Meeting
              </Link>
            )}

        
            {user.isAdmin && (
              <Link to="/OwnerDashboard" className="hover:underline">
                Owner Dashboard
              </Link>
            )}

           
            <button
              onClick={LogoutUser}
              className="hover:underline"
            >
              Logout
            </button>
          </>
        ) : (
          <>
          
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/register" className="hover:underline">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
