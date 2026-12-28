import { Button } from "../Componenets/ui/Button"
import { PlusIcon } from '../Componenets/icons/PlusIcon'
import { ShareIcon } from '../Componenets/icons/ShareIcon'
import { Card } from '../Componenets/ui/Card'
import { CreateContentModel } from '../Componenets/ui/CreateContentModel'
import { useState } from 'react'
import { Sidebar } from '../Componenets/ui/Sidebar'
import { useContent } from "../Componenets/hooks/useContent"
import { json } from "stream/consumers"
// import { title } from "process"

export function Dashboard() {
  const [modelOpen, setModelOpen] = useState(false);
  const contents = useContent();

  return (
    <>

    {/* Side Bar Component */}
    <Sidebar />

    <div className='ml-64 p-1 bg-gray-100 min-h-screen border'>
      {/* Create Content Model */}
      <CreateContentModel open={modelOpen} onClose={() => {
        setModelOpen(false);
      }}/>

      {/* Button Componenets */}
      <div className='flex justify-end gap-4 mt-5 mr-5'>
        <Button onClick={() => {
          setModelOpen(true);
        }} variant="primary" text="Add Content" startIcon={<PlusIcon />}/>
        <Button variant="secondary" text="Share Brain" startIcon={<ShareIcon />}/>
      </div>

      {/* Card Componenets */}
      <div className='flex m-5 gap-4'>
        {/* {JSON.stringify(contents)} */}
        {contents.map(({type, link, title}) => <Card 
          type={type} 
          link={link} 
          title={title} 
        />)}
      </div>
    </div>   
    </>
  )
}

export default Dashboard
