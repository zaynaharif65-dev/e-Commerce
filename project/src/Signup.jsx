
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check password and confirm password
    if (password !== confirmPassword) {
      alert("Password and Confirm Password must match!");
      return;
    }

    try {
      // Only password is sent to backend
      const response = await axios.post(
        "http://localhost:4000/users/signup",
        {
          name: name,
          email: email,
          password: password
        }
      );

      console.log(response.data);

      alert("Account created successfully!");

      navigate("/");

    } catch (error) {
      console.log(error);
      alert("Signup failed!");
    }
  };

  return (
    <>
      <div className="min-h-screen bg-white flex items-center justify-center px-4 sm:px-6">

        {/* MAIN CONTAINER */}
        <div
          className="
            relative
            w-full
            max-w-[1080px]
            min-h-[600px]
            sm:min-h-[650px]
            lg:min-h-[730px]
            overflow-hidden
          "
        >

          {/* TOP RIGHT SHAPE */}
          <div
            className="
              absolute
              z-0
              -top-[40px]
              -right-[20px]
              sm:-top-[20px]
              sm:-right-[40px]
              lg:-top-[50px]
              lg:-right-[60px]

              w-[130px]
              h-[320px]
              sm:w-[140px]
              sm:h-[200px]
              lg:w-[190px]
              lg:h-[260px]

              bg-indigo-700
              rotate-45
            "
          ></div>

          {/* BOTTOM LEFT SHAPE */}
          <div
            className="
              absolute
              z-0
              -bottom-[40px]
              -left-[20px]
              sm:-bottom-[20px]
              sm:-left-[40px]
              lg:-bottom-[50px]
              lg:-left-[60px]

              w-[130px]
              h-[320px]
              sm:w-[140px]
              sm:h-[200px]
              lg:w-[190px]
              lg:h-[260px]

              bg-indigo-700
              rotate-45
            "
          ></div>

          {/* FORM BOX */}
          <form
            onSubmit={handleSubmit}
            className="
              absolute
              z-10

              left-[5%]
              right-[5%]
              top-1/2
              -translate-y-1/2

              min-h-[430px]
              sm:min-h-[480px]
              lg:min-h-[550px]

              border-[4px]
              sm:border-[5px]
              border-indigo-700

              bg-white

              flex
              flex-col
              items-center

              px-5
              sm:px-10
              lg:px-14

              py-8
              sm:py-10
              lg:py-12
            "
          >

            {/* HEADING */}
            <h1
              className="
                text-3xl
                sm:text-4xl
                lg:text-5xl
                font-bold
                text-center
                mb-8
                sm:mb-10
              "
            >
              Enter Credentials
            </h1>

            {/* NAME */}
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="
                w-full
                h-[40px]
                sm:h-[45px]
                border
                border-gray-300
                rounded-xl
                px-5
                sm:px-7
                text-lg
                sm:text-xl
                outline-none
                focus:border-indigo-600
              "
            />

            {/* EMAIL */}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full
                h-[40px]
                sm:h-[45px]
                border
                border-gray-300
                rounded-xl
                px-5
                sm:px-7
                text-lg
                sm:text-xl
                outline-none
                focus:border-indigo-600
                mt-6
                sm:mt-7
              "
            />

            {/* PASSWORD */}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full
                h-[40px]
                sm:h-[45px]
                border
                border-gray-300
                rounded-xl
                px-5
                sm:px-7
                text-lg
                sm:text-xl
                outline-none
                focus:border-indigo-600
                mt-6
                sm:mt-7
              "
            />

            {/* CONFIRM PASSWORD */}
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="
                w-full
                h-[40px]
                sm:h-[45px]
                border
                border-gray-300
                rounded-xl
                px-5
                sm:px-7
                text-lg
                sm:text-xl
                outline-none
                focus:border-indigo-600
                mt-6
                sm:mt-7
              "
            />

            {/* SUBMIT */}
            <button
              type="submit"
              className="
                mt-7
                sm:mt-10
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                text-lg
                sm:text-xl
                px-10
                sm:px-14
                py-3
                sm:py-4
                rounded-xl
                transition
                duration-300
              "
            >
              Submit
            </button>

            <h1 className="mt-5">
              Already have an account? Login here
            </h1>

          </form>

        </div>
      </div>
    </>
  );
};

export default Signup;

