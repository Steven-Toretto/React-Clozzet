function Login() {
    return(
  <div>
    <input type="email" placeholder="Enter valid email" required />
    <input type="password" placeholder="Enter password" minLength={6} required />
  </div>
  )
}
export default Login;
