import Button from 'react-bootstrap/Button';

import axios from 'axios';

export default function API() {
    
    let api = () => {
        axios.get("https://api.rootnet.in/covid19-in/stats/latest")
        .then(res=>{

            console.log(res.data)

        })
    }

  return (
    <>
      <h1>This Is API CALL</h1>
      <Button variant="secondary" onClick={api} >Success</Button>
      
    </>
  )
}
