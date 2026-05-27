import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<number | null>();

  const [users, setUsers] = useState([]);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const userData = {
      name,
      age,
    };

    const resp = await axios.post("http://localhost:3000/users", userData);

    if (resp?.data) {
      setName("");
      setAge(0);
      alert("User created successfully!");
    }

    const allUsers = await axios.get("http://localhost:3000/users");
    setUsers(allUsers?.data?.data);
  };

  const handleDeleteUser = async (id: string) => {
    const resp = await axios.delete(`http://localhost:3000/users/${id}`);

    if (resp?.status === 204) {
      const allUsers = await axios.get("http://localhost:3000/users");
      setUsers(allUsers?.data?.data);
    }
  };

  useEffect(() => {
    const getAllUsers = async () => {
      const allUsers = await axios.get("http://localhost:3000/users");
      setUsers(allUsers?.data?.data);
    };

    if (!users?.length) {
      getAllUsers();
    }
  }, [users]);

  return (
    <div className=" bg-gray-900 w-full h-screen flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="h-1/2 w-1/2 border border-white text-black bg-amber-100 rounded-4xl p-4 flex flex-col justify-between gap-3"
      >
        <div className="flex flex-col gap-3 max-h-[calc(100%-50px)]">
          <input
            className="border border-black p-2 rounded-2xl"
            value={name}
            placeholder="Please enter your name"
            type="text"
            onChange={(e) => setName(e?.target?.value)}
          />
          <input
            className="border border-black p-2 rounded-2xl"
            value={age}
            placeholder="enter your age"
            type="number"
            onChange={(e) => setAge(Number(e?.target?.value))}
          />

          {users?.length > 0 ? (
            <div className=" max-h-full overflow-scroll">
              {users?.map((user) => (
                <div className="flex justify-between items-center mb-2">
                  <h1>{user?.name}</h1>
                  <span
                    onClick={() => handleDeleteUser(user?.id)}
                    className="p-2 rounded-2xl bg-red-400 text-white cursor-pointer shadow-2xl"
                  >
                    Delete
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <h1>No Users found</h1>
          )}
        </div>

        <button
          type="submit"
          className="rounded-2xl p-2 text-white cursor-pointer bg-amber-700 hover:bg-black hover:text-amber-100 transition-all duration-200 "
        >
          submit
        </button>
      </form>
    </div>
  );
}

export default App;
