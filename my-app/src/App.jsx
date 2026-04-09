import { useState } from 'react'
import './App.css'
import Clicker from './components/Clicker/Clicker'
import Test from './components/test'
import UserCard from './components/UserCard/UserCard'
import MyForm from './components/MyForm/MyForm'
import List from './components/List/List'
import MainLayout from './Layouts/MainLayout'
import ProfileForm from './components/ProfileForm/ProfileForm'
import TaskList from './components/TaskList/TaskList'
import ExampleUseEffect from './components/HookExamples/ExampleUseEffect'
import ExampleUseMemo from './components/HookExamples/ExampleUseMemo'
import ExampleUseRef from './components/HookExamples/ExampleUseRef'
import ExampleUseCallback from './components/HookExamples/ExampleUseCallback'
import Timer from './components/Timer/Timer'
import UsersList from './components/UsersList/UserList'
import RenderCounter from './components/RenderCounter/RenderCounter'
import BookList from './components/BookList/BookList'

function App() {
  const [globalText, setGlobalText] = useState('');

  const [listData, setListData] = useState([
    {id: 1, title: '1st element', text: 'Description', price: 120},
    {id: 2, title: '2nd element', text: 'Description', price: 240},
    {id: 4, title: '4th element', text: 'Description', price: 300},
    {id: 3, title: '3rd element', text: 'Description', price: 360},
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, text: 'First task' },
    { id: 2, text: 'Second task' },
    { id: 3, text: 'Third task' },
  ]);

  const handleProfileSave = (profile) => {
    console.log(profile);
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <>
      <MainLayout className='main-container'> 
        <h1>{globalText}</h1>
        {/* <Clicker/>
        <br></br>
        <MyForm setText={setGlobalText}/>
        <br></br> */}
        {/* <List items={listData} /> */}
        {/* <br></br>
        <ProfileForm onSave={handleProfileSave} />
        <br></br>
        <TaskList tasks={tasks} onDelete={handleDeleteTask} />
        <br></br>
        <ExampleUseEffect/>
        <br></br>
        <ExampleUseMemo/>
        <br></br>
        <ExampleUseRef/>
        <br></br>
        <ExampleUseCallback/> */}

        {/* My first react
        <Test><b>Tima</b></Test>
        <UserCard name={"Igor"} age={25}/>
        <UserCard name={"Indira"} age={19}/>
        <UserCard name={"Maha"}/>
        <UserCard/>
        <br/> */} 

        {/* <Timer/>
        <hr></hr>
        <UsersList/>
        <hr></hr>
        <RenderCounter/> */}

        <BookList/>
      </MainLayout>
    </>
  )
}

export default App

