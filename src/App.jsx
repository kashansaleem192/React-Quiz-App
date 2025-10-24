import { Routes , Route } from 'react-router-dom'
import './App.css'
import Quiz from './Compoents/Quiz/Quiz'
import Welcome from './Compoents/Welcome/Welcome'

function App() {


  return (
    <>

<Routes>
  <Route path='/quiz' element={<Quiz/>}> </Route>
  <Route path='/' element={<Welcome/>}> </Route>
</Routes>

    </>
  )
}

export default App
