import "./App.css"

import SignUpInput from "./SignUp/SignUpInput"
import SignUpButton from "./SignUp/SignUpButton"
import SignInInput from "./SignIn/SignInInput"
import SignInButton from "./SignIn/SignInButton"

function App() {
  const formHeading1 = "Create New Account"
  const formHeading2 = "Log In"

  return (
    <div className="container-fluid main-bg min-vh-100 d-flex justify-content-center align-items-center">
      <div className="row w-100 gx-4 justify-content-center">

        <div className="col-md-5 mb-2">
          <div className="card shadow-sm rounded-4 p-4 hover-card bg-white">
            <h3 className="text-center text-primary mb-4">{formHeading1}</h3>

            <SignUpInput type="text" placeholder="Enter Your Full Name" icon="bi-person" />
            <SignUpInput type="text" placeholder="Enter Your Father Name" icon="bi-person" />
            <SignUpInput type="email" placeholder="Enter Your Email Address" icon="bi-envelope" />
            <SignUpInput type="tel" placeholder="Enter Your Phone Number" icon="bi-telephone" />
            <SignUpInput type="password" placeholder="Enter New Password" icon="bi-lock" />

            <div className="d-grid gap-2 mt-3">
              <SignUpButton text="Create Account" className="btn btn-primary" />
              <SignUpButton text="Cancel" className="btn btn-danger" />
            </div>
          </div>
        </div>

        <div className="col-md-5 mb-2">
          <div className="card shadow-sm rounded-4 p-4 hover-card bg-white">
            <h3 className="text-center text-success mb-4">{formHeading2}</h3>

            <SignInInput type="email" placeholder="Enter Your Email Address" icon="bi-envelope" />
            <SignInInput type="password" placeholder="Enter Your Password" icon="bi-lock" />

            <div className="d-grid gap-2 mt-3">
              <SignInButton text="Log In" className="btn btn-success" />
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App