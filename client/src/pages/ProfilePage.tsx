import useAuth from "../features/auth/hooks/useAuth";

const ProfilePage = () => {

  const { user } = useAuth();

  return (
    <div>
      <h2>My Profile</h2>

      <p>Name: {user?.name}</p>
      <p>Email: {user?.email}</p>
    </div>
  );
};

export default ProfilePage;