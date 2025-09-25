import Counter from "./components/Counter"


function App() {

  return (
    <>
    <h1 className="text-center p-3 m-3">Counter App</h1>
    <div className="d-flex justify-content-center align-items-center  w-100" style={{minHeight:'70vh'}}>
      <Counter/>
    </div>
    </>
  )
}

export default App
