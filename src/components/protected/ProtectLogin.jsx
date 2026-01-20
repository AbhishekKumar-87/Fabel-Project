import { useSelector } from "react-redux"
import { Link, Navigate } from "react-router-dom"

function ProtectedRoute2({ children }) {
  const { user, loading } = useSelector((state) => state.authhh);

  if (loading) {
    return (
      <div className="flex justify-center items-center w-full h-screen text-3xl text-blue-500">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute2