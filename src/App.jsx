import PasswordGenrator from "./components/PasswordGenrator";

const App = () => {
  return (
    <>
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="max-w-lg w-full bg-gray-300 p-6 rounded-lg shadow-lg">
          <PasswordGenrator />
        </div>
      </div>
    </>
  )
}
export default App;