
import { useEffect, useState } from "react";
import axios from "axios";

const AllUsers = () => {

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {

      const response = await axios.get(
        "http://localhost:4000/users/fetch"
      );

      setUsers(response.data);

    } catch (error) {
      console.log(error.response?.data);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <div className="w-full min-h-screen p-5 sm:p-8">

        <h1 className="text-3xl sm:text-4xl font-bold mb-8">
          Users
        </h1>

        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[900px] border-collapse">

            <thead>
              <tr className="bg-gray-100 border-b">

                <th className="p-4 text-left">ID</th>

                <th className="p-4 text-left">Name</th>

                <th className="p-4 text-left">Email</th>

                <th className="p-4 text-left">Role</th>

              </tr>
            </thead>

            <tbody>

              {users.map((user) => (

                <tr
                  key={user._id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4 font-medium">
                    {user._id}
                  </td>

                  <td className="p-4">
                    {user.name}
                  </td>

                  <td className="p-4">
                    {user.email}
                  </td>

                  <td className="p-4">
                    {user.role}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
};

export default AllUsers;