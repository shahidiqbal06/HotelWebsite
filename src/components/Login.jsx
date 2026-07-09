import React, { useState } from "react";
import { auth, googleProvider } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { db } from "../firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const Login = ({ setShowLogin, isSignup, setIsSignup }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isSignup) {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        
        // Update Firebase Auth profile with the name
        await updateProfile(userCredential.user, { displayName: name });

        // Add user to Firestore
        await setDoc(doc(db, "users", userCredential.user.uid), {
          uid: userCredential.user.uid,
          name: name,
          email: email,
          createdAt: serverTimestamp(),
        });

        alert("Account Created Successfully");
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Login Successful");
      }

      setShowLogin(false);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-[420px] p-8 relative">
        <button
          onClick={() => setShowLogin(false)}
          className="absolute top-4 right-5 text-2xl font-bold hover:text-gray-600"
        >
          ×
        </button>

        <h1 className="text-3xl font-bold text-center mb-6">
          {isSignup ? "Create Account" : "Login"}
        </h1>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border rounded-lg p-3 mb-4"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-lg p-3 mb-4"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border rounded-lg p-3 mb-5"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            {isSignup ? "Create Account" : "Login"}
          </button>
        </form>

        <div className="my-5 text-center text-gray-400">OR</div>

        <button
          type="button"
          onClick={async () => {
            try {
              await signInWithPopup(auth, googleProvider);
              alert("Google Login Successful");
              setShowLogin(false);
            } catch (error) {
              alert(error.message);
            }
          }}
          className="w-full border rounded-lg py-3 hover:bg-gray-100 transition"
        >
          Continue with Google
        </button>

        <p className="text-center mt-6 text-sm">
          {isSignup ? "Already have an account?" : "Don't have an account?"}
          <button
            className="text-blue-600 ml-2 font-semibold"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;